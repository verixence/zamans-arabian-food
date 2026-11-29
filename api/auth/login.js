import { wrap, methodGuard, readBody, send, verifyPin, validPin, signSession, setSessionCookie, loginAllowed, recordLoginFail, recordLoginOk, originOk, MAX_FAILS } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["POST"])) return;
  if (!originOk(req)) return send(res, 403, { error: "Forbidden" });
  const body = await readBody(req);
  const gate = await loginAllowed();
  if (gate.locked) return send(res, 429, { error: "Too many wrong PINs. Try again in a few minutes.", retryAfterMs: gate.retryAfterMs });
  if (!validPin(body.pin) || !(await verifyPin(body.pin))) {
    const next = await recordLoginFail(gate.meta);
    return send(res, 401, { error: "Wrong PIN", attemptsLeft: next.lockedUntil ? 0 : MAX_FAILS - (next.failCount || 0) });
  }
  await recordLoginOk();
  setSessionCookie(res, signSession());
  send(res, 200, { ok: true });
});
