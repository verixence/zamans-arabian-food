import { wrap, methodGuard, send, requireAuth, getStore } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET"])) return;
  if (!requireAuth(req, res)) return;
  const store = await getStore();
  const menu = await store.read("menu");
  send(res, 200, menu);
});
