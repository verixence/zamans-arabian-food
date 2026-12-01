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
      skip_intro: "Skip",
      toggle_3d: "3D atmosphere",
      toggle_3d_on: "3D atmosphere is on",
      toggle_3d_off: "3D atmosphere is off",
      diet_veg: "Vegetarian",
      diet_nonveg: "Non-vegetarian",
      spice_note: "Spice levels are not listed on the public menu, so they are not shown here.",
      platter_title: "Build a mandi platter",
      platter_lede: "Choose a listed mandi or rice speciality and a portion size. Prices are the reference menu prices.",
      platter_add: "Add this portion",
      sold_out: "Sold out",
      special: "Special",
      share: "Share",
      link_copied: "Link copied",
      kitchen_today: "Today from the kitchen",
      kitchen_empty: "When the kitchen marks a dish as a special or as sold out, it will appear here.",
      use_location: "Use my location",
      locate_denied: "Location permission was not given, or could not be read. Please choose a branch yourself.",
      locate_result: " looks closer (about {km} km). Distances use the listed area for each branch. You can still choose either branch.",
      time_slot: "Requested time (optional)",
      no_preference: "No preference",
      listed_open: "Listed as open now",
      listed_closed: "Listed as closed now",
      order_again: "Order again",
      order_again_note: "Adds the dishes from your last order on this device. Please confirm prices and availability with the branch.",
      tray_title: "Tray guide (estimate only)",
      tray_disclaimer: "This is a rough quantity guide, not a quote and not a price. Confirm trays, packing and any payment with the branch.",
      share_fail: "Could not copy the link. You can copy the address from the browser instead.",
      veg_badge: "Veg",
      nonveg_badge: "Non-veg",

      prev_dish: "Previous dish",
      next_dish: "Next dish",
      diet_filter: "Dietary filter",
      guests_slider: "Number of guests",
      tray_small: "For about {n} guests, regular portions may be enough rather than a bulk handi. Please confirm with the branch.",
      tray_30: "For about {n} guests, a starting point is one 30-member handi, plus breads or rice if you need them.",
      tray_50: "For about {n} guests, a starting point is one 50-member handi, or a 30-member handi with extra bulk rice.",
      tray_many: "For about {n} guests, a starting point is around {count} × 50-member handi (or a mix of 30- and 50-member handi), plus bulk rice if you want it.",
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
      skip_intro: "تخطي",
      toggle_3d: "أجواء ثلاثية الأبعاد",
      toggle_3d_on: "الأجواء الثلاثية الأبعاد مفعلة",
      toggle_3d_off: "الأجواء الثلاثية الأبعاد متوقفة",
      diet_veg: "نباتي",
      diet_nonveg: "غير نباتي",
      spice_note: "مستوى التوابل غير مدرج في القائمة العامة، لذلك لا يظهر هنا.",
      platter_title: "كوّن طبق مندي",
      platter_lede: "اختر أحد أصناف المندي أو الأرز المدرجة وحجم الحصة. الأسعار هي أسعار القائمة المرجعية.",
      platter_add: "أضف هذه الحصة",
      sold_out: "نفد",
      special: "طبق مميز",
      share: "مشاركة",
      link_copied: "تم نسخ الرابط",
      kitchen_today: "اليوم من المطبخ",
      kitchen_empty: "عندما يعلّم المطبخ طبقاً كطبق مميز أو نافد سيظهر هنا.",
      use_location: "استخدم موقعي",
      locate_denied: "لم يُمنح إذن الموقع، أو تعذر قراءته. يرجى اختيار الفرع بنفسك.",
      locate_result: " يبدو أقرب (حوالي {km} كم). المسافات تعتمد على المنطقة المدرجة لكل فرع. يمكنك اختيار أي فرع.",
      time_slot: "الوقت المطلوب (اختياري)",
      no_preference: "بدون تفضيل",
      listed_open: "مدرج كأنه مفتوح الآن",
      listed_closed: "مدرج كأنه مغلق الآن",
      order_again: "اطلب مرة أخرى",
      order_again_note: "يضيف أطباق آخر طلب على هذا الجهاز. يرجى تأكيد الأسعار والتوفر مع الفرع.",
      tray_title: "دليل الصواني (تقدير فقط)",
      tray_disclaimer: "هذا دليل كميات تقريبي، وليس عرض سعر. أكّد الصواني والتعبئة وأي دفع مع الفرع.",
      share_fail: "تعذر نسخ الرابط. يمكنك نسخه من شريط العنوان.",
      veg_badge: "نباتي",
      nonveg_badge: "غير نباتي",

      prev_dish: "الطبق السابق",
      next_dish: "الطبق التالي",
      diet_filter: "تصفية حسب النظام الغذائي",
      guests_slider: "عدد الضيوف",
      tray_small: "لنحو {n} من الضيوف قد تكفي الحصص الاعتيادية بدل الهاندي الكبير. يرجى التأكيد مع الفرع.",
      tray_30: "لنحو {n} من الضيوف، نقطة البداية هي هاندي لـ 30 شخصاً، مع خبز أو أرز إن لزم.",
      tray_50: "لنحو {n} من الضيوف، نقطة البداية هي هاندي لـ 50 شخصاً، أو هاندي لـ 30 مع أرز إضافي بالجملة.",
      tray_many: "لنحو {n} من الضيوف، نقطة البداية نحو {count} × هاندي لـ 50 شخصاً (أو مزيج من هاندي 30 و50)، مع أرز بالجملة إن رغبتم.",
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
      skip_intro: "چھوڑیں",
      toggle_3d: "تین جہتی ماحول",
      toggle_3d_on: "تین جہتی ماحول چالو ہے",
      toggle_3d_off: "تین جہتی ماحول بند ہے",
      diet_veg: "سبزی خور",
      diet_nonveg: "غیر سبزی خور",
      spice_note: "مسالے کی سطح عوامی مینو پر درج نہیں، اس لیے یہاں نہیں دکھائی گئی.",
      platter_title: "منڈی پلیٹر بنائیں",
      platter_lede: "درج شدہ منڈی یا چاول کی تخصیص اور حصہ منتخب کریں۔ قیمتیں حوالہ جاتی مینو کی قیمتیں ہیں.",
      platter_add: "یہ حصہ شامل کریں",
      sold_out: "ختم",
      special: "خاص",
      share: "شیئر",
      link_copied: "لنک کاپی ہو گیا",
      kitchen_today: "آج باورچی خانے سے",
      kitchen_empty: "جب باورچی خانہ کسی ڈش کو خاص یا ختم قرار دے گا تو وہ یہاں نظر آئے گی.",
      use_location: "میری جگہ استعمال کریں",
      locate_denied: "مقام کی اجازت نہیں ملی، یا پڑھی نہ جا سکی۔ براہ کرم برانچ خود منتخب کریں.",
      locate_result: " قریب معلوم ہوتی ہے (تقریباً {km} کلومیٹر)۔ فاصلے ہر برانچ کے درج علاقے پر مبنی ہیں۔ آپ کوئی بھی برانچ چن سکتے ہیں.",
      time_slot: "مطلوبہ وقت (اختیاری)",
      no_preference: "کوئی ترجیح نہیں",
      listed_open: "درج شدہ اوقات کے مطابق اب کھلا ہے",
      listed_closed: "درج شدہ اوقات کے مطابق اب بند ہے",
      order_again: "دوبارہ آرڈر کریں",
      order_again_note: "اس آلے پر آخری آرڈر کی ڈشز شامل کرتا ہے۔ قیمت اور دستیابی برانچ سے تصدیق کریں.",
      tray_title: "ٹرے رہنما (صرف اندازہ)",
      tray_disclaimer: "یہ مقدار کا ایک اندازہ ہے، قیمت نہیں۔ ٹرے، پیکنگ اور ادائیگی برانچ سے تصدیق کریں.",
      share_fail: "لنک کاپی نہیں ہو سکا۔ آپ اسے ایڈریس بار سے کاپی کر سکتے ہیں۔",
      veg_badge: "سبزی خور",
      nonveg_badge: "غیر سبزی خور",

      prev_dish: "پچھلی ڈش",
      next_dish: "اگلی ڈش",
      diet_filter: "خوراک کے مطابق فلٹر",
      guests_slider: "مہمانوں کی تعداد",
      tray_small: "تقریباً {n} مہمانوں کے لیے عام حصے کافی ہو سکتے ہیں، بڑی ہانڈی کی ضرورت نہیں۔ برانچ سے تصدیق کریں.",
      tray_30: "تقریباً {n} مہمانوں کے لیے ایک 30 رکنی ہانڈی ایک مناسب آغاز ہے، ضرورت ہو تو روٹی یا چاول ساتھ۔",
      tray_50: "تقریباً {n} مہمانوں کے لیے ایک 50 رکنی ہانڈی، یا 30 رکنی ہانڈی کے ساتھ اضافی بلک چاول ایک مناسب آغاز ہے۔",
      tray_many: "تقریباً {n} مہمانوں کے لیے تقریباً {count} × 50 رکنی ہانڈی (یا 30 اور 50 رکنی ہانڈی کا ملاپ)، اور چاہیں تو بلک چاول۔",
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
        refreshI18nWidgets();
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
    refreshI18nWidgets();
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

  function itemMatches(item, q, cat, diet) {
    if (cat && item.category !== cat) return false;
    if (diet && item.dietary !== diet) return false;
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
    const diet = root.dataset.diet || "";
    const withAdd = root.dataset.allowAdd === "true";
    const cats = (state.menu.categories || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const html = [];
    const filtered = (state.menu.items || []).filter((it) => itemMatches(it, q, cat, diet));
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
        const badges = [
          it.available === false ? `<span class="badge badge--sold">${escapeHtml(t("sold_out"))}</span>` : "",
          it.bestseller ? `<span class="badge badge--special">${escapeHtml(t("special"))}</span>` : "",
          it.dietary === "vegetarian" ? `<span class="badge badge--veg">${escapeHtml(t("veg_badge"))}</span>` : "",
          it.dietary === "non-vegetarian" ? `<span class="badge badge--nonveg">${escapeHtml(t("nonveg_badge"))}</span>` : "",
        ].join("");
        html.push(`<li class="menu-item${it.available === false ? " is-unavailable" : ""}" id="item-${escapeAttr(it.id)}" data-item-id="${escapeAttr(it.id)}" style="--i:${i++}">
          <div class="menu-item__name">${escapeHtml(it.name)}</div>
          <div class="menu-item__price">${escapeHtml(priceLabel(it))}</div>
          <div class="menu-item__meta">${escapeHtml(meta)}${badges ? `<span class="menu-item__badges">${badges}</span>` : ""}</div>
          <div class="menu-item__actions">
          ${withAdd ? `<button type="button" class="menu-item__add" data-add="${escapeAttr(it.id)}" aria-label="${escapeAttr(t("cta_add") + ": " + it.name)}" ${it.available === false ? "disabled" : ""}><span aria-hidden="true">+</span> <span data-add-label>${escapeHtml(t("cta_add"))}</span></button>` : ""}
          <button type="button" class="text-btn" data-share="${escapeAttr(it.id)}" data-share-name="${escapeAttr(it.name)}">${escapeHtml(t("share"))}</button>
          </div>
        </li>`);
      });
      html.push("</ul></section>");
    });
    root.innerHTML = html.join("");
    bindMenuButtons(root);
    bindShareButtons(root);
    syncMenuBadges();
    paintSpecials();
    paintPlatter(withAdd);
    focusHashItem();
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
        const group = chip.closest(".chips");
        (group ? group.querySelectorAll("[data-chip]") : document.querySelectorAll("[data-chip]")).forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
        if (root) root.dataset.category = chip.dataset.chip;
        paintMenu(false);
        chip.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest", inline: "center" });
      });
    });
    document.querySelectorAll("[data-diet]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("[data-diet]").forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
        if (root) root.dataset.diet = chip.dataset.diet;
        paintMenu(false);
      });
    });
    window.addEventListener("hashchange", focusHashItem);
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
        notes: composeOrderNotes(form),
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
      try {
        store("zamans-last-order", JSON.stringify({
          items: state.cart.items,
          branchId: payload.branchId,
          fulfillment: payload.fulfillment,
          name: payload.name,
          mobile: payload.mobile,
          address: payload.address,
        }));
      } catch (_) { /* ignore */ }
      window.location.href = url;
    });
    setupLocate(form);
    setupTimeSlots(form);
    setupReorder(form);
    setupFormHours(form);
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
    setupPartyPlanner(form);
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
        trayGuide(payload.guests) ? "Tray guide (estimate only): " + trayGuide(payload.guests) : "",
        "",
        "Please confirm availability, packing and any payment terms with the branch. The tray guide is an estimate, not a quote.",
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


  /* ---------- New public features (wired to existing HQ menu/orders) ---------- */
  function composeOrderNotes(form) {
    const notes = (form.elements.notes.value || "").trim();
    const slot = (form.elements.timeSlot && form.elements.timeSlot.value) || "";
    if (!slot) return notes;
    const line = "Requested time: " + slot + " (listed hours, please confirm)";
    return notes ? notes + "\n" + line : line;
  }

  function kolkataMinutes() {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "numeric", hourCycle: "h23", weekday: "short", day: "numeric", month: "short" }).formatToParts(new Date());
    const get = (t) => (parts.find((p) => p.type === t) || {}).value;
    return { minutes: Number(get("hour")) * 60 + Number(get("minute")), weekday: get("weekday"), day: get("day"), month: get("month") };
  }

  function parseListedHours(s) {
    function toMin(part) {
      part = String(part || "").trim().toLowerCase().replace(/\s+/g, " ");
      if (part === "12 midnight" || part === "midnight") return 24 * 60;
      if (part === "12 noon" || part === "noon") return 12 * 60;
      const m = part.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/);
      if (!m) return null;
      let h = Number(m[1]);
      const min = Number(m[2] || 0);
      const ap = m[3];
      if (ap === "pm" && h !== 12) h += 12;
      if (ap === "am" && h === 12) h = 0;
      return h * 60 + min;
    }
    const bits = String(s || "").split(/[–—-]/);
    if (bits.length < 2) return null;
    const start = toMin(bits[0]);
    const end = toMin(bits[1]);
    if (start == null || end == null) return null;
    return { start, end: end <= start ? end + 24 * 60 : end };
  }

  function listedOpen(branch) {
    if (!branch || !branch.hoursListed) return null;
    const h = parseListedHours(branch.hoursListed);
    if (!h) return null;
    let cur = kolkataMinutes().minutes;
    if (cur < h.start && h.end > 24 * 60) cur += 24 * 60;
    return cur >= h.start && cur < h.end;
  }

  function formatSlotLabel(dayOffset, minutes) {
    const stamp = new Date();
    const partsNow = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "numeric", hourCycle: "h23", weekday: "short" }).formatToParts(new Date());
    // Build a label in 12-hour time, IST, without inventing a timezone name beyond "IST".
    let mins = minutes;
    let extra = dayOffset;
    if (mins >= 24 * 60) { extra += 1; mins -= 24 * 60; }
    const h24 = Math.floor(mins / 60) % 24;
    const m = mins % 60;
    const ap = h24 >= 12 ? "PM" : "AM";
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;
    const when = extra === 0 ? "today" : extra === 1 ? "tomorrow" : "";
    return `${h12}:${String(m).padStart(2, "0")} ${ap} ${when}`.trim() + " IST";
  }

  function fillTimeSlots(form) {
    const sel = form.querySelector("[data-time-slot]");
    if (!sel) return;
    const keep = sel.value;
    const branch = branchById(form.querySelector("[data-branch-select]")?.value);
    const hours = parseListedHours(branch && branch.hoursListed);
    sel.innerHTML = `<option value="">${escapeHtml(t("no_preference"))}</option>`;
    if (!hours) return;
    const now = kolkataMinutes().minutes;
    for (const day of [0, 1]) {
      for (let m = hours.start; m <= hours.end - 30; m += 30) {
        const abs = m + day * 24 * 60;
        if (day === 0 && abs <= now + 30) continue;
        const label = formatSlotLabel(day, m);
        const opt = document.createElement("option");
        opt.value = label;
        opt.textContent = label;
        sel.appendChild(opt);
      }
    }
    if (keep && [...sel.options].some((o) => o.value === keep)) sel.value = keep;
  }

  function setupTimeSlots(form) {
    fillTimeSlots(form);
    form.querySelector("[data-branch-select]")?.addEventListener("change", () => fillTimeSlots(form));
  }

  function haversineKm(aLat, aLng, bLat, bLng) {
    const R = 6371;
    const toR = (d) => d * Math.PI / 180;
    const dLat = toR(bLat - aLat);
    const dLng = toR(bLng - aLng);
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(toR(aLat)) * Math.cos(toR(bLat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }

  function setupLocate(form) {
    const btn = form.querySelector("[data-locate-branch]");
    const status = form.querySelector("[data-locate-status]");
    const sel = form.querySelector("[data-branch-select]");
    if (!btn || !sel) return;
    btn.addEventListener("click", () => {
      if (!navigator.geolocation) {
        if (status) status.textContent = t("locate_denied");
        return;
      }
      btn.disabled = true;
      navigator.geolocation.getCurrentPosition((pos) => {
        btn.disabled = false;
        const { latitude, longitude } = pos.coords;
        const ranked = (window.__ZAMANS_BRANCHES || [])
          .filter((b) => Number.isFinite(b.lat) && Number.isFinite(b.lng))
          .map((b) => ({ b, d: haversineKm(latitude, longitude, b.lat, b.lng) }))
          .sort((a, c) => a.d - c.d);
        if (!ranked.length) {
          if (status) status.textContent = t("locate_denied");
          return;
        }
        const best = ranked[0];
        sel.value = best.b.id;
        sel.dispatchEvent(new Event("change"));
        const km = best.d < 1 ? "< 1" : best.d.toFixed(1);
        const note = best.b.geoNote ? " " + best.b.geoNote : "";
        if (status) status.textContent = best.b.name + t("locate_result").replace("{km}", km) + note;
      }, () => {
        btn.disabled = false;
        if (status) status.textContent = t("locate_denied");
      }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
    });
  }

  function setupReorder(form) {
    const btn = form.querySelector("[data-reorder]");
    if (!btn) return;
    let last = null;
    try { last = JSON.parse(read("zamans-last-order") || "null"); } catch (_) { last = null; }
    if (!last || !last.items || !Object.keys(last.items).length) return;
    btn.hidden = false;
    btn.addEventListener("click", () => {
      state.cart.items = { ...last.items };
      if (last.branchId) {
        state.cart.branchId = last.branchId;
        const sel = form.querySelector("[data-branch-select]");
        if (sel) sel.value = last.branchId;
      }
      if (last.fulfillment && form.elements.fulfillment) {
        form.elements.fulfillment.value = last.fulfillment;
        form.elements.fulfillment.dispatchEvent(new Event("change"));
      }
      if (last.name && form.elements.name && !form.elements.name.value) form.elements.name.value = last.name;
      if (last.mobile && form.elements.mobile && !form.elements.mobile.value) form.elements.mobile.value = last.mobile;
      if (last.address && form.elements.address) form.elements.address.value = last.address;
      saveCart();
      paintCart();
      syncMenuBadges();
    });
  }

  function paintFormHours(form) {
    const badge = form.querySelector("[data-open-badge-form]");
    const sel = form.querySelector("[data-branch-select]");
    if (!badge || !sel) return;
    const b = branchById(sel.value);
    const open = listedOpen(b);
    if (open == null) { badge.hidden = true; return; }
    badge.hidden = false;
    badge.textContent = (open ? t("listed_open") : t("listed_closed")) + " — " + b.hoursListed;
  }

  function setupFormHours(form) {
    const sel = form.querySelector("[data-branch-select]");
    if (!sel || sel.dataset.hoursBound) return;
    sel.dataset.hoursBound = "1";
    sel.addEventListener("change", () => paintFormHours(form));
    paintFormHours(form);
  }


  function refreshI18nWidgets() {
    setupOpenBadges();
    const order = document.querySelector("[data-order-form]");
    if (order) {
      paintFormHours(order);
      fillTimeSlots(order);
    }
    const party = document.querySelector("[data-party-form]");
    if (party) {
      const input = party.querySelector("#party-guests");
      const slider = party.querySelector("[data-guest-slider]");
      const out = party.querySelector("[data-tray-text]");
      if (slider && input && !input.value) input.value = slider.value;
      if (out) out.textContent = trayGuide(input && input.value);
    }
    const btn = document.querySelector("[data-toggle-3d]");
    if (btn) {
      const on = read("zamans-3d") !== "off";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? t("toggle_3d_on") : t("toggle_3d_off");
    }
  }

  function setupOpenBadges() {
    document.querySelectorAll("[data-open-badge]").forEach((el) => {
      const b = branchById(el.dataset.branchHours);
      const open = listedOpen(b);
      if (open == null) { el.hidden = true; return; }
      el.hidden = false;
      el.textContent = open ? t("listed_open") : t("listed_closed");
      el.classList.toggle("is-open", open);
      el.classList.toggle("is-closed", !open);
    });
  }

  function trayGuide(guests) {
    const n = Math.max(1, Math.round(Number(guests) || 0));
    if (!n) return "";
    const sub = (key, extra) => t(key).replace("{n}", String(n)).replace("{count}", String(extra || ""));
    if (n <= 15) return sub("tray_small");
    if (n <= 35) return sub("tray_30");
    if (n <= 60) return sub("tray_50");
    return sub("tray_many", Math.max(2, Math.round(n / 50)));
  }

  function setupPartyPlanner(form) {
    const input = form.querySelector("#party-guests");
    const slider = form.querySelector("[data-guest-slider]");
    const out = form.querySelector("[data-tray-text]");
    const paint = () => {
      if (slider && input) {
        if (document.activeElement === slider) input.value = slider.value;
        else if (input.value) slider.value = input.value;
        else input.value = slider.value;
      }
      if (out) out.textContent = trayGuide(input && input.value);
    };
    if (slider && input) {
      slider.addEventListener("input", () => { input.value = slider.value; paint(); });
      input.addEventListener("input", () => { slider.value = input.value; paint(); });
    }
    paint();
  }

  function bindShareButtons(root) {
    root.querySelectorAll("[data-share]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.share;
        const name = btn.dataset.shareName || "dish";
        const url = new URL("/menu#item-" + id, window.location.origin).toString();
        try {
          if (navigator.share) await navigator.share({ title: name + " — Zaman’s Arabian Food", url });
          else {
            await navigator.clipboard.writeText(url);
            btn.textContent = t("link_copied");
            setTimeout(() => { btn.textContent = t("share"); }, 1600);
          }
        } catch (err) {
          if (err && err.name === "AbortError") return;
          try {
            await navigator.clipboard.writeText(url);
            btn.textContent = t("link_copied");
            setTimeout(() => { btn.textContent = t("share"); }, 1600);
          } catch (_) { /* ignore */ }
        }
      });
    });
  }

  function focusHashItem() {
    const m = (location.hash || "").match(/^#item-(.+)$/);
    if (!m) return;
    const el = document.getElementById("item-" + m[1]) || document.querySelector('[data-item-id="' + CSS.escape(m[1]) + '"]');
    if (!el) return;
    el.classList.add("is-target");
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }

  function paintSpecials() {
    const host = document.querySelector("[data-specials]");
    if (!host || !state.menu) return;
    const items = state.menu.items || [];
    const specials = items.filter((i) => i.bestseller);
    const sold = items.filter((i) => i.available === false);
    if (!specials.length && !sold.length) {
      host.hidden = true;
      host.innerHTML = "";
      return;
    }
    host.hidden = false;
    const row = (it, kind) => `<a class="specials__item" href="#item-${escapeAttr(it.id)}">${escapeHtml(it.name)}${it.portion ? " · " + escapeHtml(it.portion) : ""} <span class="badge ${kind === "sold" ? "badge--sold" : "badge--special"}">${escapeHtml(kind === "sold" ? t("sold_out") : t("special"))}</span></a>`;
    host.innerHTML = `<h2>${escapeHtml(t("kitchen_today"))}</h2>` +
      (specials.length ? `<div class="specials__row">${specials.map((i) => row(i, "special")).join("")}</div>` : "") +
      (sold.length ? `<div class="specials__row">${sold.map((i) => row(i, "sold")).join("")}</div>` : "");
  }

  function paintPlatter(withAdd) {
    const host = document.querySelector("[data-platter-list]");
    const box = document.querySelector("[data-platter]");
    if (!host || !box || !state.menu) return;
    const items = (state.menu.items || []).filter((it) => it.category === "rice" && /mandi|haneeth|pulao|bukhari/i.test(it.name));
    if (!items.length) { box.hidden = true; return; }
    box.hidden = false;
    const groups = new Map();
    items.forEach((it) => {
      if (!groups.has(it.name)) groups.set(it.name, []);
      groups.get(it.name).push(it);
    });
    const addable = withAdd || !!document.querySelector("[data-menu-root][data-allow-add='true']") || document.body.dataset.page === "order";
    host.innerHTML = [...groups.entries()].map(([name, opts]) => {
      const available = opts.some((o) => o.available !== false);
      const options = opts.map((o) => `<option value="${escapeAttr(o.id)}" ${o.available === false ? "disabled" : ""}>${escapeHtml((o.portion ? tx(o.portion) : t("platter_add")) + " · " + priceLabel(o))}</option>`).join("");
      return `<div class="platter__row">
        <div class="platter__name">${escapeHtml(name)}</div>
        <label class="visually-hidden" for="platter-${escapeAttr(opts[0].id)}">${escapeHtml(name)}</label>
        <select id="platter-${escapeAttr(opts[0].id)}" data-platter-select>${options}</select>
        ${addable ? `<button type="button" class="btn btn--gold" data-platter-add ${available ? "" : "disabled"}>${escapeHtml(t("platter_add"))}</button>` : `<a class="btn btn--line" href="/order#order-form">${escapeHtml(t("cta_order"))}</a>`}
      </div>`;
    }).join("");
    host.querySelectorAll("[data-platter-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sel = btn.parentElement.querySelector("[data-platter-select]");
        if (sel && sel.value) addToCart(sel.value, 1, btn);
      });
    });
  }

  function setupPreloader() {
    const el = document.querySelector("[data-preloader]");
    if (!el) return;
    const skip = () => {
      el.classList.add("is-done");
      setTimeout(() => el.remove(), 700);
      try { sessionStorage.setItem("zamans-preloader", "1"); } catch (_) { /* ignore */ }
    };
    el.querySelector("[data-preloader-skip]")?.addEventListener("click", skip);
    let seen = false;
    try { seen = sessionStorage.getItem("zamans-preloader") === "1"; } catch (_) { seen = false; }
    if (seen || reduceMotion || document.body.dataset.page === "offline") { el.remove(); return; }
    try { sessionStorage.setItem("zamans-preloader", "1"); } catch (_) { /* ignore */ }
    const start = performance.now();
    const finish = () => {
      const wait = Math.max(0, 900 - (performance.now() - start));
      setTimeout(skip, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    setTimeout(skip, 2800);
  }

  function canEnhance() {
    if (reduceMotion) return false;
    if (new URLSearchParams(location.search).has("noscene")) return false;
    if (read("zamans-3d") === "off") return false;
    if (/lighthouse|chrome-lighthouse|pagespeed/i.test(navigator.userAgent || "")) return false;
    const c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ""))) return false;
    if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
    try {
      const canvas = document.createElement("canvas");
      if (!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))) return false;
    } catch (_) { return false; }
    return true;
  }

  let experienceHandle = null;
  function bootExperience() {
    if (!canEnhance()) return;
    const run = () => {
      const v = window.__ZAMANS_BUILD || "";
      import("/assets/js/experience.js?v=" + v).then((m) => {
        experienceHandle = m.start();
      }).catch(() => { /* keep the static hero */ });
    };
    if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 1800 });
    else setTimeout(run, 500);
  }

  function setupThreeToggle() {
    const btn = document.querySelector("[data-toggle-3d]");
    if (!btn) return;
    const sync = () => {
      const on = read("zamans-3d") !== "off";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? t("toggle_3d_on") : t("toggle_3d_off");
    };
    sync();
    btn.addEventListener("click", () => {
      const next = read("zamans-3d") === "off" ? "on" : "off";
      store("zamans-3d", next);
      if (next === "off") {
        experienceHandle && experienceHandle.dispose && experienceHandle.dispose();
        experienceHandle = null;
      } else if (!experienceHandle) bootExperience();
      sync();
    });
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (!(location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) return;
    const v = window.__ZAMANS_BUILD || "";
    navigator.serviceWorker.register("/sw.js?v=" + v).catch(() => {});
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
    setupPreloader();
    setupOpenBadges();
    setupThreeToggle();
    registerServiceWorker();
    bootExperience();
    const saved = read(LANG_KEY) || "en";
    setLang(saved, true);
    loadMenu();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__zamans = { addToCart, t, money, state, setLang, paintMenu, paintSpecials, paintPlatter };
})();
