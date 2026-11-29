import { wrap, methodGuard, send, readBody, requireAuth, requireAuthWrite, getStore, nowIso } from "../_lib.js";

const STATUSES = ["received", "preparing", "ready", "completed", "cancelled"];

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET", "PATCH"])) return;
  const id = req.query.id;
  if (!id) return send(res, 400, { error: "Missing id" });
  const store = await getStore();
  if (req.method === "GET") {
    if (!requireAuth(req, res)) return;
    const all = (await store.read("orders")) || [];
    const order = all.find((o) => o.id === id);
    if (!order) return send(res, 404, { error: "Not found" });
    return send(res, 200, { order });
  }
  if (!requireAuthWrite(req, res)) return;
  const body = await readBody(req);
  if (body.status && !STATUSES.includes(body.status)) return send(res, 400, { error: "Invalid status" });
  let found = null;
  await store.update("orders", (list) => {
    const rows = Array.isArray(list) ? list : [];
    return rows.map((o) => {
      if (o.id !== id) return o;
      found = { ...o, status: body.status || o.status, notesInternal: body.notesInternal ?? o.notesInternal, updatedAt: nowIso() };
      return found;
    });
  });
  if (!found) return send(res, 404, { error: "Not found" });
  send(res, 200, { ok: true, order: found });
});
