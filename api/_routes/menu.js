import { wrap, methodGuard, send, readBody, requireAuthWrite, getStore, publicMenu } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET", "PUT", "PATCH"])) return;
  const store = await getStore();
  if (req.method === "GET") {
    const menu = await store.read("menu");
    return send(res, 200, publicMenu(menu));
  }
  if (!requireAuthWrite(req, res)) return;
  const body = await readBody(req);
  if (req.method === "PUT") {
    if (!body || !Array.isArray(body.items)) return send(res, 400, { error: "Missing items" });
    const current = await store.read("menu");
    const next = {
      categories: Array.isArray(body.categories) ? body.categories : current.categories,
      items: body.items,
      updatedAt: Date.now(),
    };
    await store.write("menu", next);
    return send(res, 200, { ok: true, menu: req.query && req.query.full === "1" ? next : publicMenu(next), updatedAt: next.updatedAt });
  }
  // PATCH one item (or a list of patches)
  const patch = body.item || body;
  if (!patch || !patch.id) return send(res, 400, { error: "Missing item id" });
  const updated = await store.update("menu", (menu) => {
    const items = (menu.items || []).map((it) => it.id === patch.id ? { ...it, ...patch, id: it.id } : it);
    if (!items.some((it) => it.id === patch.id)) items.push(patch);
    return { ...menu, items, updatedAt: Date.now() };
  });
  send(res, 200, { ok: true, item: updated.items.find((it) => it.id === patch.id), updatedAt: updated.updatedAt });
});
