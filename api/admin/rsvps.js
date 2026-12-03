import { requireAdmin } from "../../lib/auth.js";
import {
  checkSameOrigin,
  isSafeId,
  readJsonBody,
  sendJson,
  validateRsvpPayload,
} from "../../lib/http-helpers.js";
import {
  computeStats,
  createRsvp,
  deleteRsvp,
  getStorageMode,
  listRsvps,
  updateRsvp,
} from "../../lib/storage.js";

export default async function handler(req, res) {
  const session = requireAdmin(req, res);
  if (!session) return;

  if (req.method === "GET") {
    try {
      const rsvps = await listRsvps();
      const stats = computeStats(rsvps);
      sendJson(res, 200, {
        ok: true,
        storageMode: getStorageMode(),
        user: session,
        stats,
        rsvps,
      });
    } catch (err) {
      console.error("[api/admin/rsvps GET]", err?.message || err);
      sendJson(res, 500, {
        ok: false,
        error: "Não foi possível carregar as confirmações no momento.",
      });
    }
    return;
  }

  if (!checkSameOrigin(req)) {
    sendJson(res, 403, { ok: false, error: "Origem não autorizada." });
    return;
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await readJsonBody(req, 16384);
    } catch (err) {
      sendJson(res, err.status || 400, { ok: false, error: err.message });
      return;
    }

    const validated = validateRsvpPayload(body);
    if (!validated.ok) {
      sendJson(res, 400, { ok: false, error: validated.error });
      return;
    }

    try {
      const rsvp = await createRsvp({
        ...validated.data,
        origem: "painel-admin",
      });
      sendJson(res, 201, { ok: true, rsvp });
    } catch (err) {
      console.error("[api/admin/rsvps POST]", err?.message || err);
      sendJson(res, 500, { ok: false, error: "Erro ao salvar confirmação." });
    }
    return;
  }

  if (req.method === "PATCH") {
    let body;
    try {
      body = await readJsonBody(req, 16384);
    } catch (err) {
      sendJson(res, err.status || 400, { ok: false, error: err.message });
      return;
    }

    const id = String(body?.id || "");
    if (!isSafeId(id)) {
      sendJson(res, 400, { ok: false, error: "ID inválido." });
      return;
    }

    const updates = {};
    const hasFields =
      body.nome !== undefined ||
      body.telefone !== undefined ||
      body.acompanhantes !== undefined;

    if (hasFields) {
      const validated = validateRsvpPayload(body);
      if (!validated.ok) {
        sendJson(res, 400, { ok: false, error: validated.error });
        return;
      }
      Object.assign(updates, validated.data);
    }

    if (body.checkedIn !== undefined) {
      updates.checkedIn = Boolean(body.checkedIn);
    }

    if (Object.keys(updates).length === 0) {
      sendJson(res, 400, { ok: false, error: "Nenhuma alteração informada." });
      return;
    }

    try {
      const rsvp = await updateRsvp(id, updates);
      sendJson(res, 200, { ok: true, rsvp });
    } catch (err) {
      console.error("[api/admin/rsvps PATCH]", err?.message || err);
      sendJson(res, err.status || 500, {
        ok: false,
        error: err.message || "Erro ao atualizar confirmação.",
      });
    }
    return;
  }

  if (req.method === "DELETE") {
    let id = "";
    try {
      const parsed = new URL(req.url || "/", "http://localhost");
      id = String(parsed.searchParams.get("id") || "");
    } catch {
      id = "";
    }

    if (!id) {
      try {
        const body = await readJsonBody(req, 4096);
        id = String(body?.id || "");
      } catch {
        id = "";
      }
    }

    if (!isSafeId(id)) {
      sendJson(res, 400, { ok: false, error: "ID inválido." });
      return;
    }

    try {
      await deleteRsvp(id);
      sendJson(res, 200, { ok: true, id });
    } catch (err) {
      console.error("[api/admin/rsvps DELETE]", err?.message || err);
      sendJson(res, err.status || 500, {
        ok: false,
        error: err.message || "Erro ao remover confirmação.",
      });
    }
    return;
  }

  sendJson(res, 405, { ok: false, error: "Método não permitido." });
}
