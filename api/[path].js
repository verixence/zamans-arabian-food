import { send } from "./_lib.js";
import login from "./_routes/auth-login.js";
import logout from "./_routes/auth-logout.js";
import session from "./_routes/auth-session.js";
import menu from "./_routes/menu.js";
import menuAdmin from "./_routes/menu-admin.js";
import orders from "./_routes/orders.js";
import orderId from "./_routes/order-id.js";
import party from "./_routes/party.js";
import partyId from "./_routes/party-id.js";
import feedback from "./_routes/feedback.js";
import inventory from "./_routes/inventory.js";
import staff from "./_routes/staff.js";
import vendors from "./_routes/vendors.js";
import purchases from "./_routes/purchases.js";
import customers from "./_routes/customers.js";
import accounts from "./_routes/accounts.js";
import overview from "./_routes/overview.js";
import sales from "./_routes/sales.js";
import kitchen from "./_routes/kitchen.js";

function pathname(req) {
  try {
    return new URL(req.url, "http://localhost").pathname.replace(/\/$/, "") || "/";
  } catch {
    return String(req.url || "").split("?")[0].replace(/\/$/, "") || "/";
  }
}

function attachQuery(req) {
  try {
    const url = new URL(req.url, "http://localhost");
    req.query = { ...(req.query || {}), ...Object.fromEntries(url.searchParams) };
  } catch {
    req.query = req.query || {};
  }
}

function match(req) {
  const path = pathname(req);
  const parts = path.split("/").filter(Boolean);
  // parts: ["api", ...]
  const rest = parts[0] === "api" ? parts.slice(1) : parts;
  if ((rest[0] === "auth" && rest[1] === "login") || rest[0] === "login") return login;
  if ((rest[0] === "auth" && rest[1] === "logout") || rest[0] === "logout") return logout;
  if ((rest[0] === "auth" && rest[1] === "session") || rest[0] === "session") return session;
  if (rest[0] === "order") {
    if (!req.query.id && rest[1]) req.query = { ...(req.query || {}), id: rest[1] };
    return orderId;
  }
  if (rest[0] === "party-item") {
    if (!req.query.id && rest[1]) req.query = { ...(req.query || {}), id: rest[1] };
    return partyId;
  }
  if (rest[0] === "menu-admin") return menuAdmin;
  if (rest[0] === "menu") return menu;
  if (rest[0] === "orders" && rest[1]) {
    req.query = { ...(req.query || {}), id: rest[1] };
    return orderId;
  }
  if (rest[0] === "orders") return orders;
  if (rest[0] === "party" && rest[1]) {
    req.query = { ...(req.query || {}), id: rest[1] };
    return partyId;
  }
  if (rest[0] === "party") return party;
  if (rest[0] === "feedback") return feedback;
  if (rest[0] === "inventory") return inventory;
  if (rest[0] === "staff") return staff;
  if (rest[0] === "vendors") return vendors;
  if (rest[0] === "purchases") return purchases;
  if (rest[0] === "customers") return customers;
  if (rest[0] === "accounts") return accounts;
  if (rest[0] === "overview") return overview;
  if (rest[0] === "sales") return sales;
  if (rest[0] === "kitchen") return kitchen;
  return null;
}

export default async function handler(req, res) {
  attachQuery(req);
  const route = match(req);
  if (!route) return send(res, 404, { error: "Not found" });
  return route(req, res);
}
