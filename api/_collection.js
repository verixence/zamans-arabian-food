import { wrap, methodGuard, send, readBody, requireAuth, requireAuthWrite, getStore, newId, nowIso } from "./_lib.js";

export function collectionHandler(key, prefix) {
  return wrap(async function (req, res) {
    if (!methodGuard(req, res, ["GET", "POST", "PUT", "PATCH", "DELETE"])) return;
    const store = await getStore();
    if (req.method === "GET") {
      if (!requireAuth(req, res)) return;
      const url = new URL(req.url, "http://localhost");
      const branch = url.searchParams.get("branch") || "";
      let rows = (await store.read(key)) || [];
      if (branch && branch !== "all") rows = rows.filter((r) => !r.branchId || r.branchId === branch || r.branchId === "all");
      return send(res, 200, { items: rows });
    }
    if (!requireAuthWrite(req, res)) return;
    const body = await readBody(req);
    if (req.method === "PUT") {
      if (!Array.isArray(body.items)) return send(res, 400, { error: "Missing items" });
      await store.write(key, body.items);
      return send(res, 200, { ok: true, items: body.items });
    }
    if (req.method === "POST") {
      const row = { ...body, id: body.id || newId(prefix), createdAt: nowIso(), updatedAt: nowIso() };
      delete row.company;
      const items = await store.update(key, (list) => {
        const rows = Array.isArray(list) ? list : [];
        rows.unshift(row);
        return rows;
      });
      return send(res, 201, { ok: true, item: row, items });
    }
    if (req.method === "PATCH") {
      const id = body.id || req.query.id;
      if (!id) return send(res, 400, { error: "Missing id" });
      let found = null;
      await store.update(key, (list) => {
        const rows = Array.isArray(list) ? list : [];
        return rows.map((r) => {
          if (r.id !== id) return r;
          found = { ...r, ...body, id: r.id, createdAt: r.createdAt, updatedAt: nowIso() };
          return found;
        });
      });
      if (!found) return send(res, 404, { error: "Not found" });
      return send(res, 200, { ok: true, item: found });
    }
    const id = body.id || req.query.id;
    if (!id) return send(res, 400, { error: "Missing id" });
    await store.update(key, (list) => (Array.isArray(list) ? list : []).filter((r) => r.id !== id));
    send(res, 200, { ok: true });
  });
}
