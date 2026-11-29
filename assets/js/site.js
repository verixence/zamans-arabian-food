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
      language: "Language",
      view_cart: "View cart",
      added: "Added",
      either_branch: "Either branch",
      message: "Message",
      dishes_shown: "dishes shown",
      no_match: "No dishes match your search.",
      per_piece: "per piece",
      feedback_fail: "Could not send feedback just now. Please call the branch instead.",
      close: "Close",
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
      language: "اللغة",
      view_cart: "عرض السلة",
      added: "تمت الإضافة",
      either_branch: "أي فرع",
      message: "الرسالة",
      dishes_shown: "طبقًا معروضًا",
      no_match: "لا توجد أطباق مطابقة لبحثك.",
      per_piece: "للقطعة",
      feedback_fail: "تعذر إرسال الملاحظات الآن. يرجى الاتصال بالفرع.",
      close: "إغلاق",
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
      language: "زبان",
      view_cart: "کارٹ دیکھیں",
      added: "شامل ہو گیا",
      either_branch: "کوئی بھی برانچ",
      message: "پیغام",
      dishes_shown: "پکوان دکھائے گئے",
      no_match: "آپ کی تلاش سے کوئی پکوان نہیں ملا۔",
      per_piece: "فی عدد",
      feedback_fail: "ابھی فیڈبیک نہیں بھیجا جا سکا۔ براہ کرم برانچ کو کال کریں۔",
      close: "بند کریں",
    },
  };

  const CART_KEY = "zamans-cart-v1";
  const LANG_KEY = "zamans-lang";
  const BRANCH_KEY = "zamans-branch";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const state = {
    lang: "en",
    menu: { categories: [], items: [], disclaimer: "" },
    cart: { items: {}, branchId: "" },
  };

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (_) { /* private mode */ }
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  /* Content dictionary (exact English text -> Arabic/Urdu), loaded only in AR/UR mode. */
  const dicts = {};
  function tx(s) {
    if (state.lang === "en" || !s) return s;
    const d = dicts[state.lang];
    return (d && d[s]) || s;
  }
  function loadDict(lang) {
    if (dicts[lang]) return Promise.resolve(dicts[lang]);
    const pre = window.__zI18n && document.documentElement.lang === lang ? window.__zI18n : null;
    const v = (document.querySelector('script[src*="site.js"]')?.src.split("v=")[1]) || "";
    return (pre || fetch("/assets/i18n/" + lang + ".json?v=" + v).then((r) => r.json()))
      .then((d) => { dicts[lang] = d || {}; return dicts[lang]; })
      .catch(() => { dicts[lang] = {}; return dicts[lang]; });
  }
  const origText = new WeakMap();
  const SKIP = "script,style,[data-keep-en],.menu-item__name,.cart-line strong,.lang-switch,[data-i18n]";
  const ATTRS = ["aria-label", "alt", "placeholder"];
  function translateTree(rootEl) {
    const root = rootEl || document.body;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach((node) => {
      const el = node.parentElement;
      if (!el || el.closest(SKIP)) return;
      let orig = origText.get(node);
      if (orig === undefined) {
        if (!/[A-Za-z]/.test(node.nodeValue)) return;
        orig = node.nodeValue;
        origText.set(node, orig);
      }
      const key = orig.replace(/\s+/g, " ").trim();
      const out = state.lang === "en" ? orig : orig.replace(key, tx(key));
      if (node.nodeValue !== out) node.nodeValue = out;
    });
    root.querySelectorAll("[aria-label],[alt],[placeholder]").forEach((el) => {
      if (el.parentElement && el.parentElement.closest("[data-keep-en],.lang-switch")) return;
      ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        if ((a === "aria-label" && el.hasAttribute("data-i18n-aria")) || (a === "placeholder" && el.hasAttribute("data-i18n-placeholder"))) return;
        const store = "data-en-" + a;
        if (!el.hasAttribute(store)) el.setAttribute(store, el.getAttribute(a));
        const orig = el.getAttribute(store);
        let out = orig;
        if (state.lang !== "en") {
          const m = orig.match(/^Enlarge: (.*)$/);
          out = m ? tx("Enlarge") + ": " + tx(m[1]) : tx(orig);
        }
        if (el.getAttribute(a) !== out) el.setAttribute(a, out);
      });
    });
    if (!rootEl) {
      if (!document.documentElement.hasAttribute("data-en-title")) document.documentElement.setAttribute("data-en-title", document.title);
      document.title = tx(document.documentElement.getAttribute("data-en-title"));
    }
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
      const raw = read(CART_KEY);
      if (raw) state.cart = Object.assign({ items: {}, branchId: "" }, JSON.parse(raw));
    } catch (_) { /* ignore */ }
    if (!state.cart.items || typeof state.cart.items !== "object") state.cart.items = {};
    const savedBranch = read(BRANCH_KEY);
    if (!state.cart.branchId && savedBranch) state.cart.branchId = savedBranch;
  }

  function saveCart() {
    store(CART_KEY, JSON.stringify(state.cart));
    if (state.cart.branchId) store(BRANCH_KEY, state.cart.branchId);
    paintCart();
  }

  function cartCount() {
    return cartLines().reduce((n, l) => n + l.qty, 0);
  }

  function cartLines() {
    const lines = [];
    for (const [id, qty] of Object.entries(state.cart.items)) {
      const item = (state.menu.items || []).find((it) => it.id === id);
      if (!item || !qty) continue;
      const unit = Number(item.websitePrice) || 0;
      lines.push({ id, name: item.name, portion: item.portion, unit, qty: Number(qty), line: unit * Number(qty), priceNote: item.priceNote || "" });
    }
    return lines;
  }

  function setLang(lang, initial) {
    state.lang = I18N[lang] ? lang : "en";
    store(LANG_KEY, state.lang);
    const rtl = state.lang === "ar" || state.lang === "ur";
    if (document.documentElement.lang !== state.lang) document.documentElement.lang = state.lang;
    if (document.documentElement.dir !== (rtl ? "rtl" : "ltr")) document.documentElement.dir = rtl ? "rtl" : "ltr";
    if (document.body.classList.contains("rtl") !== rtl) document.body.classList.toggle("rtl", rtl);
    /* The HTML is already English: on first load in English there is nothing to rewrite. */
    if (initial && state.lang === "en") return;
    if (state.lang === "en") translateTree();
    else {
      const want = state.lang;
      loadDict(want).then(() => {
        if (state.lang !== want) return;
        translateTree();
        paintMenu(true);
        paintCart();
        document.documentElement.classList.remove("i18n-pending");
      });
    }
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
    paintMenu(true);
    paintCart();
  }

  /* ---------- Header, nav, cart drawer ---------- */
  function setupNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-nav-drawer]");
    const navPanel = drawer && drawer.querySelector(".nav-drawer__panel");
    function setNav(open) {
      if (!toggle || !drawer) return;
      if (open === drawer.classList.contains("is-open")) return;
      drawer.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("nav-open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", t(open ? "close_menu" : "open_menu"));
      if (open) setTimeout(() => { const a = drawer.querySelector(".nav-drawer__inner a"); if (a) a.focus({ preventScroll: true }); }, 80);
      else toggle.focus({ preventScroll: true });
    }
    if (toggle && drawer) {
      toggle.addEventListener("click", () => setNav(!drawer.classList.contains("is-open")));
      drawer.querySelectorAll(".nav-drawer__inner a").forEach((a) => a.addEventListener("click", () => setNav(false)));
      drawer.querySelector("[data-nav-shade]")?.addEventListener("click", () => setNav(false));
      drawer.querySelector("[data-nav-close]")?.addEventListener("click", () => setNav(false));
      window.matchMedia("(min-width: 1040px)").addEventListener?.("change", (e) => { if (e.matches) setNav(false); });
    }
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
    const cartBtn = document.querySelector("[data-cart-open]");
    const fab = document.querySelector("[data-cart-fab]");
    const drawerEl = document.querySelector("[data-cart-drawer]");
    const panel = drawerEl && drawerEl.querySelector(".cart-drawer__panel");
    const close = document.querySelector("[data-cart-close]");
    const shade = document.querySelector("[data-cart-shade]");
    let lastFocus = null;
    function openCart() {
      if (!drawerEl) return;
      lastFocus = document.activeElement;
      drawerEl.classList.add("is-open");
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => close && close.focus(), 60);
    }
    function closeCart() {
      if (!drawerEl || !drawerEl.classList.contains("is-open")) return;
      drawerEl.classList.remove("is-open");
      document.documentElement.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    if (cartBtn) cartBtn.addEventListener("click", openCart);
    if (fab) fab.addEventListener("click", openCart);
    if (close) close.addEventListener("click", closeCart);
    if (shade) shade.addEventListener("click", closeCart);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeCart(); setNav(false); }
      const trap = drawerEl && drawerEl.classList.contains("is-open") ? panel : (drawer && drawer.classList.contains("is-open") ? navPanel : null);
      if (e.key === "Tab" && trap) {
        const f = trap.querySelectorAll("button, a[href], input, select, textarea");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    const checkout = document.querySelector("[data-cart-checkout]");
    if (checkout) {
      checkout.addEventListener("click", (e) => {
        const form = document.querySelector("[data-order-form]");
        if (!form) return;
        e.preventDefault();
        closeCart();
        form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        const first = form.querySelector("select, input");
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 500);
      });
    }
    window.__zamansOpenCart = openCart;
    window.__zamansCloseCart = closeCart;
  }

  function setupScrollEffects() {
    const header = document.querySelector("[data-header]");
    const media = document.querySelector("[data-parallax] img");
    const hero = document.querySelector("[data-hero]");
    const orn = document.querySelector("[data-orn]");
    let ticking = false;
    let heroVisible = true;
    function frame() {
      ticking = false;
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) {
        header.classList.toggle("is-scrolled", y > 12);
        header.style.setProperty("--progress", max > 0 ? Math.min(1, y / max).toFixed(4) : "0");
      }
      if (!reduceMotion && heroVisible) {
        if (media) media.style.setProperty("--py", (y * 0.3).toFixed(1) + "px");
        if (orn) orn.style.setProperty("--tilt-x", (Math.min(y, 800) * 0.03).toFixed(2) + "deg");
      }
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    /* No layout reads at start-up: the first scroll event (also fired on restored scroll) paints these. */
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0].isIntersecting;
        hero.classList.toggle("is-paused", !heroVisible);
      }).observe(hero);
    }
    if (media && !reduceMotion) {
      /* After the entrance zoom, let the parallax transform take over. */
      media.addEventListener("animationend", () => { media.style.animation = "none"; }, { once: true });
    }
    if (hero && orn && finePointer && !reduceMotion) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        orn.style.setProperty("--tilt-y", (px * 24).toFixed(2) + "deg");
        orn.style.setProperty("--tilt-x", (py * -16).toFixed(2) + "deg");
      });
      hero.addEventListener("pointerleave", () => {
        orn.style.setProperty("--tilt-y", "0deg");
        orn.style.setProperty("--tilt-x", "0deg");
      });
    }
  }

  function setupReveals() {
    const els = document.querySelectorAll(".reveal");
    if (reduceMotion || !els.length || !("IntersectionObserver" in window)) {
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
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
  }

  function setupCounters() {
    const nums = document.querySelectorAll("[data-count]");
    if (!nums.length || reduceMotion || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target;
        const target = Number(el.dataset.count) || 0;
        const start = performance.now();
        const dur = 1400;
        function step(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
        }
        el.textContent = "0";
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
  }

  /* 3D tilt on pointer devices (cards, photos, menu items) */
  function setupTilt() {
    if (!finePointer || reduceMotion) return;
    let active = null;
    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest && e.target.closest("[data-tilt], .menu-item");
      if (active && active !== el) reset(active);
      if (!el) { active = null; return; }
      active = el;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const strength = el.classList.contains("menu-item") ? 7 : 9;
      el.classList.add("tilt", "is-tilting");
      el.style.setProperty("--ry", ((px - 0.5) * strength).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((0.5 - py) * strength).toFixed(2) + "deg");
      el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    }, { passive: true });
    document.addEventListener("pointerleave", () => active && reset(active));
    function reset(el) {
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    }
  }

  function setupFlip() {
    document.querySelectorAll("[data-flip]").forEach((card) => {
      const btn = card.querySelector("button");
      if (!btn) return;
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        const on = !card.classList.contains("is-flipped");
        card.classList.toggle("is-flipped", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  }

  function setupRipple() {
    if (reduceMotion) return;
    document.addEventListener("pointerdown", (e) => {
      const btn = e.target.closest && e.target.closest(".btn, .menu-item__add");
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const s = document.createElement("span");
      s.className = "ripple";
      s.style.width = s.style.height = size + "px";
      s.style.left = (e.clientX - r.left - size / 2) + "px";
      s.style.top = (e.clientY - r.top - size / 2) + "px";
      if (getComputedStyle(btn).position === "static") btn.style.position = "relative";
      btn.style.overflow = "hidden";
      btn.appendChild(s);
      setTimeout(() => s.remove(), 650);
    }, { passive: true });
  }

  function setupLightbox() {
    const dlg = document.querySelector("[data-lightbox-dialog]");
    if (!dlg || typeof dlg.showModal !== "function") return;
    const img = dlg.querySelector("[data-lightbox-img]");
    document.querySelectorAll("[data-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        img.src = btn.dataset.lightbox;
        img.alt = btn.dataset.alt || "";
        dlg.showModal();
      });
    });
    dlg.querySelector("[data-lightbox-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* Fallback 3D page transition where cross-document View Transitions are unsupported */
  function setupPageTransitions() {
    const root = document.documentElement;
    if (!root.classList.contains("js-fallback-vt") || reduceMotion) return;
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname.startsWith("/admin") || url.pathname.startsWith("/api")) return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      root.classList.add("is-leaving");
      setTimeout(() => { location.href = url.href; }, 260);
    });
    window.addEventListener("pageshow", (e) => { if (e.persisted) root.classList.remove("is-leaving"); });
  }

  /* ---------- Cart ---------- */
  function paintCart() {
    const lines = cartLines();
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const sum = lines.reduce((n, l) => n + l.line, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(count);
      el.classList.toggle("is-on", count > 0);
    });
    const cartBtn = document.querySelector("[data-cart-open]");
    if (cartBtn) cartBtn.setAttribute("aria-label", t("open_cart") + (count ? ` (${count})` : ""));
    const box = document.querySelector("[data-cart-lines]");
    if (box) {
      if (!lines.length) {
        box.innerHTML = `<div class="cart-empty"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M6 7h15l-1.5 9h-12L5 4H2"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg><p>${escapeHtml(t("cart_empty"))}</p></div>`;
      } else {
        box.innerHTML = lines.map((ln) => `
          <div class="cart-line" data-id="${escapeAttr(ln.id)}">
            <div>
              <strong>${escapeHtml(ln.name)}</strong>
              ${ln.portion ? `<div class="muted" style="font-size:0.85rem">${escapeHtml(tx(ln.portion))}</div>` : ""}
              <div class="qty" role="group" aria-label="${escapeAttr(t("qty") + ": " + ln.name)}">
                <button type="button" data-qty="-1" aria-label="${escapeAttr(t("remove") + " 1")}">−</button>
                <span>${ln.qty}</span>
                <button type="button" data-qty="1" aria-label="${escapeAttr(t("cta_add") + " 1")}">+</button>
              </div>
            </div>
            <div style="font-weight:700">${escapeHtml(money(ln.line))}</div>
          </div>`).join("");
        box.querySelectorAll("[data-qty]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.closest(".cart-line").dataset.id;
            addToCart(id, Number(btn.dataset.qty));
            const again = box.querySelector(`.cart-line[data-id="${CSS.escape(id)}"] [data-qty="${btn.dataset.qty}"]`);
            if (again) again.focus();
          });
        });
      }
    }
    document.querySelectorAll("[data-cart-total]").forEach((el) => { el.textContent = money(sum); });
    document.querySelectorAll("[data-summary-count]").forEach((el) => { el.textContent = String(count); });
    const fab = document.querySelector("[data-cart-fab]");
    if (fab) {
      const on = count > 0;
      fab.classList.toggle("is-on", on);
      document.body.classList.toggle("has-fab", on);
      fab.toggleAttribute("inert", !on);
      fab.setAttribute("aria-hidden", on ? "false" : "true");
      fab.setAttribute("aria-label", `${t("view_cart")}: ${count}, ${money(sum)}`);
      const c = fab.querySelector("[data-fab-count]");
      const tot = fab.querySelector("[data-fab-total]");
      if (c) c.textContent = String(count);
      if (tot) tot.textContent = money(sum);
    }
    document.querySelectorAll("[data-branch-select]").forEach((sel) => {
      if (state.cart.branchId && !sel.value) sel.value = state.cart.branchId;
    });
    syncMenuBadges();
  }

  function syncMenuBadges() {
    document.querySelectorAll("[data-menu-root][data-allow-add='true'] .menu-item").forEach((li) => {
      const qty = Number(state.cart.items[li.dataset.itemId]) || 0;
      let badge = li.querySelector(".menu-item__incart");
      if (qty > 0) {
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "menu-item__incart";
          badge.setAttribute("aria-hidden", "true");
          li.appendChild(badge);
        }
        badge.textContent = "× " + qty;
      } else if (badge) badge.remove();
    });
  }

  function addToCart(id, delta, sourceEl) {
    const item = (state.menu.items || []).find((it) => it.id === id);
    if (!item || item.available === false) return;
    const next = (Number(state.cart.items[id]) || 0) + delta;
    if (next <= 0) delete state.cart.items[id];
    else state.cart.items[id] = next;
    saveCart();
    if (delta > 0) celebrate(sourceEl);
  }

  function celebrate(sourceEl) {
    const cartBtn = document.querySelector("[data-cart-open]");
    if (cartBtn) {
      cartBtn.classList.remove("is-bump");
      void cartBtn.offsetWidth;
      cartBtn.classList.add("is-bump");
    }
    if (!sourceEl) return;
    const li = sourceEl.closest(".menu-item");
    if (li && !reduceMotion) {
      li.classList.remove("is-pop");
      void li.offsetWidth;
      li.classList.add("is-pop");
    }
    const label = sourceEl.querySelector("[data-add-label]");
    if (label) {
      sourceEl.classList.add("is-added");
      label.textContent = "✓ " + t("added");
      clearTimeout(sourceEl.__t);
      sourceEl.__t = setTimeout(() => { sourceEl.classList.remove("is-added"); label.textContent = t("cta_add"); }, 1200);
    }
    if (reduceMotion || !cartBtn || !cartBtn.getBoundingClientRect || !document.body.animate) return;
    const from = sourceEl.getBoundingClientRect();
    let to = cartBtn.getBoundingClientRect();
    const fab = document.querySelector("[data-cart-fab].is-on");
    if (to.width === 0 && fab) to = fab.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "fly-dot";
    document.body.appendChild(dot);
    const x0 = from.left + from.width / 2, y0 = from.top + from.height / 2;
    const x1 = to.left + to.width / 2, y1 = to.top + to.height / 2;
    const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 120;
    dot.animate([
      { transform: `translate(${x0}px, ${y0}px) scale(1)` },
      { transform: `translate(${mx}px, ${my}px) scale(1.3)`, offset: 0.5 },
      { transform: `translate(${x1}px, ${y1}px) scale(0.4)`, opacity: 0.4 },
    ], { duration: 700, easing: "cubic-bezier(0.5, 0, 0.3, 1)" }).onfinish = () => dot.remove();
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function escapeAttr(s) { return escapeHtml(s).replace(/'/g, "&#39;"); }

  /* ---------- Menu ---------- */
  function menuSource() {
    const script = document.getElementById("seed-menu");
    let seed = { categories: [], items: [], disclaimer: "" };
    if (script) {
      try { seed = JSON.parse(script.textContent); } catch (_) { /* ignore */ }
    }
    return seed;
  }

  function menuKey(m) {
    return JSON.stringify([m.categories || [], m.items || []]);
  }

  function bindMenuButtons(root) {
    root.querySelectorAll("[data-add]").forEach((btn) => {
      if (btn.__bound) return;
      btn.__bound = true;
      btn.addEventListener("click", () => addToCart(btn.dataset.add, 1, btn));
    });
  }

  async function loadMenu() {
    state.menu = menuSource();
    const root = document.querySelector("[data-menu-root]");
    const ssr = root && root.hasAttribute("data-ssr") && state.lang === "en";
    if (ssr) { bindMenuButtons(root); syncMenuBadges(); }
    else paintMenu();
    paintCart();
    if (!document.getElementById("seed-menu") && !Object.keys(state.cart.items || {}).length) return;
    try {
      const res = await fetch("/api/menu", { headers: { Accept: "application/json" } });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.items) && data.items.length && menuKey(data) !== menuKey(state.menu)) {
          state.menu = data;
          paintMenu(true);
          paintCart();
        }
      }
    } catch (_) { /* keep seed */ }
  }

  function itemMatches(item, q, cat) {
    if (cat && item.category !== cat) return false;
    if (!q) return true;
    const hay = [item.name, item.portion, item.description, item.priceNote].join(" ").toLowerCase();
    return hay.includes(q);
  }

  function paintMenu(quiet) {
    const root = document.querySelector("[data-menu-root]");
    if (!root || !(state.menu.items || []).length) return;
    root.removeAttribute("data-ssr");
    root.classList.toggle("is-quiet", !!quiet || reduceMotion);
    const q = (document.querySelector("[data-menu-search]")?.value || "").trim().toLowerCase();
    const cat = root.dataset.category || "";
    const withAdd = root.dataset.allowAdd === "true";
    const cats = (state.menu.categories || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const html = [];
    const filtered = (state.menu.items || []).filter((it) => itemMatches(it, q, cat));
    const countEl = document.querySelector("[data-menu-count]");
    if (countEl) countEl.textContent = (state.menu.items || []).length ? `${filtered.length} ${t("dishes_shown")}` : "";
    if (!filtered.length) {
      root.innerHTML = (state.menu.items || []).length ? `<p class="menu-empty">${escapeHtml(t("no_match"))}</p>` : "";
      return;
    }
    const used = cat ? cats.filter((c) => c.id === cat) : cats.filter((c) => filtered.some((it) => it.category === c.id));
    let i = 0;
    used.forEach((c) => {
      const items = filtered.filter((it) => it.category === c.id);
      if (!items.length) return;
      html.push(`<section class="menu-section" id="cat-${escapeAttr(c.id)}"><h2>${escapeHtml(tx(c.name))} <small>${items.length}</small></h2><ul class="menu-list">`);
      items.forEach((it) => {
        const meta = [tx(it.portion), it.unit === "piece" ? t("per_piece") : "", tx(it.priceNote), it.available === false ? t("unavailable") : ""]
          .filter(Boolean).join(" · ");
        html.push(`<li class="menu-item${it.available === false ? " is-unavailable" : ""}" data-item-id="${escapeAttr(it.id)}" style="--i:${i++}">
          <div class="menu-item__name">${escapeHtml(it.name)}</div>
          <div class="menu-item__price">${escapeHtml(priceLabel(it))}</div>
          <div class="menu-item__meta">${escapeHtml(meta)}</div>
          ${withAdd ? `<button type="button" class="menu-item__add" data-add="${escapeAttr(it.id)}" aria-label="${escapeAttr(t("cta_add") + ": " + it.name)}" ${it.available === false ? "disabled" : ""}><span aria-hidden="true">+</span> <span data-add-label>${escapeHtml(t("cta_add"))}</span></button>` : ""}
        </li>`);
      });
      html.push("</ul></section>");
    });
    root.innerHTML = html.join("");
    bindMenuButtons(root);
    syncMenuBadges();
  }

  function setupMenuTools() {
    const searches = document.querySelectorAll("[data-menu-search]");
    let queued = false;
    searches.forEach((s) => s.addEventListener("input", () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; paintMenu(true); });
    }));
    const root = document.querySelector("[data-menu-root]");
    document.querySelectorAll("[data-chip]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("[data-chip]").forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
        if (root) root.dataset.category = chip.dataset.chip;
        paintMenu(false);
        chip.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest", inline: "center" });
      });
    });
  }

  /* ---------- Forms ---------- */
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

  function statusSetter(form) {
    const status = form.querySelector("[data-form-status]");
    return (msg, ok) => {
      if (!status) return;
      status.textContent = msg;
      status.className = "form-status " + (ok ? "is-ok" : "is-error");
    };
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
      const setStatus = statusSetter(form);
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
    const date = form.querySelector("[name=eventDate]");
    if (date) {
      const d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      date.min = d.toISOString().slice(0, 10);
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const setStatus = statusSetter(form);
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
      if (!branch) return setStatus(t("party_need"), false);
      const message = [
        "Zaman’s Arabian Food — Party order enquiry",
        "Branch: " + branch.name,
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
      const setStatus = statusSetter(form);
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
        setStatus(t("feedback_fail"), false);
      }
    });
  }

  function init() {
    loadCart();
    setupNav();
    setupScrollEffects();
    setupReveals();
    setupCounters();
    setupTilt();
    setupFlip();
    setupRipple();
    setupLightbox();
    setupPageTransitions();
    setupMenuTools();
    setupOrder();
    setupParty();
    setupFeedback();
    const saved = read(LANG_KEY) || "en";
    setLang(saved, true);
    loadMenu();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__zamans = { addToCart, t, money, state, setLang };
})();
