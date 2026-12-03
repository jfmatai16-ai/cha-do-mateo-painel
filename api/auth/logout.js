import { buildClearCookie } from "../../lib/auth.js";
import { checkSameOrigin, sendJson } from "../../lib/http-helpers.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { ok: false, error: "Método não permitido." });
    return;
  }

  if (!checkSameOrigin(req)) {
    sendJson(res, 403, { ok: false, error: "Origem não autorizada." });
    return;
  }

  sendJson(
    res,
    200,
    { ok: true },
    { "Set-Cookie": buildClearCookie(req) }
  );
}
