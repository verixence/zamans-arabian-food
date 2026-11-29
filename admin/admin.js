(() => {
  const BRANCHES = [
    { id: "all", name: "All branches" },
    { id: "santosh-nagar", name: "Santosh Nagar" },
    { id: "vijaya-nagar", name: "Vijaya Nagar Colony" },
  ];
  const MODULES = [
    ["overview", "Overview"],
    ["orders", "Live orders"],
    ["kitchen", "Kitchen"],
    ["menu", "Menu"],
    ["inventory", "Stock"],
    ["staff", "Staff"],
    ["vendors", "Vendors"],
    ["purchases", "Purchases"],
    ["customers", "Customers"],
    ["accounts", "Accounts"],
    ["party", "Party orders"],
    ["feedback", "Feedback"],
    ["sales", "Daily sales"],
  ];
  const ORDER_STATUSES = ["received", "preparing", "ready", "completed", "cancelled"];
  const PARTY_STATUSES = ["new", "contacted", "confirmed", "declined", "completed"];

  const state = { view: "overview", branch: "all", ready: false };

  function $(id) { return document.getElementById(id); }
  function money(n) {
    const v = Number(n);
    return Number.isFinite(v) ? "₹" + v.toLocaleString("en-IN") : "—";
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function branchName(id) {
    return (BRANCHES.find((b) => b.id === id) || { name: id || "—" }).name;
  }

  async function api(path, opts = {}) {
    const res = await fetch(path, {
      credentials: "include",
      headers: { Accept: "application/json", ...(opts.body ? { "Content-Type": "application/json" } : {}), ...(opts.headers || {}) },
      ...opts,
      body: opts.body && typeof opts.body !== "string" ? JSON.stringify(opts.body) : opts.body,
    });
    const text = await res.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch { data = { error: text }; }
    if (!res.ok) {
      const msg = typeof data.error === "string" ? data.error
        : (data.error && data.error.message) || data.message || res.statusText;
      const err = new Error(msg);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  function showLogin(message) {
    $("app").classList.remove("is-on");
    $("login-screen").classList.remove("hidden");
    $("login-error").textContent = message || "";
  }
  function showApp() {
    $("login-screen").classList.add("hidden");
    $("app").classList.add("is-on");
    state.ready = true;
    renderChrome();
    render();
  }

  async function checkSession() {
    try {
      await api("/api/session");
      showApp();
    } catch {
      showLogin("");
    }
  }

  $("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("login-error").textContent = "";
    try {
      await api("/api/login", { method: "POST", body: { pin: $("pin").value } });
      $("pin").value = "";
      showApp();
    } catch (err) {
      $("login-error").textContent = err.message || "Could not log in.";
    }
  });

  $("logout").addEventListener("click", async () => {
    try { await api("/api/logout", { method: "POST", body: {} }); } catch (_) {}
    state.ready = false;
    showLogin("");
  });

  function renderChrome() {
    $("side-nav").innerHTML = MODULES.map(([id, label]) =>
      `<button type="button" class="side-link" data-view="${id}" ${state.view === id ? 'aria-current="page"' : ""}>${esc(label)}</button>`
    ).join("");
    $("side-nav").onclick = (e) => {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      state.view = btn.dataset.view;
      closeSidebar();
      renderChrome();
      render();
    };
    $("branch-switch").innerHTML = BRANCHES.map((b) =>
      `<button type="button" data-branch="${b.id}" aria-pressed="${state.branch === b.id}">${esc(b.name)}</button>`
    ).join("");
    $("branch-switch").onclick = (e) => {
      const btn = e.target.closest("[data-branch]");
      if (!btn) return;
      state.branch = btn.dataset.branch;
      renderChrome();
      render();
    };
    $("view-title").textContent = (MODULES.find((m) => m[0] === state.view) || [])[1] || "HQ";
  }

  $("menu-btn").addEventListener("click", () => {
    $("sidebar").classList.add("is-open");
    $("shade").classList.add("is-on");
  });
  $("shade").addEventListener("click", closeSidebar);
  function closeSidebar() {
    $("sidebar").classList.remove("is-open");
    $("shade").classList.remove("is-on");
  }

  async function render() {
    const main = $("main");
    main.innerHTML = `<p class="muted">Loading…</p>`;
    try {
      if (state.view === "overview") return await renderOverview(main);
      if (state.view === "orders") return await renderOrders(main);
      if (state.view === "kitchen") return await renderKitchen(main);
      if (state.view === "menu") return await renderMenu(main);
      if (state.view === "inventory") return await renderCollection(main, "/api/inventory", inventoryFields(), "Stock item");
      if (state.view === "staff") return await renderCollection(main, "/api/staff", staffFields(), "Staff member");
      if (state.view === "vendors") return await renderCollection(main, "/api/vendors", vendorFields(), "Vendor");
      if (state.view === "purchases") return await renderCollection(main, "/api/purchases", purchaseFields(), "Purchase");
      if (state.view === "customers") return await renderCustomers(main);
      if (state.view === "accounts") return await renderCollection(main, "/api/accounts", expenseFields(), "Expense");
      if (state.view === "party") return await renderParty(main);
      if (state.view === "feedback") return await renderFeedback(main);
      if (state.view === "sales") return await renderSales(main);
    } catch (err) {
      if (err.status === 401) return showLogin("Please log in again.");
      main.innerHTML = `<p class="muted">Could not load this section. ${esc(err.message)}</p>`;
    }
  }

  function qs(branch = state.branch) {
    return branch && branch !== "all" ? `?branch=${encodeURIComponent(branch)}` : "?branch=all";
  }

  async function renderOverview(main) {
    const d = await api("/api/overview" + qs());
    main.innerHTML = `
      <p class="muted">Figures for ${esc(d.today)} (Asia/Calcutta), ${esc(branchName(state.branch))}.</p>
      <div class="cards">
        <div class="stat"><span>Today’s orders</span><b>${d.todayOrders}</b></div>
        <div class="stat"><span>Today’s reference sales</span><b>${esc(money(d.todaySales))}</b></div>
        <div class="stat"><span>Open kitchen tickets</span><b>${d.openKitchen}</b></div>
        <div class="stat"><span>New party enquiries</span><b>${d.newParty}</b></div>
        <div class="stat"><span>Low-stock items</span><b>${d.lowStock}</b></div>
        <div class="stat"><span>Feedback notes</span><b>${d.feedback}</b></div>
      </div>
      <div class="panel"><h2>Recent orders</h2>${ordersTable(d.recentOrders || [])}</div>
      <div class="panel"><h2>Recent party enquiries</h2>${partyTable(d.recentParty || [])}</div>
    `;
    bindOrderStatus(main);
  }

  function ordersTable(rows) {
    if (!rows.length) return `<p class="muted">No orders yet.</p>`;
    return `<table><thead><tr><th>ID</th><th>When</th><th>Branch</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>
      ${rows.map((o) => `<tr data-order-id="${esc(o.id)}">
        <td>${esc(o.id)}</td>
        <td>${esc(formatWhen(o.createdAt))}</td>
        <td>${esc(branchName(o.branchId))}</td>
        <td>${esc(o.name)}<br><span class="muted">${esc(o.mobile)}</span><br><span class="muted">${esc(o.fulfillment)}</span></td>
        <td>${(o.items || []).map((i) => `${esc(i.qty)} × ${esc(i.name)}`).join("<br>")}</td>
        <td>${esc(money(o.total))}</td>
        <td>${statusSelect(o.id, o.status, ORDER_STATUSES)}</td>
      </tr>`).join("")}
    </tbody></table>`;
  }

  function statusSelect(id, current, options, kind = "order") {
    return `<select data-${kind}-status="${esc(id)}">${options.map((s) =>
      `<option value="${s}" ${s === current ? "selected" : ""}>${s}</option>`).join("")}</select>`;
  }

  function formatWhen(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Calcutta", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch { return iso; }
  }

  function bindOrderStatus(root) {
    root.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        try {
          await api("/api/order?id=" + encodeURIComponent(sel.dataset.orderStatus), { method: "PATCH", body: { status: sel.value } });
        } catch (err) { alert(err.message); render(); }
      });
    });
  }

  async function renderOrders(main) {
    const d = await api("/api/orders" + qs());
    main.innerHTML = `<div class="panel">${ordersTable(d.orders || [])}</div>
      <p class="muted">Website orders are also sent to the branch WhatsApp number. Totals use reference website prices and may vary.</p>`;
    bindOrderStatus(main);
  }

  async function renderKitchen(main) {
    const d = await api("/api/orders" + qs() + "&view=kitchen");
    const cols = ["received", "preparing", "ready"];
    const groups = Object.fromEntries(cols.map((c) => [c, []]));
    (d.orders || []).forEach((o) => { if (groups[o.status]) groups[o.status].push(o); });
    main.innerHTML = `<div class="kanban">${cols.map((c) => `
      <div class="kanban-col" data-col="${c}">
        <h2>${c}</h2>
        ${(groups[c] || []).map((o) => `
          <article class="ticket" data-order-id="${esc(o.id)}">
            <strong>${esc(o.name)}</strong>
            <div class="muted">${esc(branchName(o.branchId))} · ${esc(o.fulfillment)} · ${esc(formatWhen(o.createdAt))}</div>
            <div>${(o.items || []).map((i) => `${esc(i.qty)} × ${esc(i.name)}`).join("<br>")}</div>
            <div class="row-actions" style="margin-top:.5rem">${statusSelect(o.id, o.status, ORDER_STATUSES)}</div>
          </article>`).join("") || `<p class="muted">None</p>`}
      </div>`).join("")}</div>`;
    bindOrderStatus(main);
  }

  async function renderMenu(main) {
    const menu = await api("/api/menu-admin");
    const q = `<input type="search" id="menu-filter" placeholder="Filter dishes">`;
    const rows = (menu.items || []).map((it) => `
      <tr data-item-id="${esc(it.id)}">
        <td>${esc(it.id)}<br><strong>${esc(it.name)}</strong><br><span class="muted">${esc(it.portion || it.unit || "")} · ${esc(it.category)}</span></td>
        <td><input data-f="dineInPrice" type="number" min="0" step="1" value="${esc(it.dineInPrice ?? "")}"></td>
        <td><input data-f="takeawayPrice" type="number" min="0" step="1" value="${esc(it.takeawayPrice ?? "")}"></td>
        <td><input data-f="websitePrice" type="number" min="0" step="1" value="${esc(it.websitePrice ?? "")}"></td>
        <td><input data-f="zomato-santosh-nagar" type="number" min="0" step="1" value="${esc((it.zomatoPrices || {})["santosh-nagar"] ?? "")}"></td>
        <td><input data-f="swiggy-santosh-nagar" type="number" min="0" step="1" value="${esc((it.swiggyPrices || {})["santosh-nagar"] ?? "")}"></td>
        <td><input data-f="zomato-vijaya-nagar" type="number" min="0" step="1" value="${esc((it.zomatoPrices || {})["vijaya-nagar"] ?? "")}"></td>
        <td><input data-f="swiggy-vijaya-nagar" type="number" min="0" step="1" value="${esc((it.swiggyPrices || {})["vijaya-nagar"] ?? "")}"></td>
        <td>
          <label><input data-f="available" type="checkbox" ${it.available !== false ? "checked" : ""}> Available</label>
          <button type="button" class="btn btn--small" data-save="${esc(it.id)}">Save</button>
        </td>
      </tr>`).join("");
    main.innerHTML = `<div class="panel">
      <p class="muted">Website prices appear on the public menu after you save. Channel prices are for internal use. Leave a box blank if the price is not known.</p>
      ${q}
      <table id="menu-table"><thead><tr>
        <th>Item</th><th>Dine-in</th><th>Takeaway</th><th>Website</th>
        <th>Zomato SN</th><th>Swiggy SN</th><th>Zomato VN</th><th>Swiggy VN</th><th></th>
      </tr></thead><tbody>${rows}</tbody></table>
    </div>`;
    $("menu-filter").addEventListener("input", () => {
      const qv = $("menu-filter").value.toLowerCase();
      main.querySelectorAll("tbody tr").forEach((tr) => {
        tr.style.display = tr.textContent.toLowerCase().includes(qv) ? "" : "none";
      });
    });
    main.querySelectorAll("[data-save]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const tr = btn.closest("tr");
        const num = (sel) => {
          const v = tr.querySelector(sel)?.value;
          if (v === "" || v == null) return null;
          const n = Number(v);
          return Number.isFinite(n) ? n : null;
        };
        const patch = {
          id: btn.dataset.save,
          dineInPrice: num('[data-f="dineInPrice"]'),
          takeawayPrice: num('[data-f="takeawayPrice"]'),
          websitePrice: num('[data-f="websitePrice"]'),
          available: tr.querySelector('[data-f="available"]').checked,
          zomatoPrices: {
            "santosh-nagar": num('[data-f="zomato-santosh-nagar"]'),
            "vijaya-nagar": num('[data-f="zomato-vijaya-nagar"]'),
          },
          swiggyPrices: {
            "santosh-nagar": num('[data-f="swiggy-santosh-nagar"]'),
            "vijaya-nagar": num('[data-f="swiggy-vijaya-nagar"]'),
          },
        };
        btn.disabled = true;
        try {
          await api("/api/menu", { method: "PATCH", body: { item: patch } });
          btn.textContent = "Saved";
          setTimeout(() => { btn.textContent = "Save"; btn.disabled = false; }, 900);
        } catch (err) {
          btn.disabled = false;
          alert(err.message);
        }
      });
    });
  }

  function inventoryFields() {
    return [
      ["name", "Item", "text"],
      ["branchId", "Branch", "branch"],
      ["quantity", "Quantity", "number"],
      ["unit", "Unit", "text"],
      ["reorderLevel", "Reorder level", "number"],
      ["notes", "Notes", "text"],
    ];
  }
  function staffFields() {
    return [
      ["name", "Name", "text"],
      ["role", "Role", "text"],
      ["branchId", "Branch", "branch"],
      ["mobile", "Mobile", "tel"],
      ["status", "Status", "text"],
    ];
  }
  function vendorFields() {
    return [
      ["name", "Vendor"],
      ["contact", "Contact"],
      ["mobile", "Mobile", "tel"],
      ["category", "Supplies"],
      ["notes", "Notes"],
    ];
  }
  function purchaseFields() {
    return [
      ["date", "Date", "date"],
      ["vendor", "Vendor"],
      ["branchId", "Branch", "branch"],
      ["items", "What was bought"],
      ["amount", "Amount", "number"],
      ["notes", "Notes"],
    ];
  }
  function expenseFields() {
    return [
      ["date", "Date", "date"],
      ["branchId", "Branch", "branch"],
      ["category", "Category"],
      ["description", "Description"],
      ["amount", "Amount", "number"],
    ];
  }

  function fieldControl(f, value) {
    const [name, label, type = "text"] = f;
    if (type === "branch") {
      const opts = BRANCHES.map((b) => `<option value="${b.id}" ${String(value || "") === b.id ? "selected" : ""}>${esc(b.name)}</option>`).join("");
      return `<label>${esc(label)}<select name="${name}">${opts}</select></label>`;
    }
    return `<label>${esc(label)}<input name="${name}" type="${type}" value="${esc(value ?? "")}"></label>`;
  }

  async function renderCollection(main, path, fields, noun) {
    const d = await api(path + qs());
    const items = d.items || [];
    main.innerHTML = `
      <div class="panel">
        <h2>Add ${esc(noun.toLowerCase())}</h2>
        <form class="form-grid" id="add-form">${fields.map((f) => fieldControl(f, f[2] === "date" ? new Date().toISOString().slice(0, 10) : "")).join("")}
          <div><button class="btn" type="submit">Add</button></div>
        </form>
      </div>
      <div class="panel">${items.length ? `<table><thead><tr>${fields.map((f) => `<th>${esc(f[1])}</th>`).join("")}<th></th></tr></thead><tbody>
        ${items.map((it) => `<tr>
          ${fields.map((f) => `<td>${esc(f[0] === "branchId" ? branchName(it[f[0]]) : (f[0] === "amount" ? money(it[f[0]]) : it[f[0]]))}</td>`).join("")}
          <td><button class="btn btn--line btn--small" data-del="${esc(it.id)}">Remove</button></td>
        </tr>`).join("")}
      </tbody></table>` : `<p class="muted">Nothing recorded yet.</p>`}</div>`;
    $("add-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const body = Object.fromEntries(fd.entries());
      if (body.amount != null) body.amount = body.amount === "" ? null : Number(body.amount);
      if (body.quantity != null) body.quantity = body.quantity === "" ? null : Number(body.quantity);
      if (body.reorderLevel != null) body.reorderLevel = body.reorderLevel === "" ? null : Number(body.reorderLevel);
      if (body.reorderLevel != null && body.quantity != null) body.lowStock = Number(body.quantity) <= Number(body.reorderLevel);
      try { await api(path, { method: "POST", body }); render(); }
      catch (err) { alert(err.message); }
    });
    main.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Remove this record?")) return;
        try { await api(path, { method: "DELETE", body: { id: btn.dataset.del } }); render(); }
        catch (err) { alert(err.message); }
      });
    });
  }

  async function renderCustomers(main) {
    const d = await api("/api/customers" + qs());
    const items = d.items || [];
    main.innerHTML = `<div class="panel">${items.length ? `<table><thead><tr><th>Name</th><th>Mobile</th><th>Orders</th><th>Last branch</th><th>Last order</th></tr></thead><tbody>
      ${items.map((c) => `<tr><td>${esc(c.name)}</td><td>${esc(c.mobile)}</td><td>${esc(c.orders || 0)}</td><td>${esc(branchName(c.lastBranchId))}</td><td>${esc(formatWhen(c.lastOrderAt))}</td></tr>`).join("")}
    </tbody></table>` : `<p class="muted">Customers will appear here when website orders are placed.</p>`}</div>`;
  }

  function partyTable(rows) {
    if (!rows.length) return `<p class="muted">No party enquiries yet.</p>`;
    return `<table><thead><tr><th>ID</th><th>When</th><th>Branch</th><th>Contact</th><th>Event</th><th>Status</th></tr></thead><tbody>
      ${rows.map((p) => `<tr>
        <td>${esc(p.id)}</td>
        <td>${esc(formatWhen(p.createdAt))}</td>
        <td>${esc(branchName(p.branchId))}</td>
        <td>${esc(p.name)}<br><span class="muted">${esc(p.mobile)}</span></td>
        <td>${esc(p.eventDate)} · ${esc(p.guests)} guests<br>${esc(p.location)}<br>${esc(p.dishes || "")}${p.budget ? `<br>Budget: ${esc(p.budget)}` : ""}</td>
        <td>${statusSelect(p.id, p.status, PARTY_STATUSES, "party")}</td>
      </tr>`).join("")}
    </tbody></table>`;
  }

  async function renderParty(main) {
    const d = await api("/api/party" + qs());
    main.innerHTML = `<div class="panel">${partyTable(d.enquiries || [])}</div>
      <p class="muted">Availability, packing and any payment terms are confirmed with the branch for each enquiry. The public site does not publish an advance-payment rule.</p>`;
    main.querySelectorAll("[data-party-status]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        try { await api("/api/party-item?id=" + encodeURIComponent(sel.dataset.partyStatus), { method: "PATCH", body: { status: sel.value } }); }
        catch (err) { alert(err.message); render(); }
      });
    });
  }

  async function renderFeedback(main) {
    const d = await api("/api/feedback" + qs());
    const rows = d.feedback || [];
    main.innerHTML = `<div class="panel">${rows.length ? `<table><thead><tr><th>When</th><th>Branch</th><th>From</th><th>Message</th></tr></thead><tbody>
      ${rows.map((f) => `<tr><td>${esc(formatWhen(f.createdAt))}</td><td>${esc(branchName(f.branchId))}</td><td>${esc(f.name)} ${esc(f.mobile)}</td><td>${esc(f.message)}</td></tr>`).join("")}
    </tbody></table>` : `<p class="muted">No feedback yet.</p>`}</div>`;
  }

  async function renderSales(main) {
    const d = await api("/api/sales" + qs());
    const days = d.days || [];
    main.innerHTML = `<div class="panel">
      <p>Reference total: <strong>${esc(money(d.total))}</strong> across ${esc(d.orders)} orders (cancelled orders excluded).</p>
      ${days.length ? `<table><thead><tr><th>Date</th><th>Orders</th><th>Total</th><th>By branch</th></tr></thead><tbody>
        ${days.map((day) => `<tr><td>${esc(day.date)}</td><td>${esc(day.orders)}</td><td>${esc(money(day.total))}</td><td>${esc(Object.entries(day.byBranch || {}).map(([k, v]) => branchName(k) + " " + money(v)).join(" · "))}</td></tr>`).join("")}
      </tbody></table>` : `<p class="muted">No sales recorded yet.</p>`}
      <p class="muted">These totals use the reference website prices recorded with each order. They are not a substitute for POS or tax accounts.</p>
    </div>`;
  }

  checkSession();
})();
