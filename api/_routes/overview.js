import { wrap, methodGuard, send, requireAuth, getStore, istDate } from "../_lib.js";

export default wrap(async function (req, res) {
  if (!methodGuard(req, res, ["GET"])) return;
  if (!requireAuth(req, res)) return;
  const store = await getStore();
  const url = new URL(req.url, "http://localhost");
  const branch = url.searchParams.get("branch") || "all";
  const inBranch = (row) => !branch || branch === "all" || row.branchId === branch;
  const orders = ((await store.read("orders")) || []).filter(inBranch);
  const party = ((await store.read("partyEnquiries")) || []).filter(inBranch);
  const feedback = ((await store.read("feedback")) || []).filter((f) => !f.branchId || inBranch(f));
  const inventory = ((await store.read("inventory")) || []).filter((r) => !r.branchId || inBranch(r) || r.branchId === "all");
  const today = istDate();
  const todays = orders.filter((o) => istDate(new Date(o.createdAt)) === today);
  const paidish = todays.filter((o) => o.status !== "cancelled");
  const sales = paidish.reduce((n, o) => n + (Number(o.total) || 0), 0);
  const lowStock = inventory.filter((i) => i.lowStock || (i.reorderLevel != null && Number(i.quantity) <= Number(i.reorderLevel)));
  send(res, 200, {
    branch,
    today,
    todayOrders: todays.length,
    todaySales: sales,
    openKitchen: orders.filter((o) => ["received", "preparing", "ready"].includes(o.status)).length,
    newParty: party.filter((p) => p.status === "new").length,
    feedback: feedback.length,
    lowStock: lowStock.length,
    recentOrders: orders.slice(0, 8),
    recentParty: party.slice(0, 5),
  });
});
