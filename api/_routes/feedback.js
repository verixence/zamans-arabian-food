import { wrap, methodGuard, send, readBody, requireAuth, getStore, newId, nowIso, originOk } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET", "POST"])) return;
  const store = await getStore();
  if (req.method === "GET") {
    if (!requireAuth(req, res)) return;
    const url = new URL(req.url, "http://localhost");
    const branch = url.searchParams.get("branch") || "";
    let rows = (await store.read("feedback")) || [];
    if (branch && branch !== "all") rows = rows.filter((f) => !f.branchId || f.branchId === branch);
    return send(res, 200, { feedback: rows.slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))) });
  }
  if (!originOk(req)) return send(res, 403, { error: "Forbidden" });
  const body = await readBody(req);
  if (body && body.company) return send(res, 200, { ok: true });
  const name = String(body.name || "").trim().slice(0, 120);
  const mobile = String(body.mobile || "").trim().slice(0, 20);
  const message = String(body.message || "").trim().slice(0, 2000);
  if ((!name && !mobile) || !message) return send(res, 400, { error: "Please add a message and a name or mobile number" });
  const row = {
    id: newId("ZAF-FB"),
    name,
    mobile,
    branchId: ["santosh-nagar", "vijaya-nagar"].includes(body.branchId) ? body.branchId : "",
    message,
    createdAt: nowIso(),
  };
  await store.update("feedback", (list) => {
    const rows = Array.isArray(list) ? list : [];
    rows.unshift(row);
    return rows.slice(0, 2000);
  });
  send(res, 201, { ok: true, id: row.id });
});
