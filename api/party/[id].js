import { wrap, methodGuard, send, readBody, requireAuthWrite, getStore, nowIso } from "../_lib.js";

const STATUSES = ["new", "contacted", "confirmed", "declined", "completed"];

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["PATCH"])) return;
  if (!requireAuthWrite(req, res)) return;
  const id = req.query.id;
  const body = await readBody(req);
  if (body.status && !STATUSES.includes(body.status)) return send(res, 400, { error: "Invalid status" });
  const store = await getStore();
  let found = null;
  await store.update("partyEnquiries", (list) => {
    const rows = Array.isArray(list) ? list : [];
    return rows.map((p) => {
      if (p.id !== id) return p;
      found = { ...p, status: body.status || p.status, notesInternal: body.notesInternal ?? p.notesInternal, updatedAt: nowIso() };
      return found;
    });
  });
  if (!found) return send(res, 404, { error: "Not found" });
  send(res, 200, { ok: true, enquiry: found });
});
