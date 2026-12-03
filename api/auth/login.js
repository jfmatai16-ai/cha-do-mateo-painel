import {
  buildSessionCookie,
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  getConfiguredAdmins,
  isAuthConfigured,
  recordFailedLogin,
  verifyCredentials,
} from "../../lib/auth.js";
import {
  checkSameOrigin,
  getClientIp,
  readJsonBody,
  sendJson,
} from "../../lib/http-helpers.js";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { ok: false, error: "Método não permitido." });
    return;
  }

  if (!checkSameOrigin(req)) {
    sendJson(res, 403, { ok: false, error: "Origem não autorizada." });
    return;
  }

  if (!isAuthConfigured()) {
    sendJson(res, 503, {
      ok: false,
      error: "Variáveis de acesso não configuradas no servidor.",
    });
    return;
  }

  const ip = getClientIp(req);
  const limit = checkLoginRateLimit(ip);
  if (limit.blocked) {
    sendJson(res, 429, {
      ok: false,
      error: `Muitas tentativas inválidas. Aguarde ${Math.ceil(limit.retryAfterSec / 60)} min e tente novamente.`,
    });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req, 8192);
  } catch (err) {
    sendJson(res, err.status || 400, {
      ok: false,
      error: err.message || "Dados de login inválidos.",
    });
    return;
  }

  const result = verifyCredentials(body?.username, body?.password);
  if (!result.ok) {
    console.warn("[auth/login] Falha na autenticacao", {
      hasUser: Boolean(body?.username),
      hasPass: Boolean(body?.password),
      usernameMatched: Boolean(result.usernameMatched),
      configuredCount: getConfiguredAdmins().length,
    });
    recordFailedLogin(ip);
    await sleep(450);
    sendJson(res, 401, {
      ok: false,
      error: "Usuário ou senha inválidos.",
    });
    return;
  }

  clearFailedLogins(ip);
  const token = createSessionToken(result.user);
  sendJson(
    res,
    200,
    { ok: true, user: result.user },
    { "Set-Cookie": buildSessionCookie(token, req) }
  );
}
