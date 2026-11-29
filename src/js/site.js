/* Public site behaviour for Zaman’s Arabian Food. */
(function () {
  const I18N = {
    en: {
      nav_home: "Home",
      nav_menu: "Menu",
      nav_branches: "Branches",
      nav_order: "Order Online",
      nav_party: "Party Orders",
      nav_gallery: "Gallery",
      nav_about: "About",
      nav_contact: "Contact",
      cta_menu: "View the menu",
      cta_order: "Order online",
      cta_call: "Call",
      cta_whatsapp: "WhatsApp",
      cta_directions: "Directions",
      cta_add: "Add",
      search_placeholder: "Search the menu",
      prices_vary: "Prices shown are reference menu prices and may vary.",
      representative: "Representative image",
      powered: "Powered by",
      open_menu: "Open menu",
      close_menu: "Close menu",
      open_cart: "Open cart",
      cart: "Your cart",
      cart_empty: "Your cart is empty.",
      checkout: "Send order on WhatsApp",
      branch: "Branch",
      choose_branch: "Choose a branch",
      name: "Name",
      mobile: "Mobile number",
      notes: "Notes (optional)",
      fulfilment: "How would you like to receive this?",
      takeaway: "Takeaway",
      dining: "Dine-in",
      delivery: "Delivery",
      address: "Delivery address",
      delivery_note: "Delivery availability and charges will be confirmed by the branch on WhatsApp.",
      event_date: "Event date",
      location: "Event location",
      guests: "Number of guests",
      dishes: "Preferred dishes",
      budget: "Budget (optional)",
      send_enquiry: "Send enquiry on WhatsApp",
      hours: "Listed hours",
      hours_note: "Please confirm times with the branch.",
      all: "All",
      qty: "Quantity",
      total: "Reference total",
      remove: "Remove",
      unavailable: "Currently unavailable",
      order_need_branch: "Please choose a branch.",
      order_need_items: "Add at least one item to the cart.",
      order_need_contact: "Please add your name and a 10-digit mobile number.",
      order_sending: "Recording your order…",
      order_ready: "Opening WhatsApp with your itemised order.",
      order_wa_only: "We could not record the order online, but WhatsApp will still open with your order.",
      party_sending: "Sending your enquiry…",
      party_ready: "Opening WhatsApp with your enquiry.",
      party_need: "Please fill in your name, mobile number, event date, location and number of guests.",
      feedback_send: "Send feedback",
      feedback_thanks: "Thank you. Your feedback has been recorded.",
      feedback_need: "Please add your name or mobile number, and a message.",
      rupee_piece: "/ piece",
    },
    ar: {
      nav_home: "الرئيسية",
      nav_menu: "القائمة",
      nav_branches: "الفروع",
      nav_order: "اطلب عبر الإنترنت",
      nav_party: "طلبات المناسبات",
      nav_gallery: "المعرض",
      nav_about: "من نحن",
      nav_contact: "اتصل بنا",
      cta_menu: "عرض القائمة",
      cta_order: "اطلب الآن",
      cta_call: "اتصال",
      cta_whatsapp: "واتساب",
      cta_directions: "الاتجاهات",
      cta_add: "أضف",
      search_placeholder: "ابحث في القائمة",
      prices_vary: "الأسعار للمرجع وقد تختلف.",
      representative: "صورة توضيحية",
      powered: "بدعم من",
      open_menu: "فتح القائمة",
      close_menu: "إغلاق القائمة",
      open_cart: "فتح السلة",
      cart: "سلتك",
      cart_empty: "سلتك فارغة.",
      checkout: "أرسل الطلب عبر واتساب",
      branch: "الفرع",
      choose_branch: "اختر فرعاً",
      name: "الاسم",
      mobile: "رقم الجوال",
      notes: "ملاحظات (اختياري)",
      fulfilment: "كيف تفضل الاستلام؟",
      takeaway: "سفري",
      dining: "داخل المطعم",
      delivery: "توصيل",
      address: "عنوان التوصيل",
      delivery_note: "يتم تأكيد التوصيل والرسوم مع الفرع عبر واتساب.",
      event_date: "تاريخ المناسبة",
      location: "مكان المناسبة",
      guests: "عدد الضيوف",
      dishes: "الأطباق المفضلة",
      budget: "الميزانية (اختياري)",
      send_enquiry: "أرسل الاستفسار عبر واتساب",
      hours: "ساعات العمل المعلنة",
      hours_note: "يرجى تأكيد المواعيد مع الفرع.",
      all: "الكل",
      qty: "الكمية",
      total: "المجموع المرجعي",
      remove: "حذف",
      unavailable: "غير متوفر حالياً",
      order_need_branch: "يرجى اختيار الفرع.",
      order_need_items: "أضف صنفاً واحداً على الأقل إلى السلة.",
      order_need_contact: "يرجى إدخال الاسم ورقم جوال من 10 أرقام.",
      order_sending: "جاري تسجيل طلبك…",
      order_ready: "سيتم فتح واتساب مع تفاصيل طلبك.",
      order_wa_only: "تعذر تسجيل الطلب على الموقع، وسيفتح واتساب بطلبك.",
      party_sending: "جاري إرسال استفسارك…",
      party_ready: "سيتم فتح واتساب بالاستفسار.",
      party_need: "يرجى إدخال الاسم، رقم الجوال، تاريخ المناسبة، المكان وعدد الضيوف.",
      feedback_send: "إرسال الملاحظات",
      feedback_thanks: "شكراً لك. تم تسجيل ملاحظاتك.",
      feedback_need: "يرجى إدخال الاسم أو رقم الجوال، مع الرسالة.",
      rupee_piece: "/ قطعة",
    },
    ur: {
      nav_home: "ہوم",
      nav_menu: "مینو",
      nav_branches: "برانچز",
      nav_order: "آن لائن آرڈر",
      nav_party: "پارٹی آرڈرز",
      nav_gallery: "گیلری",
      nav_about: "ہمارے بارے میں",
      nav_contact: "رابطہ",
      cta_menu: "مینو دیکھیں",
      cta_order: "آن لائن آرڈر کریں",
      cta_call: "کال",
      cta_whatsapp: "واٹس ایپ",
      cta_directions: "راستہ",
      cta_add: "شامل کریں",
      search_placeholder: "مینو تلاش کریں",
      prices_vary: "قیمتیں صرف حوالہ کے لیے ہیں اور تبدیل ہو سکتی ہیں۔",
      representative: "نمائندہ تصویر",
      powered: "پاورڈ بائے",
      open_menu: "مینو کھولیں",
      close_menu: "مینو بند کریں",
      open_cart: "کارٹ کھولیں",
      cart: "آپ کا کارٹ",
      cart_empty: "آپ کا کارٹ خالی ہے۔",
      checkout: "واٹس ایپ پر آرڈر بھیجیں",
      branch: "برانچ",
      choose_branch: "برانچ منتخب کریں",
      name: "نام",
      mobile: "موبائل نمبر",
      notes: "نوٹس (اختیاری)",
      fulfilment: "آپ یہ کیسے لینا چاہتے ہیں؟",
      takeaway: "ٹیک اوے",
      dining: "ڈائن اِن",
      delivery: "ڈیلیوری",
      address: "ڈیلیوری ایڈریس",
      delivery_note: "ڈیلیوری اور چارجز برانچ واٹس ایپ پر تصدیق کرے گی۔",
      event_date: "تقریب کی تاریخ",
      location: "تقریب کی جگہ",
      guests: "مہمانوں کی تعداد",
      dishes: "پسندیدہ پکوان",
      budget: "بجٹ (اختیاری)",
      send_enquiry: "واٹس ایپ پر استفسار بھیجیں",
      hours: "درج اوقات",
      hours_note: "براہ کرم اوقات برانچ سے تصدیق کریں۔",
      all: "تمام",
      qty: "مقدار",
      total: "حوالہ جاتی کل",
      remove: "ہٹائیں",
      unavailable: "اس وقت دستیاب نہیں",
      order_need_branch: "براہ کرم برانچ منتخب کریں۔",
      order_need_items: "کارٹ میں کم از کم ایک آئٹم شامل کریں۔",
      order_need_contact: "براہ کرم نام اور 10 ہندسوں کا موبائل نمبر لکھیں۔",
      order_sending: "آپ کا آرڈر ریکارڈ ہو رہا ہے…",
      order_ready: "واٹس ایپ آپ کے آرڈر کے ساتھ کھل رہا ہے۔",
      order_wa_only: "آن لائن آرڈر ریکارڈ نہیں ہو سکا، لیکن واٹس ایپ پھر بھی کھلے گا۔",
      party_sending: "آپ کا استفسار بھیجا جا رہا ہے…",
      party_ready: "واٹس ایپ آپ کے استفسار کے ساتھ کھل رہا ہے۔",
      party_need: "براہ کرم نام، موبائل، تاریخ، مقام اور مہمانوں کی تعداد درج کریں۔",
      feedback_send: "فیڈبیک بھیجیں",
      feedback_thanks: "شکریہ۔ آپ کا فیڈبیک ریکارڈ ہو گیا ہے۔",
      feedback_need: "براہ کرم نام یا موبائل، اور پیغام لکھیں۔",
      rupee_piece: "/ عدد",
    },
  };

  const CART_KEY = "zamans-cart-v1";
  const LANG_KEY = "zamans-lang";
  const BRANCH_KEY = "zamans-branch";

  const state = {
    lang: "en",
    menu: { categories: [], items: [], disclaimer: "" },
    cart: { items: {}, branchId: "" },
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function money(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return "";
    return "₹" + num.toLocaleString("en-IN");
  }

  function priceLabel(item) {
    if (item.priceMin != null && item.priceMax != null) {
      return money(item.priceMin) + "–" + money(item.priceMax).replace("₹", "");
    }
    let s = money(item.websitePrice);
    if (item.unit === "piece") s += " " + t("rupee_piece");
    return s;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) state.cart = Object.assign({ items: {}, branchId: "" }, JSON.parse(raw));
    } catch (_) { /* ignore */ }
    const savedBranch = localStorage.getItem(BRANCH_KEY);
    if (!state.cart.branchId && savedBranch) state.cart.branchId = savedBranch;
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    if (state.cart.branchId) localStorage.setItem(BRANCH_KEY, state.cart.branchId);
    paintCart();
  }

  function cartCount() {
    return Object.values(state.cart.items).reduce((n, q) => n + Number(q || 0), 0);
  }

  function cartLines() {
    const lines = [];
    for (const [id, qty] of Object.entries(state.cart.items)) {
      const item = state.menu.items.find((it) => it.id === id);
      if (!item || !qty) continue;
      const unit = Number(item.websitePrice) || 0;
      lines.push({ id, name: item.name, portion: item.portion, unit, qty: Number(qty), line: unit * Number(qty), priceNote: item.priceNote || "" });
    }
    return lines;
  }

  function setLang(lang) {
    state.lang = I18N[lang] ? lang : "en";
    localStorage.setItem(LANG_KEY, state.lang);
    const rtl = state.lang === "ar" || state.lang === "ur";
    document.documentElement.lang = state.lang === "en" ? "en" : state.lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", rtl);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && t(key)) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });
    paintMenu();
    paintCart();
  }

  function setupNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-nav-drawer]");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", t(open ? "close_menu" : "open_menu"));
      });
    }
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
    const cartBtn = document.querySelector("[data-cart-open]");
    const drawerEl = document.querySelector("[data-cart-drawer]");
    const close = document.querySelector("[data-cart-close]");
    const shade = document.querySelector("[data-cart-shade]");
    function openCart() { if (drawerEl) { drawerEl.classList.add("is-open"); document.body.style.overflow = "hidden"; } }
    function closeCart() { if (drawerEl) { drawerEl.classList.remove("is-open"); document.body.style.overflow = ""; } }
    if (cartBtn) cartBtn.addEventListener("click", openCart);
    if (close) close.addEventListener("click", closeCart);
    if (shade) shade.addEventListener("click", closeCart);
    window.__zamansOpenCart = openCart;
    window.__zamansCloseCart = closeCart;
  }

  function setupReveals() {
    document.documentElement.classList.add("js");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
      return;
    }
    const els = document.querySelectorAll(".reveal");
    if (!els.length || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  function paintCart() {
    const count = cartCount();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(count);
      el.classList.toggle("is-on", count > 0);
    });
    const box = document.querySelector("[data-cart-lines]");
    const totalEl = document.querySelector("[data-cart-total]");
    if (box) {
      const lines = cartLines();
      if (!lines.length) box.innerHTML = `<p class="muted">${escapeHtml(t("cart_empty"))}</p>`;
      else {
        box.innerHTML = lines.map((ln) => `
          <div class="cart-line" data-id="${escapeAttr(ln.id)}">
            <div>
              <strong>${escapeHtml(ln.name)}</strong>
              ${ln.portion ? `<div class="muted">${escapeHtml(ln.portion)}</div>` : ""}
              <div class="qty" role="group" aria-label="${escapeAttr(t("qty"))}">
                <button type="button" data-qty="-1" aria-label="−">−</button>
                <span>${ln.qty}</span>
                <button type="button" data-qty="1" aria-label="+">+</button>
              </div>
            </div>
            <div>${escapeHtml(money(ln.line))}</div>
          </div>`).join("");
        box.querySelectorAll("[data-qty]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.closest(".cart-line").dataset.id;
            addToCart(id, Number(btn.dataset.qty));
          });
        });
      }
    }
    if (totalEl) {
      const sum = cartLines().reduce((n, l) => n + l.line, 0);
      totalEl.textContent = money(sum);
    }
    const branchSelects = document.querySelectorAll("[data-branch-select]");
    branchSelects.forEach((sel) => {
      if (state.cart.branchId && !sel.value) sel.value = state.cart.branchId;
    });
  }

  function addToCart(id, delta) {
    const item = state.menu.items.find((it) => it.id === id);
    if (!item || item.available === false) return;
    const next = (Number(state.cart.items[id]) || 0) + delta;
    if (next <= 0) delete state.cart.items[id];
    else state.cart.items[id] = next;
    saveCart();
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function escapeAttr(s) { return escapeHtml(s).replace(/'/g, "&#39;"); }

  function menuSource() {
    const script = document.getElementById("seed-menu");
    let seed = { categories: [], items: [], disclaimer: "" };
    if (script) {
      try { seed = JSON.parse(script.textContent); } catch (_) { /* ignore */ }
    }
    return seed;
  }

  async function loadMenu() {
    state.menu = menuSource();
    paintMenu();
    try {
      const res = await fetch("/api/menu", { headers: { Accept: "application/json" } });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.items) && data.items.length) {
          state.menu = data;
          paintMenu();
        }
      }
    } catch (_) { /* keep seed */ }
  }

  function itemMatches(item, q, cat) {
    if (item.available === false && document.body.dataset.page === "menu") {
      /* still show, marked unavailable */
    }
    if (cat && item.category !== cat) return false;
    if (!q) return true;
    const hay = [item.name, item.portion, item.description, item.priceNote].join(" ").toLowerCase();
    return hay.includes(q);
  }

  function paintMenu() {
    const root = document.querySelector("[data-menu-root]");
    if (!root) return;
    const q = (document.querySelector("[data-menu-search]")?.value || "").trim().toLowerCase();
    const cat = root.dataset.category || "";
    const withAdd = root.dataset.allowAdd === "true";
    const cats = (state.menu.categories || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const html = [];
    const filtered = (state.menu.items || []).filter((it) => itemMatches(it, q, cat));
    if (!filtered.length) {
      root.innerHTML = `<p class="menu-empty">${escapeHtml(t("search_placeholder") && q ? "No dishes match your search." : t("cart_empty"))}</p>`;
      return;
    }
    const used = cat ? cats.filter((c) => c.id === cat) : cats.filter((c) => filtered.some((it) => it.category === c.id));
    used.forEach((c) => {
      const items = filtered.filter((it) => it.category === c.id);
      if (!items.length) return;
      html.push(`<section class="menu-section" id="cat-${escapeAttr(c.id)}"><h2>${escapeHtml(c.name)}</h2><ul class="menu-list">`);
      items.forEach((it) => {
        const meta = [it.portion, it.unit === "piece" ? "per piece" : "", it.priceNote, it.available === false ? t("unavailable") : ""]
          .filter(Boolean).join(" · ");
        html.push(`<li class="menu-item" data-item-id="${escapeAttr(it.id)}">
          <div class="menu-item__name">${escapeHtml(it.name)}</div>
          <div class="menu-item__price">${escapeHtml(priceLabel(it))}</div>
          ${meta ? `<div class="menu-item__meta">${escapeHtml(meta)}</div>` : `<div class="menu-item__meta"></div>`}
          ${withAdd ? `<button type="button" class="menu-item__add" data-add="${escapeAttr(it.id)}" ${it.available === false ? "disabled" : ""}>${escapeHtml(t("cta_add"))}</button>` : ""}
        </li>`);
      });
      html.push("</ul></section>");
    });
    root.innerHTML = html.join("");
    root.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.add, 1));
    });
  }

  function setupMenuTools() {
    const search = document.querySelector("[data-menu-search]");
    if (search) search.addEventListener("input", paintMenu);
    const root = document.querySelector("[data-menu-root]");
    document.querySelectorAll("[data-chip]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("[data-chip]").forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
        if (root) root.dataset.category = chip.dataset.chip;
        paintMenu();
      });
    });
  }

  function digitsMobile(s) {
    const d = String(s || "").replace(/\D/g, "");
    if (d.length === 12 && d.startsWith("91")) return d.slice(2);
    if (d.length === 11 && d.startsWith("0")) return d.slice(1);
    return d;
  }

  function validMobile(s) {
    return /^[6-9]\d{9}$/.test(digitsMobile(s));
  }

  function branchById(id) {
    const seed = window.__ZAMANS_BRANCHES || [];
    return seed.find((b) => b.id === id);
  }

  function waLink(number, text) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  }

  function orderMessage(payload, lines, total) {
    const branch = branchById(payload.branchId);
    const rows = lines.map((l) => `• ${l.qty} × ${l.name}${l.portion ? " (" + l.portion + ")" : ""} — ${money(l.line)}`).join("\n");
    return [
      "Zaman’s Arabian Food — New order",
      "Branch: " + (branch ? branch.name : payload.branchId),
      "Name: " + payload.name,
      "Mobile: " + payload.mobile,
      "Type: " + payload.fulfillment + (payload.address ? "\nAddress: " + payload.address : ""),
      payload.notes ? "Notes: " + payload.notes : "",
      "",
      "Items:",
      rows,
      "",
      "Reference total: " + money(total),
      "",
      "Prices are reference only and may vary. Please confirm with the branch.",
    ].filter((x) => x !== "").join("\n");
  }

  function setupOrder() {
    const form = document.querySelector("[data-order-form]");
    if (!form) return;
    const branchSel = form.querySelector("[data-branch-select]");
    if (branchSel) {
      if (state.cart.branchId) branchSel.value = state.cart.branchId;
      branchSel.addEventListener("change", () => {
        state.cart.branchId = branchSel.value;
        saveCart();
      });
    }
    const fulfillment = form.querySelector("[name=fulfillment]");
    const addrField = form.querySelector("[data-address-field]");
    function syncAddr() {
      if (addrField) addrField.hidden = fulfillment && fulfillment.value !== "delivery";
    }
    if (fulfillment) fulfillment.addEventListener("change", syncAddr);
    syncAddr();
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      const setStatus = (msg, ok) => {
        if (!status) return;
        status.textContent = msg;
        status.className = "form-status " + (ok ? "is-ok" : "is-error");
      };
      if (form.elements.company && form.elements.company.value) return;
      const payload = {
        branchId: branchSel ? branchSel.value : state.cart.branchId,
        name: (form.elements.name.value || "").trim(),
        mobile: digitsMobile(form.elements.mobile.value),
        notes: (form.elements.notes.value || "").trim(),
        fulfillment: form.elements.fulfillment.value,
        address: (form.elements.address?.value || "").trim(),
        items: cartLines().map((l) => ({ id: l.id, qty: l.qty })),
      };
      if (!payload.branchId) return setStatus(t("order_need_branch"), false);
      if (!payload.items.length) return setStatus(t("order_need_items"), false);
      if (!payload.name || !validMobile(payload.mobile)) return setStatus(t("order_need_contact"), false);
      const branch = branchById(payload.branchId);
      if (!branch) return setStatus(t("order_need_branch"), false);
      const lines = cartLines();
      const total = lines.reduce((n, l) => n + l.line, 0);
      const message = orderMessage(payload, lines, total);
      const url = waLink(branch.whatsapp, message);
      setStatus(t("order_sending"), true);
      let recorded = false;
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        recorded = res.ok;
      } catch (_) { recorded = false; }
      setStatus(recorded ? t("order_ready") : t("order_wa_only"), true);
      window.location.href = url;
    });
  }

  function setupParty() {
    const form = document.querySelector("[data-party-form]");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      const setStatus = (msg, ok) => {
        if (!status) return;
        status.textContent = msg;
        status.className = "form-status " + (ok ? "is-ok" : "is-error");
      };
      if (form.elements.company && form.elements.company.value) return;
      const payload = {
        branchId: form.elements.branchId.value,
        name: (form.elements.name.value || "").trim(),
        mobile: digitsMobile(form.elements.mobile.value),
        eventDate: form.elements.eventDate.value,
        location: (form.elements.location.value || "").trim(),
        guests: (form.elements.guests.value || "").trim(),
        dishes: (form.elements.dishes.value || "").trim(),
        budget: (form.elements.budget.value || "").trim(),
      };
      if (!payload.branchId || !payload.name || !validMobile(payload.mobile) || !payload.eventDate || !payload.location || !payload.guests) {
        return setStatus(t("party_need"), false);
      }
      const branch = branchById(payload.branchId);
      const message = [
        "Zaman’s Arabian Food — Party order enquiry",
        "Branch: " + (branch ? branch.name : payload.branchId),
        "Name: " + payload.name,
        "Mobile: " + payload.mobile,
        "Event date: " + payload.eventDate,
        "Location: " + payload.location,
        "Guests: " + payload.guests,
        payload.dishes ? "Preferred dishes: " + payload.dishes : "",
        payload.budget ? "Budget: " + payload.budget : "",
        "",
        "Please confirm availability, packing and any payment terms with the branch.",
      ].filter(Boolean).join("\n");
      const url = waLink(branch.whatsapp, message);
      setStatus(t("party_sending"), true);
      try {
        await fetch("/api/party", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (_) { /* still open WhatsApp */ }
      setStatus(t("party_ready"), true);
      window.location.href = url;
    });
  }

  function setupFeedback() {
    const form = document.querySelector("[data-feedback-form]");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      const setStatus = (msg, ok) => {
        if (!status) return;
        status.textContent = msg;
        status.className = "form-status " + (ok ? "is-ok" : "is-error");
      };
      if (form.elements.company && form.elements.company.value) return;
      const payload = {
        name: (form.elements.name.value || "").trim(),
        mobile: (form.elements.mobile.value || "").trim(),
        branchId: form.elements.branchId?.value || "",
        message: (form.elements.message.value || "").trim(),
      };
      if ((!payload.name && !payload.mobile) || !payload.message) return setStatus(t("feedback_need"), false);
      try {
        const res = await fetch("/api/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("fail");
        form.reset();
        setStatus(t("feedback_thanks"), true);
      } catch (_) {
        setStatus("Could not send feedback just now. Please call the branch instead.", false);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadCart();
    setupNav();
    setupReveals();
    setupMenuTools();
    setupOrder();
    setupParty();
    setupFeedback();
    const saved = localStorage.getItem(LANG_KEY) || "en";
    setLang(saved);
    paintCart();
    loadMenu();
  });

  window.__zamans = { addToCart, t, money, state };
})();
