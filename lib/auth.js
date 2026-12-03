import * as crypto from "node:crypto";
import { parseCookies, sendJson } from "./http-helpers.js";

const COOKIE_NAME = "mateo_rsvp_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_FAILURES = 8;

const failedLoginByIp = new Map();

function cleanEnvVal(raw) {
  let s = String(raw || "").trim();
  if (
    (s.startsWith('"') && s.endsWith('"') && s.length >= 2) ||
    (s.startsWith("'") && s.endsWith("'") && s.length >= 2)
  ) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function getSessionSecret() {
  return cleanEnvVal(process.env.SESSION_SECRET);
}

export function getConfiguredAdmins() {
  const admins = [];
  const slots = [
    {
      slot: 1,
      user: process.env.ADMIN_1_USER,
      pass: process.env.ADMIN_1_PASS,
      name: process.env.ADMIN_1_NAME || "Veronyca",
    },
    {
      slot: 2,
      user: process.env.ADMIN_2_USER,
      pass: process.env.ADMIN_2_PASS,
      name: process.env.ADMIN_2_NAME || "Eduardo",
    },
  ];
  for (const entry of slots) {
    const username = cleanEnvVal(entry.user);
    const password = cleanEnvVal(entry.pass);
    if (username && password) {
      admins.push({
        slot: entry.slot,
        username: username.toLowerCase(),
        password,
        name: cleanEnvVal(entry.name) || username,
      });
    }
  }
  return admins;
}

export function isAuthConfigured() {
  return getSessionSecret().length >= 16 && getConfiguredAdmins().length > 0;
}

function sha256Equal(a, b) {
  const ha = crypto.createHash("sha256").update(String(a), "utf8").digest();
  const hb = crypto.createHash("sha256").update(String(b), "utf8").digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function verifyCredentials(username, password) {
  if (!isAuthConfigured()) return { ok: false, usernameMatched: false };
  const cleanUser = String(username || "").trim().toLowerCase();
  const cleanPass = String(password || "").trim();
  if (!cleanUser || !cleanPass) return { ok: false, usernameMatched: false };

  let matched = null;
  let usernameMatched = false;
  for (const admin of getConfiguredAdmins()) {
    const userOk = sha256Equal(cleanUser, admin.username);
    const passOk = sha256Equal(cleanPass, admin.password);
    if (userOk) usernameMatched = true;
    if (userOk && passOk) {
      matched = {
        username: admin.username,
        name: admin.name,
        slot: admin.slot,
      };
    }
  }

  return matched ? { ok: true, user: matched } : { ok: false, usernameMatched };
}

export function checkLoginRateLimit(ip) {
  const now = Date.now();
  const rec = failedLoginByIp.get(ip);
  if (!rec) return { blocked: false };
  if (now > rec.resetAt) {
    failedLoginByIp.delete(ip);
    return { blocked: false };
  }
  if (rec.count >= MAX_LOGIN_FAILURES) {
    return {
      blocked: true,
      retryAfterSec: Math.max(1, Math.ceil((rec.resetAt - now) / 1000)),
    };
  }
  return { blocked: false };
}

export function recordFailedLogin(ip) {
  const now = Date.now();
  if (failedLoginByIp.size > 500) {
    for (const [key, val] of failedLoginByIp.entries()) {
      if (now > val.resetAt) failedLoginByIp.delete(key);
    }
  }
  const rec = failedLoginByIp.get(ip);
  if (!rec || now > rec.resetAt) {
    failedLoginByIp.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    rec.count += 1;
  }
}

export function clearFailedLogins(ip) {
  failedLoginByIp.delete(ip);
}

export function createSessionToken(user) {
  const secret = getSessionSecret();
  if (secret.length < 16) {
    throw new Error("SESSION_SECRET não configurada (mínimo 16 caracteres).");
  }
  const payload = {
    u: user.username,
    n: user.name,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const b64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(b64).digest("base64url");
  return `${b64}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !isAuthConfigured()) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  if (!b64 || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(b64)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(b64, "base64url").toString("utf8"));
  } catch {
    return null;
  }

  if (!payload || typeof payload.exp !== "number" || payload.exp <= Date.now()) {
    return null;
  }

  const username = String(payload.u || "").trim().toLowerCase();
  const activeAdmin = getConfiguredAdmins().find((a) => a.username === username);
  if (!activeAdmin) {
    return null;
  }

  return {
    username: activeAdmin.username,
    name: activeAdmin.name,
    slot: activeAdmin.slot,
  };
}

function shouldUseSecureCookie(req) {
  const forwardedProto = String(req.headers["x-forwarded-proto"] || "").toLowerCase();
  if (forwardedProto === "https") return true;
  return process.env.LOCAL_DEV !== "1";
}

export function buildSessionCookie(token, req) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (shouldUseSecureCookie(req)) {
    parts.push("Secure");
  }
  return parts.join("; ");
}

export function buildClearCookie(req) {
  const parts = [
    `${COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    "Max-Age=0",
  ];
  if (shouldUseSecureCookie(req)) {
    parts.push("Secure");
  }
  return parts.join("; ");
}

export function getSession(req) {
  const cookies = parseCookies(req);
  const token = cookies[COOKIE_NAME];
  return verifySessionToken(token);
}

export function requireAdmin(req, res) {
  if (!isAuthConfigured()) {
    sendJson(res, 503, {
      ok: false,
      error: "Variáveis de acesso ainda não configuradas no servidor.",
    });
    return null;
  }
  const session = getSession(req);
  if (!session) {
    sendJson(res, 401, {
      ok: false,
      error: "Sessão expirada ou não autorizada. Faça login novamente.",
    });
    return null;
  }
  return session;
}
