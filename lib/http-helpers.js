import { Buffer } from "node:buffer";

export function getClientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    return xff.split(",")[0].trim();
  }
  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

export async function readJsonBody(req, maxBytes = 32768) {
  if (req.body !== undefined) {
    if (req.body === null) return {};
    if (typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
      return req.body;
    }
    const rawStr = Buffer.isBuffer(req.body)
      ? req.body.toString("utf8")
      : String(req.body);
    if (Buffer.byteLength(rawStr, "utf8") > maxBytes) {
      const err = new Error("Payload muito grande.");
      err.status = 413;
      throw err;
    }
    if (!rawStr.trim()) return {};
    try {
      return JSON.parse(rawStr);
    } catch {
      const err = new Error("JSON inválido.");
      err.status = 400;
      throw err;
    }
  }

  return await new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;

    req.on("data", (chunk) => {
      if (settled) return;
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      total += buf.length;
      if (total > maxBytes) {
        settled = true;
        const err = new Error("Payload muito grande.");
        err.status = 413;
        reject(err);
        return;
      }
      chunks.push(buf);
    });

    req.on("end", () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        const err = new Error("JSON inválido.");
        err.status = 400;
        reject(err);
      }
    });

    req.on("error", (err) => {
      if (settled) return;
      settled = true;
      err.status = 400;
      reject(err);
    });
  });
}

export function parseCookies(req) {
  const out = {};
  if (req.cookies && typeof req.cookies === "object") {
    for (const [k, v] of Object.entries(req.cookies)) {
      out[k] = String(v);
    }
  }
  const header = req.headers.cookie;
  if (typeof header === "string" && header.trim()) {
    for (const pair of header.split(";")) {
      const idx = pair.indexOf("=");
      if (idx === -1) continue;
      const key = pair.slice(0, idx).trim();
      const val = pair.slice(idx + 1).trim();
      if (!key) continue;
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}

export function sendJson(res, status, data, extraHeaders = {}) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate, private",
    Pragma: "no-cache",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  });
  res.end(payload);
}

export function sendHtml(res, status, html, extraHeaders = {}) {
  res.writeHead(status, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate, private",
    Pragma: "no-cache",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    ...extraHeaders,
  });
  res.end(html);
}

export function getAllowedOrigins() {
  const list = new Set(["https://jfmatai16-ai.github.io"]);
  const extra = process.env.ALLOWED_ORIGINS || "";
  for (const item of extra.split(",")) {
    const clean = item.trim().replace(/\/+$/, "");
    if (clean) list.add(clean);
  }
  return Array.from(list);
}

export function applyCors(req, res) {
  res.setHeader("Vary", "Origin");
  const origin = req.headers.origin;
  if (!origin || typeof origin !== "string") {
    return { allowed: true, origin: "" };
  }

  const cleanOrigin = origin.trim().replace(/\/+$/, "");
  const reqHost = String(req.headers["x-forwarded-host"] || req.headers.host || "")
    .split(",")[0]
    .trim()
    .toLowerCase();

  let originHost = "";
  try {
    originHost = new URL(cleanOrigin).host.toLowerCase();
  } catch {
    return { allowed: false, origin: cleanOrigin };
  }

  const isSameHost = Boolean(reqHost && originHost === reqHost);
  const isLocalAllowed =
    process.env.LOCAL_DEV === "1" &&
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleanOrigin);
  const isExplicitAllowed = getAllowedOrigins().some(
    (allowed) => allowed.toLowerCase() === cleanOrigin.toLowerCase()
  );

  if (!isSameHost && !isLocalAllowed && !isExplicitAllowed) {
    return { allowed: false, origin: cleanOrigin };
  }

  res.setHeader("Access-Control-Allow-Origin", cleanOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
  return { allowed: true, origin: cleanOrigin };
}

export function checkSameOrigin(req) {
  const fetchSite = String(req.headers["sec-fetch-site"] || "").toLowerCase();
  if (fetchSite === "cross-site") {
    return false;
  }
  const origin = req.headers.origin;
  if (!origin || typeof origin !== "string") {
    return true;
  }
  const reqHost = String(req.headers["x-forwarded-host"] || req.headers.host || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (!reqHost) return false;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    return originHost === reqHost;
  } catch {
    return false;
  }
}

export function normalizeAndValidatePhone(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55")) {
    digits = digits.slice(2);
  }
  if (digits.length !== 10 && digits.length !== 11) {
    return {
      ok: false,
      error: "Informe um telefone válido com DDD (10 ou 11 dígitos).",
    };
  }
  if (!/^[1-9]{2}/.test(digits) || /^(\d)\1+$/.test(digits)) {
    return {
      ok: false,
      error: "O número de telefone informado não parece válido.",
    };
  }
  const formatted =
    digits.length === 11
      ? `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
      : `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return { ok: true, digits, formatted };
}

export function cleanCompanions(raw) {
  let items = [];
  if (Array.isArray(raw)) {
    items = raw.flatMap((entry) => String(entry || "").split(/[\n,;]+/));
  } else if (typeof raw === "string") {
    items = raw.split(/[\n,;]+/);
  }

  const cleaned = [];
  for (const item of items) {
    const name = item.replace(/\s+/g, " ").trim();
    if (!name) continue;
    if (name.length > 100) {
      return {
        ok: false,
        error: "O nome de um acompanhante não pode passar de 100 caracteres.",
      };
    }
    cleaned.push(name);
    if (cleaned.length > 15) {
      return {
        ok: false,
        error: "Máximo de 15 acompanhantes por confirmação.",
      };
    }
  }
  return { ok: true, items: cleaned };
}

export function validateRsvpPayload(body) {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Dados inválidos." };
  }
  const nome = String(body.nome || "").replace(/\s+/g, " ").trim();
  if (nome.length < 2 || nome.length > 120) {
    return {
      ok: false,
      error: "Informe seu nome completo (entre 2 e 120 caracteres).",
    };
  }

  const phone = normalizeAndValidatePhone(body.telefone);
  if (!phone.ok) {
    return { ok: false, error: phone.error };
  }

  const companions = cleanCompanions(body.acompanhantes);
  if (!companions.ok) {
    return { ok: false, error: companions.error };
  }

  return {
    ok: true,
    data: {
      nome,
      telefone: phone.formatted,
      telefoneDigits: phone.digits,
      acompanhantes: companions.items,
      totalPessoas: 1 + companions.items.length,
    },
  };
}

export function isSafeId(id) {
  return /^[a-zA-Z0-9_-]{6,80}$/.test(String(id || ""));
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
