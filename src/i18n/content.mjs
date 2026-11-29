/* Arabic and Urdu translations of the public site's copy, keyed by the exact English text.
   site.js swaps any visible text node (and a few attributes) that matches a key.
   Dish names in the menu stay in their usual Latin transliteration; prices, phone numbers
   and address codes are wrapped in LTR isolates (\u2066 … \u2069). */
const L = (s) => `\u2066${s}\u2069`;

export const CONTENT = {
  // Header, chrome, generic
  "Skip to content": ["تخطَّ إلى المحتوى", "مواد پر جائیں"],
  "Zaman’s": ["زمان", "زمانز"],
  "Arabian Food": ["للمأكولات العربية", "عربین فوڈ"],
  "Zaman’s Arabian Food": ["زمان للمأكولات العربية", "زمانز عربین فوڈ"],
  "Hyderabad, Telangana": ["حيدر آباد، تلنغانا", "حیدرآباد، تلنگانہ"],
  "Branch details": ["تفاصيل الفروع", "برانچ کی تفصیلات"],
  "Company": ["الشركة", "کمپنی"],
  "Either branch": ["أي فرع", "کوئی بھی برانچ"],

  // Branch and area names
  "Santosh Nagar": ["سنتوش نگر", "سنتوش نگر"],
  "Vijaya Nagar Colony": ["كولوني فيجايا نگر", "وجئے نگر کالونی"],
  "Branch 01": ["الفرع ٠١", "برانچ 01"],
  "Branch 02": ["الفرع ٠٢", "برانچ 02"],
  "D.No. 17-1-210/2/C/6, Fatima Shopping Plaza": [`رقم المبنى ${L("17-1-210/2/C/6")}، فاطمة شوبينغ بلازا`, `مکان نمبر ${L("17-1-210/2/C/6")}، فاطمہ شاپنگ پلازہ`],
  "I.S Sadan, CRIDA Road": ["آي إس سدن، طريق كريدا", "آئی ایس سدن، کریڈا روڈ"],
  "Santosh Nagar, Hyderabad, Telangana 500059": [`سنتوش نگر، حيدر آباد، تلنغانا ${L("500059")}`, `سنتوش نگر، حیدرآباد، تلنگانہ ${L("500059")}`],
  "I.S. Sadan X Road, beside Rumaan Restaurant": ["تقاطع آي إس سدن، بجوار مطعم رمان", "آئی ایس سدن چوراہا، رومان ریسٹورنٹ کے ساتھ"],
  "Hayat Pacific, 1st Floor, Door No. 10-2-299/H2/H3": [`حياة باسيفيك، الطابق الأول، باب رقم ${L("10-2-299/H2/H3")}`, `حیات پیسیفک، پہلی منزل، دروازہ نمبر ${L("10-2-299/H2/H3")}`],
  "Syed Azam Colony, Vijaya Nagar Colony": ["كولوني سيد أعظم، كولوني فيجايا نگر", "سید اعظم کالونی، وجئے نگر کالونی"],
  "Hyderabad, Telangana 500057": [`حيدر آباد، تلنغانا ${L("500057")}`, `حیدرآباد، تلنگانہ ${L("500057")}`],
  "Near Hussaini Masjid; opposite ITI. Area: Vijaya Nagar Colony, Masab Tank": ["قرب مسجد حسيني، مقابل معهد ITI. المنطقة: كولوني فيجايا نگر، مصاب تانك", "حسینی مسجد کے قریب، آئی ٹی آئی کے سامنے۔ علاقہ: وجئے نگر کالونی، ماصاب ٹینک"],
  "1 PM – 12 midnight": ["من ١ ظهرًا حتى ١٢ منتصف الليل", "دوپہر 1 بجے سے رات 12 بجے تک"],
  "1 PM – 1 AM": ["من ١ ظهرًا حتى ١ بعد منتصف الليل", "دوپہر 1 بجے سے رات 1 بجے تک"],
  "This number is from a public listing and should be confirmed.": ["هذا الرقم مأخوذ من قائمة عامة ويجب التأكد منه.", "یہ نمبر ایک عوامی فہرست سے لیا گیا ہے اور اس کی تصدیق ضروری ہے۔"],
  "FSSAI (as listed): 23625030004713": [`رقم FSSAI (كما هو مدرج): ${L("23625030004713")}`, `FSSAI نمبر (جیسا درج ہے): ${L("23625030004713")}`],
  "Opening hours are taken from public listings and should be confirmed with the branch.": ["مواعيد العمل مأخوذة من قوائم عامة ويجب تأكيدها مع الفرع.", "اوقاتِ کار عوامی فہرستوں سے لیے گئے ہیں، براہ کرم برانچ سے تصدیق کریں۔"],

  // Home hero
  "Arabian kitchen · Hyderabad": ["مطبخ عربي · حيدر آباد", "عربی کچن · حیدرآباد"],
  "Experience the Authentic Taste of Arabia. Grilled meats, traditional rice preparations, breads and Arabian desserts.": ["عِش المذاق العربي الأصيل. لحوم مشوية وأطباق أرز تقليدية وخبز وحلويات عربية.", "عرب کا اصل ذائقہ محسوس کریں۔ گرل کیا ہوا گوشت، روایتی چاول کے پکوان، روٹیاں اور عربی میٹھے۔"],
  "Experience the Authentic Taste of Arabia.": ["عِش المذاق العربي الأصيل.", "عرب کا اصل ذائقہ محسوس کریں۔"],
  "Experience the Authentic Taste of Arabia": ["عِش المذاق العربي الأصيل", "عرب کا اصل ذائقہ محسوس کریں"],
  "Grilled meats, traditional rice preparations, breads and Arabian desserts.": ["لحوم مشوية وأطباق أرز تقليدية وخبز وحلويات عربية.", "گرل کیا ہوا گوشت، روایتی چاول کے پکوان، روٹیاں اور عربی میٹھے۔"],
  "Dining · Takeaway · Delivery": ["تناول في المطعم · سفري · توصيل", "ڈائن اِن · ٹیک اوے · ڈیلیوری"],

  // Signature dishes (bilingual where sensible) and marquee
  "Mutton Mandi": ["مندي لحم", "مٹن مندی"],
  "Faham Chicken": ["دجاج فحم", "فحم چکن"],
  "Afghani Pulao": ["بلاو أفغاني", "افغانی پلاؤ"],
  "Mutabbaq": ["مطبق", "مطبق"],
  "Hummus": ["حمص", "حمص"],
  "Kunafa": ["كنافة", "کنافہ"],
  "Arabian kitchen": ["المطبخ العربي", "عربی کھانے"],
  "Afghani kitchen": ["المطبخ الأفغاني", "افغانی کھانے"],
  "Yemeni kitchen": ["المطبخ اليمني", "یمنی کھانے"],
  "Middle Eastern kitchen": ["مطبخ الشرق الأوسط", "مشرقِ وسطیٰ کے کھانے"],

  // Home sections
  "The kitchen’s craft": ["فن المطبخ", "کچن کا ہنر"],
  "Arabian, Afghani, Yemeni and Middle Eastern dishes": ["أطباق عربية وأفغانية ويمنية وشرق أوسطية", "عربی، افغانی، یمنی اور مشرقِ وسطیٰ کے پکوان"],
  "Grilled meats, traditional rice preparations, breads and Arabian desserts. Dining, takeaway and delivery are listed at both Hyderabad branches.": ["لحوم مشوية وأطباق أرز تقليدية وخبز وحلويات عربية. يتوفر تناول الطعام في المطعم والطلبات السفرية والتوصيل في فرعَي حيدر آباد.", "گرل کیا ہوا گوشت، روایتی چاول کے پکوان، روٹیاں اور عربی میٹھے۔ حیدرآباد کی دونوں برانچوں میں ڈائن اِن، ٹیک اوے اور ڈیلیوری درج ہے۔"],
  "The photographs on this website are licensed stock images used for atmosphere. They are not photographs of Zaman’s kitchen, staff or plated dishes.": ["الصور في هذا الموقع صور أرشيفية مرخّصة لإضفاء الأجواء، وليست صورًا لمطبخ زمان أو موظفيه أو أطباقه.", "اس ویب سائٹ کی تصاویر ماحول کے لیے لائسنس یافتہ اسٹاک تصاویر ہیں۔ یہ زمانز کے کچن، عملے یا پکوانوں کی تصاویر نہیں ہیں۔"],
  "Prices shown are reference menu prices and may vary by branch, portion and whether you order in person, online, or through a delivery app. Please confirm with the branch.": ["الأسعار المعروضة أسعار مرجعية من القائمة وقد تختلف حسب الفرع والحصة وطريقة الطلب: حضوريًا أو عبر الإنترنت أو من خلال تطبيق توصيل. يرجى التأكد مع الفرع.", "دکھائی گئی قیمتیں مینو کی حوالہ جاتی قیمتیں ہیں اور برانچ، مقدار اور آرڈر کے طریقے (خود آکر، آن لائن یا ڈیلیوری ایپ) کے لحاظ سے بدل سکتی ہیں۔ براہ کرم برانچ سے تصدیق کریں۔"],
  "Dishes on the reference menu": ["طبقًا في القائمة المرجعية", "حوالہ جاتی مینو میں پکوان"],
  "Menu categories": ["أقسام القائمة", "مینو کے زمرے"],
  "Cuisines: Arabian, Afghani, Yemeni, Middle Eastern": ["مطابخ: عربي، أفغاني، يمني، شرق أوسطي", "کھانوں کی اقسام: عربی، افغانی، یمنی، مشرقِ وسطیٰ"],
  "Branches in Hyderabad": ["فروع في حيدر آباد", "حیدرآباد میں برانچیں"],
  "Specialities": ["أطباق مميزة", "خاص پکوان"],
  "Dishes guests often come for": ["أطباق يأتي من أجلها الضيوف", "وہ پکوان جن کے لیے مہمان اکثر آتے ہیں"],
  "Names taken from public menu listings. Availability should be confirmed with the branch.": ["الأسماء مأخوذة من قوائم الطعام العامة. يرجى التأكد من التوفر مع الفرع.", "نام عوامی مینو فہرستوں سے لیے گئے ہیں۔ دستیابی کی تصدیق برانچ سے کریں۔"],
  "Tap to reveal ↻": ["اضغط للكشف ↻", "دیکھنے کے لیے ٹیپ کریں ↻"],
  "A house speciality listed across the branches.": ["طبق مميز للمطعم مُدرج في الفروع.", "گھر کی خاص ڈش، سب برانچوں میں درج۔"],
  "Ask the branch about today’s availability": ["اسأل الفرع عن توفره اليوم", "آج کی دستیابی برانچ سے پوچھیں"],
  "Arabian-style grilled chicken.": ["دجاج مشوي على الطريقة العربية.", "عربی طرز کا گرل چکن۔"],
  "A traditional rice preparation.": ["طبق أرز تقليدي.", "چاول کا روایتی پکوان۔"],
  "Stuffed Arabian pastry, beef or chicken.": ["فطيرة عربية محشوة باللحم البقري أو الدجاج.", "بھرا ہوا عربی پیسٹری، بیف یا چکن۔"],
  "A classic Arabian starter.": ["مقبلات عربية كلاسيكية.", "ایک کلاسک عربی اسٹارٹر۔"],
  "Arabian dessert, several flavours.": ["حلوى عربية بنكهات متعددة.", "عربی میٹھا، کئی ذائقوں میں۔"],
  "Visit": ["زورونا", "تشریف لائیں"],
  "Two branches in Hyderabad": ["فرعان في حيدر آباد", "حیدرآباد میں دو برانچیں"],
  "Gatherings": ["المناسبات", "تقریبات"],
  "Party and bulk orders": ["طلبات الحفلات والكميات الكبيرة", "پارٹی اور بڑے آرڈر"],
  "Advance bulk dishes listed on the existing public menu include 30- and 50-member handi, bulk Bukhari rice, Mutton Mandi, Mutton Pulao and Beef Pulao.": ["تشمل الأطباق المتاحة بالطلب المسبق في القائمة العامة الحالية: هاندي لـ ٣٠ و٥٠ شخصًا، وأرز بخاري، ومندي لحم، وبلاو لحم، وبلاو لحم بقري بكميات كبيرة.", "موجودہ عوامی مینو میں پیشگی بڑے آرڈر کے لیے 30 اور 50 افراد کی ہانڈی، بخاری چاول، مٹن مندی، مٹن پلاؤ اور بیف پلاؤ درج ہیں۔"],
  "Party-order availability, packing and any advance payment are confirmed with the branch for each enquiry.": ["يتم تأكيد توفر طلبات الحفلات والتغليف وأي دفعة مقدمة مع الفرع لكل استفسار.", "ہر استفسار کے لیے پارٹی آرڈر کی دستیابی، پیکنگ اور کسی بھی پیشگی ادائیگی کی تصدیق برانچ کرتی ہے۔"],

  // Menu
  "Our menu": ["قائمتنا", "ہمارا مینو"],
  "A searchable reference menu": ["قائمة مرجعية قابلة للبحث", "تلاش کے قابل حوالہ جاتی مینو"],
  "Arabian starters and snacks": ["مقبلات ووجبات خفيفة عربية", "عربی اسٹارٹرز اور اسنیکس"],
  "Kababs and fish": ["كباب وسمك", "کباب اور مچھلی"],
  "Arabian and Afghani gravies": ["أطباق مرق عربية وأفغانية", "عربی اور افغانی سالن"],
  "Arabian breads": ["خبز عربي", "عربی روٹیاں"],
  "Arabian grills and Faham": ["مشويات عربية وفحم", "عربی گرلز اور فحم"],
  "Arabian rice and mutton specialities": ["أرز عربي وأطباق لحم مميزة", "عربی چاول اور مٹن کے خاص پکوان"],
  "Single-person combo meals": ["وجبات كومبو لشخص واحد", "ایک فرد کے کومبو کھانے"],
  "Arabian desserts": ["حلويات عربية", "عربی میٹھے"],
  "Mojitos and refreshments": ["موهيتو ومشروبات منعشة", "موہیٹو اور مشروبات"],
  "8 pieces": ["٨ قطع", "8 عدد"], "5 pieces": ["٥ قطع", "5 عدد"], "2 pieces": ["قطعتان", "2 عدد"], "12 pieces": ["١٢ قطعة", "12 عدد"], "4 pieces": ["٤ قطع", "4 عدد"], "1 piece": ["قطعة واحدة", "1 عدد"],
  "250 g": [L("250 g"), "250 گرام"],
  "Half": ["نصف", "ہاف"], "Full": ["كامل", "فل"],
  "Small": ["صغير", "چھوٹا"], "Medium": ["وسط", "درمیانہ"], "Large": ["كبير", "بڑا"],
  "1 litre": ["١ لتر", "1 لیٹر"], "1.5 litres": ["١٫٥ لتر", "1.5 لیٹر"],
  "Reference price as listed on Zomato.": ["سعر مرجعي كما هو مدرج على Zomato.", "حوالہ جاتی قیمت جیسا کہ Zomato پر درج ہے۔"],
  "Reference price as listed on Swiggy.": ["سعر مرجعي كما هو مدرج على Swiggy.", "حوالہ جاتی قیمت جیسا کہ Swiggy پر درج ہے۔"],
  "Listed as ₹90–130; the final price is confirmed by the branch.": [`مدرج بسعر ${L("₹90–130")}؛ ويؤكد الفرع السعر النهائي.`, `${L("₹90–130")} درج ہے؛ حتمی قیمت کی تصدیق برانچ کرے گی۔`],
  "dishes shown": ["طبقًا معروضًا", "پکوان دکھائے گئے"],

  // Order
  "Order online": ["اطلب عبر الإنترنت", "آن لائن آرڈر"],
  "Choose a branch, build a cart, send it on WhatsApp": ["اختر فرعًا، واملأ سلتك، وأرسلها عبر واتساب", "برانچ منتخب کریں، کارٹ بنائیں، واٹس ایپ پر بھیجیں"],
  "There is no payment gateway. Your itemised order is recorded for the branch and then opens in WhatsApp so the team can confirm it.": ["لا توجد بوابة دفع. يُسجَّل طلبك المفصّل للفرع ثم يُفتح في واتساب ليؤكده الفريق.", "یہاں کوئی پیمنٹ گیٹ وے نہیں ہے۔ آپ کا تفصیلی آرڈر برانچ کے لیے ریکارڈ ہوتا ہے اور پھر واٹس ایپ میں کھلتا ہے تاکہ ٹیم اس کی تصدیق کرے۔"],
  "Add dishes": ["أضف الأطباق", "پکوان شامل کریں"],
  "Go to your details ↓": ["إلى بياناتك ↓", "اپنی تفصیلات پر جائیں ↓"],
  "Your details": ["بياناتك", "آپ کی تفصیلات"],
  "10-digit mobile": ["رقم جوال من ١٠ أرقام", "10 ہندسوں کا موبائل"],

  // Party
  "Party orders": ["طلبات المناسبات", "پارٹی آرڈرز"],
  "Bulk food for gatherings": ["طعام بكميات كبيرة للمناسبات", "تقریبات کے لیے بڑی مقدار میں کھانا"],
  "Listed bulk offerings": ["العروض المدرجة بالكميات الكبيرة", "درج شدہ بڑے آرڈر"],
  "The existing public menu advertises advance bulk orders for:": ["تعلن القائمة العامة الحالية عن طلبات مسبقة بكميات كبيرة لـ:", "موجودہ عوامی مینو میں ان کے پیشگی بڑے آرڈر درج ہیں:"],
  "30-member handi": ["هاندي لـ ٣٠ شخصًا", "30 افراد کی ہانڈی"],
  "50-member handi": ["هاندي لـ ٥٠ شخصًا", "50 افراد کی ہانڈی"],
  "Bulk Bukhari rice": ["أرز بخاري بكميات كبيرة", "بڑی مقدار میں بخاری چاول"],
  "Bulk Mutton Mandi": ["مندي لحم بكميات كبيرة", "بڑی مقدار میں مٹن مندی"],
  "Bulk Mutton Pulao": ["بلاو لحم بكميات كبيرة", "بڑی مقدار میں مٹن پلاؤ"],
  "Bulk Beef Pulao": ["بلاو لحم بقري بكميات كبيرة", "بڑی مقدار میں بیف پلاؤ"],
  "Send an enquiry": ["أرسل استفسارًا", "استفسار بھیجیں"],

  // Branches
  "Our branches": ["فروعنا", "ہماری برانچیں"],
  "Santosh Nagar and Vijaya Nagar Colony": ["سنتوش نگر وكولوني فيجايا نگر", "سنتوش نگر اور وجئے نگر کالونی"],
  "Both branches are in Hyderabad. Listed hours and the Vijaya Nagar Colony phone number should be confirmed with the management.": ["الفرعان في حيدر آباد. يجب تأكيد المواعيد المدرجة ورقم هاتف فرع كولوني فيجايا نگر مع الإدارة.", "دونوں برانچیں حیدرآباد میں ہیں۔ درج اوقات اور وجئے نگر کالونی کے فون نمبر کی تصدیق انتظامیہ سے کریں۔"],

  // Gallery
  "Gallery": ["المعرض", "گیلری"],
  "Representative photographs": ["صور توضيحية", "نمائندہ تصاویر"],
  "These are licensed stock photographs of Arabian and Middle Eastern food, used to set a tone for the website. They are not photographs of Zaman’s kitchen, interiors or plated dishes.": ["هذه صور أرشيفية مرخّصة لأطعمة عربية وشرق أوسطية، تُستخدم لإضفاء طابع على الموقع. وليست صورًا لمطبخ زمان أو ديكوره أو أطباقه.", "یہ عربی اور مشرقِ وسطیٰ کے کھانوں کی لائسنس یافتہ اسٹاک تصاویر ہیں جو ویب سائٹ کا ماحول بنانے کے لیے استعمال کی گئی ہیں۔ یہ زمانز کے کچن، اندرونی حصے یا پکوانوں کی تصاویر نہیں ہیں۔"],
  "Photographers are credited in CREDITS.md. Every image is labelled “Representative image”.": ["أسماء المصورين مذكورة في ملف CREDITS.md. كل صورة موسومة بعبارة «صورة توضيحية».", "فوٹوگرافرز کے نام CREDITS.md میں درج ہیں۔ ہر تصویر پر «نمائندہ تصویر» لکھا ہے۔"],
  "Enlarged photograph": ["صورة مكبّرة", "بڑی تصویر"],
  "Representative image: a platter of rice and grilled chicken, not from Zaman’s kitchen": ["صورة توضيحية: طبق أرز ودجاج مشوي، ليست من مطبخ زمان", "نمائندہ تصویر: چاول اور گرل چکن کی پلیٹ، زمانز کے کچن سے نہیں"],
  "Representative image: a Middle Eastern spread with breads, dips and grilled meats, not from Zaman’s kitchen": ["صورة توضيحية: سفرة شرق أوسطية من الخبز والمغموسات واللحوم المشوية، ليست من مطبخ زمان", "نمائندہ تصویر: روٹیوں، ڈِپس اور گرل گوشت کا مشرقِ وسطیٰ کا دسترخوان، زمانز کے کچن سے نہیں"],
  "Representative image: kunafa topped with pistachios, not from Zaman’s kitchen": ["صورة توضيحية: كنافة مزينة بالفستق، ليست من مطبخ زمان", "نمائندہ تصویر: پستے سے سجا کنافہ، زمانز کے کچن سے نہیں"],
  "Representative image: a plate of hummus, not from Zaman’s kitchen": ["صورة توضيحية: طبق حمص، ليس من مطبخ زمان", "نمائندہ تصویر: حمص کی پلیٹ، زمانز کے کچن سے نہیں"],
  "Representative image: meat and vegetable kebabs on a grill, not from Zaman’s kitchen": ["صورة توضيحية: كباب لحم وخضار على الشواية، ليس من مطبخ زمان", "نمائندہ تصویر: گرل پر گوشت اور سبزی کے کباب، زمانز کے کچن سے نہیں"],
  "Representative image: kebab skewers over an open flame, not from Zaman’s kitchen": ["صورة توضيحية: أسياخ كباب فوق لهب مكشوف، ليست من مطبخ زمان", "نمائندہ تصویر: کھلی آگ پر کباب کی سیخیں، زمانز کے کچن سے نہیں"],

  // About
  "About us": ["من نحن", "ہمارے بارے میں"],
  "Our story so far": ["قصتنا حتى الآن", "اب تک کی کہانی"],
  "Zaman’s Arabian Food serves Arabian, Afghani, Yemeni and Middle Eastern dishes in Hyderabad. The kitchen’s focus is grilled meats, traditional rice preparations, breads and Arabian desserts.": ["يقدّم زمان للمأكولات العربية أطباقًا عربية وأفغانية ويمنية وشرق أوسطية في حيدر آباد. يركّز المطبخ على اللحوم المشوية وأطباق الأرز التقليدية والخبز والحلويات العربية.", "زمانز عربین فوڈ حیدرآباد میں عربی، افغانی، یمنی اور مشرقِ وسطیٰ کے پکوان پیش کرتا ہے۔ کچن کی توجہ گرل گوشت، روایتی چاول کے پکوان، روٹیوں اور عربی میٹھوں پر ہے۔"],
  "There are two branches: Santosh Nagar and Vijaya Nagar Colony. Public listings describe dining, takeaway and delivery at both.": ["هناك فرعان: سنتوش نگر وكولوني فيجايا نگر. وتذكر القوائم العامة توفر تناول الطعام والطلبات السفرية والتوصيل في كليهما.", "دو برانچیں ہیں: سنتوش نگر اور وجئے نگر کالونی۔ عوامی فہرستوں کے مطابق دونوں میں ڈائن اِن، ٹیک اوے اور ڈیلیوری دستیاب ہے۔"],
  "This page does not invent a founding story, awards or years in business. Those details can be added when the management shares them.": ["لا تختلق هذه الصفحة قصة تأسيس أو جوائز أو سنوات عمل. يمكن إضافة هذه التفاصيل عندما تشاركها الإدارة.", "یہ صفحہ کوئی بانی کہانی، ایوارڈز یا کاروبار کے سال نہیں گھڑتا۔ یہ تفصیلات انتظامیہ کے فراہم کرنے پر شامل کی جا سکتی ہیں۔"],
  "Experience the Authentic Taste of Arabia is a suggested tagline pending the client’s approval.": ["«عِش المذاق العربي الأصيل» شعار مقترح بانتظار موافقة العميل.", "«عرب کا اصل ذائقہ محسوس کریں» ایک تجویز کردہ ٹیگ لائن ہے جو کلائنٹ کی منظوری کی منتظر ہے۔"],

  // Contact
  "Contact us": ["اتصل بنا", "رابطہ کریں"],
  "WhatsApp, a call, or directions": ["واتساب أو اتصال أو الاتجاهات", "واٹس ایپ، کال یا راستہ"],
  "Choose the branch you need. The Vijaya Nagar Colony number is taken from a public listing and should be confirmed.": ["اختر الفرع الذي تريده. رقم فرع كولوني فيجايا نگر مأخوذ من قائمة عامة ويجب التأكد منه.", "اپنی مطلوبہ برانچ منتخب کریں۔ وجئے نگر کالونی کا نمبر عوامی فہرست سے لیا گیا ہے اور اس کی تصدیق ضروری ہے۔"],
  "Share a word with the team": ["شاركنا رأيك", "ٹیم کو اپنی رائے بتائیں"],
  "This short form is recorded for the branch. It is not a public review.": ["يُسجَّل هذا النموذج القصير للفرع، وهو ليس تقييمًا عامًا.", "یہ مختصر فارم برانچ کے لیے ریکارڈ ہوتا ہے۔ یہ عوامی ریویو نہیں ہے۔"],

  // 404
  "404": [L("404"), L("404")],
  "This page is not on the menu": ["هذه الصفحة ليست في القائمة", "یہ صفحہ مینو میں نہیں ہے"],
  "The link may be out of date.": ["ربما يكون الرابط قديمًا.", "شاید یہ لنک پرانا ہے۔"],
  "Back to the home page": ["العودة إلى الصفحة الرئيسية", "ہوم پیج پر واپس جائیں"],

  // Attributes
  "Zaman’s Arabian Food, home": ["زمان للمأكولات العربية، الرئيسية", "زمانز عربین فوڈ، ہوم"],
  "Primary": ["التنقل الرئيسي", "مرکزی نیویگیشن"],
  "Language": ["اللغة", "زبان"],
  "Scroll to the next section": ["انتقل إلى القسم التالي", "اگلے حصے پر جائیں"],
  "Close cart": ["إغلاق السلة", "کارٹ بند کریں"],
  "Close": ["إغلاق", "بند کریں"],
  "Enlarge": ["تكبير", "بڑا کریں"],

  // Page titles
  "Zaman’s Arabian Food, Hyderabad": ["زمان للمأكولات العربية، حيدر آباد", "زمانز عربین فوڈ، حیدرآباد"],
  "Menu — Zaman’s Arabian Food": ["القائمة — زمان للمأكولات العربية", "مینو — زمانز عربین فوڈ"],
  "Branches — Zaman’s Arabian Food": ["الفروع — زمان للمأكولات العربية", "برانچیں — زمانز عربین فوڈ"],
  "Order Online — Zaman’s Arabian Food": ["اطلب عبر الإنترنت — زمان للمأكولات العربية", "آن لائن آرڈر — زمانز عربین فوڈ"],
  "Party Orders — Zaman’s Arabian Food": ["طلبات المناسبات — زمان للمأكولات العربية", "پارٹی آرڈرز — زمانز عربین فوڈ"],
  "Gallery — Zaman’s Arabian Food": ["المعرض — زمان للمأكولات العربية", "گیلری — زمانز عربین فوڈ"],
  "About — Zaman’s Arabian Food": ["من نحن — زمان للمأكولات العربية", "ہمارے بارے میں — زمانز عربین فوڈ"],
  "Contact — Zaman’s Arabian Food": ["اتصل بنا — زمان للمأكولات العربية", "رابطہ — زمانز عربین فوڈ"],
  "Page not found — Zaman’s Arabian Food": ["الصفحة غير موجودة — زمان للمأكولات العربية", "صفحہ نہیں ملا — زمانز عربین فوڈ"],
};
