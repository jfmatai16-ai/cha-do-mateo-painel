import { getSession } from "../../lib/auth.js";
import { sendJson } from "../../lib/http-helpers.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    sendJson(res, 405, { ok: false, error: "Método não permitido." });
    return;
  }

  const session = getSession(req);
  if (!session) {
    sendJson(res, 401, { authenticated: false });
    return;
  }

  sendJson(res, 200, { authenticated: true, user: session });
}
