import { wrap, methodGuard, send, readSession } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET"])) return;
  const session = readSession(req);
  if (!session) return send(res, 401, { ok: false });
  send(res, 200, { ok: true, exp: session.exp });
});
