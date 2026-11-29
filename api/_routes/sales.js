import { wrap, methodGuard, send, requireAuth, getStore, istDate } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET"])) return;
  if (!requireAuth(req, res)) return;
  const store = await getStore();
  const url = new URL(req.url, "http://localhost");
  const branch = url.searchParams.get("branch") || "all";
  const from = url.searchParams.get("from") || "";
  const to = url.searchParams.get("to") || "";
  let orders = (await store.read("orders")) || [];
  if (branch && branch !== "all") orders = orders.filter((o) => o.branchId === branch);
  orders = orders.filter((o) => o.status !== "cancelled");
  const rows = {};
  for (const o of orders) {
    const day = istDate(new Date(o.createdAt));
    if (from && day < from) continue;
    if (to && day > to) continue;
    if (!rows[day]) rows[day] = { date: day, orders: 0, total: 0, byBranch: {} };
    rows[day].orders += 1;
    rows[day].total += Number(o.total) || 0;
    rows[day].byBranch[o.branchId] = (rows[day].byBranch[o.branchId] || 0) + (Number(o.total) || 0);
  }
  const days = Object.values(rows).sort((a, b) => b.date.localeCompare(a.date));
  send(res, 200, { days, total: days.reduce((n, d) => n + d.total, 0), orders: days.reduce((n, d) => n + d.orders, 0) });
});
