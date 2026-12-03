import { getSession, isAuthConfigured } from "../lib/auth.js";
import { sendHtml } from "../lib/http-helpers.js";
import { renderDashboardHtml } from "../lib/dashboard-view.js";
import { renderLoginHtml } from "../lib/login-view.js";
import { getStorageMode } from "../lib/storage.js";

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const session = getSession(req);
  if (!session) {
    const html = renderLoginHtml({ configured: isAuthConfigured() });
    sendHtml(res, 200, html);
    return;
  }

  const html = renderDashboardHtml({
    user: session,
    storageMode: getStorageMode(),
  });
  sendHtml(res, 200, html);
}
