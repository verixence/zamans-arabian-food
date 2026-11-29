import { wrap, methodGuard, send, clearSessionCookie, originOk } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["POST"])) return;
  if (!originOk(req)) return send(res, 403, { error: "Forbidden" });
  clearSessionCookie(res);
  send(res, 200, { ok: true });
});
