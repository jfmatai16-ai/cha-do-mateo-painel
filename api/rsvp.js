import {
  applyCors,
  getClientIp,
  readJsonBody,
  sendJson,
  validateRsvpPayload,
} from "../lib/http-helpers.js";
import { createRsvp } from "../lib/storage.js";

const RSVP_WINDOW_MS = 10 * 60 * 1000;
const MAX_RSVPS_PER_IP = 10;
const rsvpAttemptsByIp = new Map();

function checkRsvpRateLimit(ip) {
  const now = Date.now();
  if (rsvpAttemptsByIp.size > 1000) {
    for (const [key, val] of rsvpAttemptsByIp.entries()) {
      if (now > val.resetAt) rsvpAttemptsByIp.delete(key);
    }
  }
  const rec = rsvpAttemptsByIp.get(ip);
  if (!rec || now > rec.resetAt) {
    rsvpAttemptsByIp.set(ip, { count: 1, resetAt: now + RSVP_WINDOW_MS });
    return true;
  }
  if (rec.count >= MAX_RSVPS_PER_IP) {
    return false;
  }
  rec.count += 1;
  return true;
}

export default async function handler(req, res) {
  const cors = applyCors(req, res);

  if (req.method === "OPTIONS") {
    if (!cors.allowed) {
      sendJson(res, 403, { ok: false, error: "Origem não autorizada." });
      return;
    }
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { ok: false, error: "Método não permitido." });
    return;
  }

  if (req.headers.origin && !cors.allowed) {
    sendJson(res, 403, { ok: false, error: "Origem não autorizada." });
    return;
  }

  const ip = getClientIp(req);
  if (!checkRsvpRateLimit(ip)) {
    sendJson(res, 429, {
      ok: false,
      error: "Muitas confirmações em sequência. Aguarde alguns minutos e tente novamente.",
    });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req, 16384);
  } catch (err) {
    sendJson(res, err.status || 400, {
      ok: false,
      error: err.message || "Requisição inválida.",
    });
    return;
  }

  // Honeypot anti-bot field: silently accept without writing
  if (typeof body?.website === "string" && body.website.trim().length > 0) {
    sendJson(res, 200, { ok: true, id: "ignored" });
    return;
  }

  const validated = validateRsvpPayload(body);
  if (!validated.ok) {
    sendJson(res, 400, { ok: false, error: validated.error });
    return;
  }

  try {
    const saved = await createRsvp({
      ...validated.data,
      origem: "convite-web",
    });

    sendJson(res, 201, {
      ok: true,
      id: saved.id,
      nome: saved.nome,
      totalPessoas: saved.totalPessoas,
      acompanhantes: saved.acompanhantes,
      confirmadoEm: saved.confirmadoEm,
    });
  } catch (err) {
    console.error("[api/rsvp] Erro ao salvar confirmação:", err?.message || err);
    sendJson(res, 500, {
      ok: false,
      error: "Não foi possível registrar sua confirmação agora. Tente novamente em instantes.",
    });
  }
}
