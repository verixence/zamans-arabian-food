import handler from "./orders.js";
export default async function (req, res) {
  const url = new URL(req.url, "http://localhost");
  if (!url.searchParams.get("view")) url.searchParams.set("view", "kitchen");
  req.url = url.pathname + "?" + url.searchParams.toString();
  return handler(req, res);
}
