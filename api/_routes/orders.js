import { wrap, methodGuard, send, readBody, requireAuth, requireAuthWrite, getStore, publicMenu, newId, nowIso, originOk } from "../_lib.js";

const STATUSES = ["received", "preparing", "ready", "completed", "cancelled"];

function digitsMobile(s) {
  const d = String(s || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
}

function validMobile(s) {
  return /^[6-9]\d{9}$/.test(digitsMobile(s));
}

async function buildOrder(store, body) {
  if (body && body.company) return { error: "Ignored", status: 200 };
  const menu = publicMenu(await store.read("menu"));
  const branchId = body.branchId;
  if (!["santosh-nagar", "vijaya-nagar"].includes(branchId)) return { error: "Choose a branch", status: 400 };
  const name = String(body.name || "").trim().slice(0, 120);
  const mobile = digitsMobile(body.mobile);
  if (!name || !validMobile(mobile)) return { error: "Name and a 10-digit mobile number are required", status: 400 };
  const fulfillment = ["takeaway", "dining", "delivery"].includes(body.fulfillment) ? body.fulfillment : "takeaway";
  const requested = Array.isArray(body.items) ? body.items : [];
  if (!requested.length) return { error: "Cart is empty", status: 400 };
  const lines = [];
  for (const row of requested.slice(0, 80)) {
    const item = menu.items.find((it) => it.id === row.id);
    const qty = Math.max(1, Math.min(99, Number(row.qty) || 0));
    if (!item || !qty || item.available === false) continue;
    const unit = Number(item.websitePrice) || 0;
    lines.push({
      id: item.id,
      name: item.name,
      portion: item.portion || "",
      qty,
      unitPrice: unit,
      lineTotal: unit * qty,
    });
  }
  if (!lines.length) return { error: "No available items in the cart", status: 400 };
  const total = lines.reduce((n, l) => n + l.lineTotal, 0);
  const order = {
    id: newId("ZAF-ORD"),
    branchId,
    name,
    mobile,
    notes: String(body.notes || "").trim().slice(0, 1000),
    fulfillment,
    address: fulfillment === "delivery" ? String(body.address || "").trim().slice(0, 500) : "",
    items: lines,
    total,
    status: "received",
    source: "website",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  return { order };
}

async function upsertCustomer(store, order) {
  await store.update("customers", (list) => {
    const rows = Array.isArray(list) ? list : [];
    const i = rows.findIndex((c) => c.mobile === order.mobile);
    const rec = i >= 0 ? rows[i] : { id: newId("ZAF-CUS"), mobile: order.mobile, name: order.name, createdAt: nowIso(), orders: 0, lastBranchId: "", lastOrderAt: "" };
    rec.name = rec.name || order.name;
    rec.orders = (rec.orders || 0) + 1;
    rec.lastBranchId = order.branchId;
    rec.lastOrderAt = order.createdAt;
    rec.updatedAt = nowIso();
    if (i >= 0) rows[i] = rec;
    else rows.unshift(rec);
    return rows;
  });
}

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET", "POST"])) return;
  const store = await getStore();
  if (req.method === "GET") {
    if (!requireAuth(req, res)) return;
    const all = (await store.read("orders")) || [];
    const url = new URL(req.url, "http://localhost");
    const branch = url.searchParams.get("branch") || "";
    const status = url.searchParams.get("status") || "";
    const view = url.searchParams.get("view") || "";
    let rows = all;
    if (branch && branch !== "all") rows = rows.filter((o) => o.branchId === branch);
    if (status) rows = rows.filter((o) => o.status === status);
    if (view === "kitchen") rows = rows.filter((o) => !["completed", "cancelled"].includes(o.status));
    rows = rows.slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return send(res, 200, { orders: rows });
  }
  if (!originOk(req)) return send(res, 403, { error: "Forbidden" });
  const body = await readBody(req);
  const built = await buildOrder(store, body);
  if (built.error) return send(res, built.status || 400, { error: built.error });
  await store.update("orders", (list) => {
    const rows = Array.isArray(list) ? list : [];
    rows.unshift(built.order);
    return rows.slice(0, 2000);
  });
  await upsertCustomer(store, built.order);
  send(res, 201, { ok: true, id: built.order.id, total: built.order.total, order: built.order });
});
