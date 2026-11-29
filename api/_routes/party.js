import { wrap, methodGuard, send, readBody, requireAuth, getStore, newId, nowIso, originOk } from "../_lib.js";

function digitsMobile(s) {
  const d = String(s || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
}
function validMobile(s) { return /^[6-9]\d{9}$/.test(digitsMobile(s)); }

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET", "POST"])) return;
  const store = await getStore();
  if (req.method === "GET") {
    if (!requireAuth(req, res)) return;
    const url = new URL(req.url, "http://localhost");
    const branch = url.searchParams.get("branch") || "";
    let rows = (await store.read("partyEnquiries")) || [];
    if (branch && branch !== "all") rows = rows.filter((p) => p.branchId === branch);
    rows = rows.slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return send(res, 200, { enquiries: rows });
  }
  if (!originOk(req)) return send(res, 403, { error: "Forbidden" });
  const body = await readBody(req);
  if (body && body.company) return send(res, 200, { ok: true });
  const branchId = body.branchId;
  if (!["santosh-nagar", "vijaya-nagar"].includes(branchId)) return send(res, 400, { error: "Choose a branch" });
  const name = String(body.name || "").trim().slice(0, 120);
  const mobile = digitsMobile(body.mobile);
  const eventDate = String(body.eventDate || "").trim();
  const location = String(body.location || "").trim().slice(0, 300);
  const guests = String(body.guests || "").trim().slice(0, 20);
  if (!name || !validMobile(mobile) || !eventDate || !location || !guests) {
    return send(res, 400, { error: "Please complete the required fields" });
  }
  const enquiry = {
    id: newId("ZAF-PTY"),
    branchId,
    name,
    mobile,
    eventDate,
    location,
    guests,
    dishes: String(body.dishes || "").trim().slice(0, 1000),
    budget: String(body.budget || "").trim().slice(0, 80),
    status: "new",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  await store.update("partyEnquiries", (list) => {
    const rows = Array.isArray(list) ? list : [];
    rows.unshift(enquiry);
    return rows.slice(0, 2000);
  });
  send(res, 201, { ok: true, id: enquiry.id, enquiry });
});
