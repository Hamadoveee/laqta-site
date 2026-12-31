/* English switch for the Digital Services and Logistics pages.
   Reads the same choice as the home page: ?lang=en or localStorage "laqta-lang". */
(function () {
  var EN = {
    /* shared */
    "لقطة": "Laqta",
    "كلمنا واتساب": "Chat on WhatsApp",
    "تيك توك": "TikTok",
    "انستقرام": "Instagram",
    "يوتيوب": "YouTube",
    "المخزون": "Inventory",
    "العملاء": "Customers",
    "الموردين": "Suppliers",

    /* services */
    "منتجات وخدمات لقطة الرقمية، اتمته واعلانات وتصاميم وجداول وبرامج": "Laqta Digital Products and Services: automation, ads, design, spreadsheets and software",
    "الرقمية": "Digital",
    "متجر لقطة": "Laqta Store",
    "المنتجات": "Products",
    "الخدمات الرقمية": "Digital Services",
    "المواقع الالكترونية": "Websites",
    "مواقع ومتاجر": "Sites and stores",
    "لوجستيات": "Logistics",
    "أقسام الموقع": "Site sections",
    "منتجات وخدمات لقطة الرقمية": "Laqta Digital Products and Services",
    "الشغل اللي ياخذ من موظفك ساعتين كل يوم، خله يخلص لحاله": "The task that takes your employee two hours every day can finish itself",
    "لقطة تبني لك الاتمته، وتسوي اعلاناتك وتصاميمك وجداولك وبرامج شغلك. سواء عندك شركة او محل او مكتب، او تشتغل لحالك.": "Laqta builds your automation and makes your ads, designs, spreadsheets and business software, whether you run a company, a shop, an office, or work on your own.",
    "راسلنا بالايميل": "Email us",
    "الاتمته": "Automation",
    "موظفك ينقل الطلبات من الواتساب للاكسل بيده كل يوم. خلها تنتقل لحالها وخله يتفرغ للزبون.": "Your employee copies orders from WhatsApp into Excel by hand every day. Let them move on their own and free him up for the customer.",
    "نجلس معك ونشوف وين يروح وقتكم، وبعدها نبني لك نظام يشيل الشغل المتكرر. اللي كان ياخذ ساعتين يصير ضغطة زر، والغلط اللي يجي من النسخ باليد يقل.": "We sit with you and see where your time goes, then build a system that takes over the repetitive work. What took two hours becomes one click, and manual copying mistakes drop.",
    "طلبات الواتساب في جدول": "WhatsApp orders in a sheet",
    "كل طلب يوصلك ينزل في الجدول باسم العميل وطلبه ووقته، بدون نسخ ولصق.": "Every order lands in the sheet with the customer name, the order and the time. No copy and paste.",
    "رد على العميل وانت مقفل": "Reply to customers while you are closed",
    "رد تلقائي يعطي العميل الاسعار واوقات الدوام حتى لو راسلك الساعة ثنتين الفجر.": "An automatic reply gives the customer your prices and opening hours, even at 2 a.m.",
    "فواتير وعروض اسعار جاهزة": "Invoices and quotes, ready to send",
    "تكتب اسم العميل والمبلغ، ويطلع لك الملف مرتب بشعارك وجاهز للارسال.": "Type the customer name and the amount, and the file comes out neat with your logo, ready to send.",
    "تقرير كل صباح": "A report every morning",
    "مبيعات امس وطلباته توصلك على جوالك قبل تفتح المحل.": "Yesterday's sales and orders reach your phone before you open the shop.",
    "تذكير المواعيد": "Appointment reminders",
    "العميل توصله رسالة قبل موعده بيوم، ويقل اللي ينسون ويغيبون.": "The customer gets a message a day before the appointment, so fewer people forget and miss it.",
    "ربط انظمتك ببعض": "Connect your systems",
    "النموذج اللي في موقعك يصب في الجدول ويرسل لك ايميل بنفس الدقيقة.": "The form on your website feeds the sheet and emails you the same minute.",
    "جرب قبل تدفع": "Try before you pay",
    "ارسل لنا شغلة وحدة تتكرر عندكم كل يوم. نقول لك تنحل بالاتمته ولا لا، وكم ياخذ وقت، وما ناخذ على هالاستشارة شي.": "Send us one task you repeat every day. We tell you whether automation can solve it and how long it takes. This consultation is free.",
    "ارسل شغلتك واتساب": "Send your task on WhatsApp",
    "جداول وبيانات وبرامج": "Spreadsheets, data and software",
    "اذا شغلك ماشي على دفاتر وملفات متفرقة، نرتبه لك في مكان واحد تفتحه وتعرف وين وصلت.": "If your work runs on notebooks and scattered files, we put it in one place you open to see where things stand.",
    "جداول اكسل": "Excel sheets",
    "جدول مخزون او رواتب او مصاريف بمعادلاته. تعبي الارقام والباقي يحسبه.": "An inventory, payroll or expenses sheet with its formulas. You fill in the numbers and it calculates the rest.",
    "اطلبها واتساب": "Order on WhatsApp",
    "ادخال بيانات": "Data entry",
    "عندك اوراق وملفات مبعثرة، ندخلها ونرتبها لك في جدول واحد نظيف.": "Got scattered papers and files? We enter them and organize them into one clean sheet.",
    "برامج للشركات": "Software for companies",
    "برنامج على مقاس شغلك، مثل متابعة الطلبات او العهد او الصيانة، يفتح من الجوال والكمبيوتر.": "Software made to fit your work, such as tracking orders, assets or maintenance. It opens on phone and computer.",
    "سعر الاتمته والجداول والبرامج حسب الطلب، لان كل شغل له حجمه. تعطينا التفاصيل ونرد عليك بالسعر والمدة قبل نبدا.": "Automation, spreadsheets and software are priced per request, because every job has its own size. Give us the details and we reply with the price and the timeline before we start.",
    "اعلانات وتصاميم ومطبوعات": "Ads, design and print",
    "كل اللي يحتاجه نشاطك عشان يبان قدام الناس، من الكرت لين الاعلان.": "Everything your business needs to be seen, from the card to the ad.",
    "اعلانات وفيديوهات قصيرة": "Ads and short videos",
    "من 149 ريال للفيديو": "From SAR 149 per video",
    "بروشورات": "Brochures",
    "بروشور يعرف بنشاطك وخدماتك، جاهز للطباعة والارسال": "A brochure that presents your business and services, ready to print and send",
    "بنرات": "Banners",
    "للمحل والمعارض وحسابات التواصل": "For the shop, exhibitions and social accounts",
    "كروت": "Cards",
    "كروت العمل وكروت الاكياس والهدايا": "Business cards, bag cards and gift cards",
    "منيو": "Menus",
    "عرض الافتتاح لين 13 يناير: أول صفحة بـ99 ريال وكل صفحة إضافية بـ75 ريال. باركود مجاني مع كل منيو، يمسحه زبونك وينفتح له المنيو في جواله.": "Launch offer until Jan 13: first page SAR 99, each extra page SAR 75. Free QR code with every menu: your customer scans it and the menu opens on their phone.",
    "تصاميم": "Designs",
    "منشورات وستوري وعروض المواسم": "Posts, stories and seasonal offers",
    "سيرة ذاتية": "CV",
    "نكتبها ونرتبها لك عربي وانقليزي": "We write and lay it out for you in Arabic and English",
    "مواقع الكترونية": "Websites",
    "صفحة او موقع كامل لنشاطك": "A page or a full website for your business",
    "قوقل ماب": "Google Maps",
    "صور ووصف وردود على المراجعات، 349 ريال": "Photos, description and replies to reviews, SAR 349",
    "حسابات التواصل": "Social accounts",
    "ترتيب الحساب 299 ريال، والادارة الشهرية بالباقات تحت": "Account cleanup SAR 299. Monthly management is in the packages below",
    "شي ثاني في بالك": "Something else in mind",
    "قل لنا وش تحتاج ونعطيك السعر": "Tell us what you need and we give you the price",
    "اول ثلاث منشورات علينا": "Your first three posts are on us",
    "ارسل لنا اسم نشاطك وحسابك، ونسوي لك ثلاث منشورات مصممة لك انت. تشوفها وتحكم، واذا ما عجبتك خذها هدية.": "Send us your business name and account, and we make three posts designed for you. See them and judge. If you do not like them, keep them as a gift.",
    "الباقات الشهرية لادارة الحسابات": "Monthly account management packages",
    "باقة البداية": "Starter package",
    "ريال بالشهر": "SAR per month",
    "منصة وحدة تختارها": "One platform of your choice",
    "12 تصميم منشور وستوري": "12 post and story designs",
    "4 فيديوهات قصيرة": "4 short videos",
    "كتابة النصوص والهاشتاقات": "Captions and hashtags written for you",
    "رد على التعليقات ايام الاسبوع": "Replies to comments on weekdays",
    "ابي هالباقة": "I want this package",
    "الاكثر طلبا": "Most popular",
    "باقة النمو": "Growth package",
    "منصتين، مثل انستقرام وتيك توك": "Two platforms, such as Instagram and TikTok",
    "20 تصميم منشور وستوري": "20 post and story designs",
    "8 فيديوهات قصيرة": "8 short videos",
    "تقويم محتوى شهري تعتمده قبل النشر": "A monthly content calendar you approve before publishing",
    "رد على التعليقات والرسائل يوميا": "Daily replies to comments and messages",
    "تقرير شهري بالارقام": "A monthly report with the numbers",
    "الباقة الكاملة": "Full package",
    "ثلاث منصات تختارها": "Three platforms of your choice",
    "30 تصميم منشور وستوري": "30 post and story designs",
    "12 فيديو قصير": "12 short videos",
    "رد على مراجعات قوقل ماب": "Replies to Google Maps reviews",
    "تصاميم العروض والمواسم": "Offer and seasonal designs",
    "تقرير شهري ومكالمة متابعة": "A monthly report and a follow-up call",
    "بدون عقد طويل، تقدر توقف اي شهر. ميزانية الاعلانات الممولة اذا تبيها تدفعها انت للمنصة مباشرة. الخصم لما تدفع ثلاث شهور مقدم 10 بالمية.": "No long contract, you can stop any month. If you want paid ads, you pay the ad budget directly to the platform. Pay three months in advance and get 10 percent off.",
    "كيف نشتغل": "How we work",
    "تكلمنا": "You contact us",
    "واتساب او ايميل، وتقول لنا وش تحتاج": "on WhatsApp or email and tell us what you need",
    "نرد عليك بالسعر والمدة": "We reply with the price and the timeline",
    "واضحين قبل اي شي": "clearly, before anything else",
    "نشتغل ونوريك": "We work and show you",
    "وتعدل لين يطلع مثل ما تبي": "and you request changes until it is the way you want",
    "تستلم": "You receive",
    "ملفاتك او نظامك جاهز، ونعلمك عليه": "your files or your system ready, and we show you how to use it",
    "ليش لقطة": "Why Laqta",
    "حنا نفس الفريق اللي يطلع اعلان متجر لقطة كل يوم على تيك توك ويوتيوب وانستقرام، والنشر عندنا ماشي بالاتمته من اوله لاخره. اللي نبيعه لك جربناه على شغلنا اول. ونكتب بالنجدي مثل ما يتكلم زبونك.": "We are the same team that puts out a Laqta Store ad every day on TikTok, YouTube and Instagram, and our publishing runs on automation from start to finish. What we sell you, we tried on our own work first. And we write Arabic the way your customer speaks it.",
    "ابدا معنا واتساب": "Start with us on WhatsApp",
    "لقطة laqtaodd.com": "Laqta laqtaodd.com",
    "، منتجات وخدمات رقمية لكل نشاط ولكل شخص": ", digital products and services for every business and every person",

    /* logistics */
    "لقطة للوجستيات": "Laqta Logistics",
    "الوحدات": "Modules",
    "الشاشات": "Screens",
    "الخطة": "Roadmap",
    "اطلب تجربة": "Request a trial",
    "البرنامج قيد البناء": "Software under construction",
    "برنامج لوجستيات عربي ينبني على شغل شركتك": "Arabic logistics software built around how your company works",
    "نبني نظام يمسك عملاءك ومورديك ومخزونك وفواتيرك في مكان واحد. المرحلة الاولى خمس وحدات، ونشتغل عليها الحين.": "We are building a system that keeps your customers, suppliers, inventory and invoices in one place. Phase one is five modules, and we are working on them now.",
    "وين وصلنا": "Where we are",
    "البرنامج ما نزل للسوق للحين. نبنيه وحدة وحدة، وكل وحدة تتجرب قبل ما ننتقل للي بعدها. اللي تشوفه في هالصفحة خطة المرحلة الاولى، والشاشات المعروضة توضيحية وبياناتها وهمية.": "The software is not on the market yet. We build it one module at a time, and each module is tested before we move to the next. What you see on this page is the phase one plan. The screens shown are illustrations with sample data.",
    "المرحلة الاولى": "Phase one",
    "خمس وحدات نبدا فيها": "Five modules to start with",
    "النواة والصلاحيات": "Core and permissions",
    "حساب لكل شركة ولكل موظف، وكل واحد يشوف اللي يخص شغله بس.": "An account for each company and each employee, and everyone sees only what belongs to their job.",
    "اكسل وواجهة عربية": "Excel and an Arabic interface",
    "ارفع ملفات الاكسل اللي عندك مثل ما هي، وطلع تقاريرك اكسل. الواجهة عربية من اليمين.": "Upload your existing Excel files as they are and export your reports to Excel. The interface is Arabic, right to left.",
    "العملاء والموردين": "Customers and suppliers",
    "سجل واحد لكل عميل ومورد، فيه بياناته وتعاملاته معك.": "One record for each customer and supplier, with their details and their dealings with you.",
    "المخزون والمستودعات": "Inventory and warehouses",
    "تعرف وش عندك وفي اي مستودع واي رف، والداخل والطالع مسجل.": "Know what you have, in which warehouse and on which shelf, with everything coming in and going out recorded.",
    "فوترة زاتكا للشركات": "ZATCA invoicing for companies",
    "فواتير ضريبية بين الشركات. نختبرها في بيئة زاتكا التجريبية قبل ما نسلمها، وما نقول انها معتمدة للحين.": "Business to business tax invoices. We test them in the ZATCA sandbox before delivery, and we do not claim they are certified yet.",
    "مخزونك قدام عينك": "Your inventory in front of you",
    "كل صنف له مستودعه ورفه وكميته. اللي دخل واللي طلع مكتوب باسم الموظف ووقته.": "Every item has its warehouse, shelf and quantity. What came in and what went out is logged with the employee name and the time.",
    "شكل البرنامج من داخل": "What the software looks like inside",
    "هذي شاشة المخزون مثل ما نصممها الحين. كل الاسماء والارقام فيها وهمية، وما هي لشركة حقيقية.": "This is the inventory screen as we are designing it now. All names and numbers in it are sample data and do not belong to a real company.",
    "بيانات وهمية للتوضيح": "Sample data for illustration",
    "الفواتير": "Invoices",
    "المستخدمين": "Users",
    "اصناف مسجلة": "Registered items",
    "مستودعات": "Warehouses",
    "اصناف قاربت تخلص": "Items running low",
    "رمز الصنف": "Item code",
    "الصنف": "Item",
    "المستودع": "Warehouse",
    "الرف": "Shelf",
    "الكمية": "Quantity",
    "الحالة": "Status",
    "كراتين تغليف وسط": "Medium packing cartons",
    "مستودع تجريبي 1": "Sample warehouse 1",
    "متوفر": "In stock",
    "طبليات خشب": "Wooden pallets",
    "شريط لاصق عريض": "Wide adhesive tape",
    "مستودع تجريبي 2": "Sample warehouse 2",
    "قارب يخلص": "Running low",
    "ملصقات شحن": "Shipping labels",
    "خلص": "Out of stock",
    "اكياس حماية": "Protective bags",
    "مستودع تجريبي 3": "Sample warehouse 3",
    "بعد المرحلة الاولى": "After phase one",
    "النظام مرسوم يغطي اللوجستيات من الميناء لباب العميل. هالوحدات ما بدينا فيها، ومواعيدها نعلنها اذا قربت.": "The system is designed to cover logistics from the port to the customer's door. We have not started these modules, and we will announce their dates when they get close.",
    "على الخطة": "Planned",
    "الموانئ": "Ports",
    "الشحن البحري والجوي والبري": "Sea, air and land freight",
    "مستودعات الطرف الثالث": "Third party warehousing, 3PL",
    "الميل الاخير": "Last mile",
    "كيف تمشي التجربة": "How the trial works",
    "تعبي الطلب": "You fill in the request",
    "ست خانات تحت، وتوصلنا على واتساب لقطة.": "Six fields below, and it reaches us on Laqta WhatsApp.",
    "نكلمك ونفهم شغلك": "We call you and understand your work",
    "نسالك عن مستودعاتك وعملاءك وكم واحد بيشتغل على البرنامج.": "We ask about your warehouses, your customers and how many people will use the software.",
    "نضبط النسخة على شركتك": "We set the version up for your company",
    "النواة قيد البناء، ونعدل عليها على حسب شغلك ونتفق معك على موعدها": "The core is under construction. We adjust it to your work and agree on its date with you",
    "الاسعار ما نزلناها للحين. اول ما تعتمد نبلغ فيها كل من طلب تجربة.": "Prices are not published yet. As soon as they are approved, we will inform everyone who requested a trial.",
    "عب بيانات شركتك ونرجع لك على جوالك. الطلب ينفتح في واتساب لقطة برسالة جاهزة، والموقع ما يخزن بياناتك.": "Fill in your company details and we get back to you on your mobile. The request opens in Laqta WhatsApp as a ready message, and this site does not store your data.",
    "واتساب لقطة": "Laqta WhatsApp",
    "الاسم": "Name",
    "الشركة": "Company",
    "النشاط": "Business activity",
    "المدينة": "City",
    "عدد المستخدمين": "Number of users",
    "من 1 الى 5": "1 to 5",
    "من 6 الى 20": "6 to 20",
    "من 21 الى 50": "21 to 50",
    "اكثر من 50": "More than 50",
    "الجوال": "Mobile",
    "ارسل الطلب على واتساب": "Send the request on WhatsApp",
    "طلبك جاهز في واتساب، باقي تضغط ارسال هناك. اذا ما انفتح معك": "Your request is ready in WhatsApp. Just press send there. If it did not open",
    "افتحه من هنا": "open it from here",
    "لقطة للوجستيات، قسم من لقطة": "Laqta Logistics, a division of Laqta",
    "ميناء حاويات وقت الغروب، رافعات وسفينة شحن": "Container port at sunset with cranes and a cargo ship",
    "ممر مستودع بين رفوف عالية مليانة كراتين": "Warehouse aisle between tall shelves full of cartons",
    "شاحنة بيضاء على طريق صحراوي وقت الشروق": "White truck on a desert road at sunrise",
    "مثال: توزيع مواد غذائية": "Example: food distribution",
    "الخصوصية": "Privacy",
    "خصوصية موقع لقطة": "Laqta site privacy",
    "وش يستخدم موقع لقطة من قياس وقوقل ادسنس وروابط العمولة وواتساب، وكيف توقف الكوكيز.": "What laqtaodd.com uses for measurement, Google AdSense, affiliate links and WhatsApp, and how to turn cookies off.",
    "هذي الصفحة توضح وش يستخدم موقع laqtaodd.com فعليا. ما نبيع منتجات بانفسنا.": "This page describes what laqtaodd.com actually uses. We do not sell products ourselves.",
    "قياس قوقل": "Google measurement",
    "صفحات الموقع تحمل Google Analytics 4 بالمعرف G-07QQJRYYED عشان نعرف زيارات الصفحات. صفحة المطاعم ترسل حدث whatsapp_click عند الضغط على واتساب. الصفحة الرئيسية وصفحات المنتجات وصفحة البداية ترسل حدث store_click عند الضغط على رابط متجر او اداة.": "Site pages load Google Analytics 4 with ID G-07QQJRYYED to see page visits. The restaurants page sends a whatsapp_click event when WhatsApp is tapped. The homepage, product pages, and the start page send a store_click event when a store or tool link is tapped.",
    "اعلانات قوقل": "Google Ads",
    "صفحة المطاعم تحمل وسم Google Ads بالمعرف AW-16665474286، وترسل تحويل عند الضغط على واتساب. الصفحة الرئيسية وصفحات المنتجات وصفحة البداية تحمل نفس وسم Google Ads.": "The restaurants page loads the Google Ads tag AW-16665474286 and sends a conversion when WhatsApp is tapped. The homepage, product pages, and the start page load the same Google Ads tag.",
    "قوقل ادسنس": "Google AdSense",
    "الصفحة الرئيسية وصفحة الخدمات وصفحات المنتجات تحمل سكربت Google AdSense للناشر ca-pub-8761761649494128. ملف ads.txt في الموقع يذكر نفس الناشر. صفحة اللوجستيات وصفحة المطاعم وصفحة الخصوصية وصفحة البداية ما تحمل سكربت ادسنس.": "The homepage, services page and product pages load the Google AdSense script for publisher ca-pub-8761761649494128. The site ads.txt file lists the same publisher. The logistics, restaurants, privacy and start pages do not load the AdSense script.",
    "روابط العمولة": "Affiliate links",
    "ازرار الشراء في المتجر توديك لمتاجر ثانية مثل امازون السعودية وgetDigital وRhinokey وMaviGadget. بعض روابط الادوات والمتاجر روابط عمولة. اذا اشتريت من هالروابط قد نكسب نسبة من المتجر، وانت تدفع سعر المتجر.": "Store buy buttons take you to other stores such as Amazon Saudi Arabia, getDigital, Rhinokey and MaviGadget. Some tool and store links are affiliate links. If you buy through those links we may earn a commission from the store, and you pay the store price.",
    "واتساب": "WhatsApp",
    "ازرار التواصل تفتح واتساب على الرقم 966508250801. الرسالة اللي تكتبها هناك توصلنا على واتساب.": "Contact buttons open WhatsApp on +966 50 825 0801. The message you type there reaches us on WhatsApp.",
    "الكوكيز": "Cookies",
    "قوقل قد يحط كوكيز بسبب Analytics وAds وAdSense. الموقع نفسه يحفظ اختيار اللغة في المتصفح باسم laqta-lang.": "Google may set cookies because of Analytics, Ads and AdSense. The site itself stores the language choice in the browser as laqta-lang.",
    "كيف توقف الكوكيز": "How to turn cookies off",
    "تقدر تمنع الكوكيز او تمسحها من اعدادات المتصفح. ولاقاف قياس قوقل تقدر تستخدم اضافة Google Analytics Opt-out. ولاعداد اعلانات قوقل تقدر تفتح اعدادات الاعلانات في حساب قوقل او صفحة adssettings.google.com.": "You can block or delete cookies in your browser settings. To stop Google Analytics measurement you can use the Google Analytics Opt-out add-on. For Google ad settings you can open the ads settings in your Google account or adssettings.google.com.",
    "تواصل": "Contact",
    "للاستفسار عن هالصفحة:": "For questions about this page:",
    "كل المنتجات": "All products",
    "شوف المنتجات": "See the products"
  };

  var ATTRS = ["alt", "placeholder", "aria-label", "title"];
  var textNodes = [], attrNodes = [], arTitle = document.title, btn;

  function pickLang() {
    var u = new URLSearchParams(location.search).get("lang");
    if (u === "en" || u === "ar") return u;
    try { var v = localStorage.getItem("laqta-lang"); if (v) return v; } catch (e) {}
    if (/bot|crawl|spider|slurp|google|bing|yandex/i.test(navigator.userAgent)) return "ar";
    return (navigator.language || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";
  }

  var dirNodes = [], alignNodes = [];

  function collect() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === "SCRIPT" || p === "STYLE") continue;
      var key = n.nodeValue.trim();
      if (EN[key]) textNodes.push({ n: n, ar: n.nodeValue, key: key });
    }
    var els = document.body.querySelectorAll("[alt],[placeholder],[aria-label],[title]");
    for (var i = 0; i < els.length; i++) {
      for (var j = 0; j < ATTRS.length; j++) {
        var v = els[i].getAttribute(ATTRS[j]);
        if (v && EN[v.trim()]) attrNodes.push({ e: els[i], a: ATTRS[j], ar: v });
      }
    }
    var dirs = document.body.querySelectorAll('[dir="rtl"]');
    for (i = 0; i < dirs.length; i++) dirNodes.push(dirs[i]);
    var styled = document.body.querySelectorAll("[style]");
    for (i = 0; i < styled.length; i++) {
      var ta = styled[i].style.textAlign;
      if (ta === "right" || ta === "left") alignNodes.push({ e: styled[i], ar: styled[i].getAttribute("style") });
    }
  }

  function apply(lang) {
    var en = lang === "en", i;
    for (i = 0; i < textNodes.length; i++) {
      var t = textNodes[i];
      if (en) {
        var lead = t.ar.match(/^\s*/)[0], trail = t.ar.match(/\s*$/)[0];
        t.n.nodeValue = (lead ? " " : "") + EN[t.key] + (trail ? " " : "");
      } else t.n.nodeValue = t.ar;
    }
    for (i = 0; i < attrNodes.length; i++) {
      var a = attrNodes[i];
      a.e.setAttribute(a.a, en ? EN[a.ar.trim()] : a.ar);
    }
    document.title = en ? (EN[arTitle.trim()] || arTitle) : arTitle;
    var h = document.documentElement;
    h.lang = en ? "en" : "ar";
    h.dir = en ? "ltr" : "rtl";
    document.body.style.direction = en ? "ltr" : "";
    document.body.style.textAlign = en ? "left" : "";
    for (i = 0; i < dirNodes.length; i++) dirNodes[i].setAttribute("dir", en ? "ltr" : "rtl");
    for (i = 0; i < alignNodes.length; i++) {
      if (en) alignNodes[i].e.style.textAlign = alignNodes[i].e.style.textAlign === "right" ? "left" : alignNodes[i].e.style.textAlign;
      else alignNodes[i].e.setAttribute("style", alignNodes[i].ar);
    }
    if (btn) { btn.textContent = en ? "العربية" : "English"; btn.lang = en ? "ar" : "en"; }
  }

  function setLang(l) {
    try { localStorage.setItem("laqta-lang", l); } catch (e) {}
    try {
      var u = new URL(location.href);
      if (l === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
      history.replaceState(null, "", u);
    } catch (e) {}
    apply(l);
  }

  function addButton() {
    var host = document.querySelector("header nav") || document.querySelector("header .wrap") || document.querySelector("header");
    if (!host) return;
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "langbtn";
    btn.style.cssText = "border:1.5px solid #F5C518;background:#fff;color:#14211F;font:700 14px/1 inherit;border-radius:999px;padding:10px 16px;min-height:44px;cursor:pointer;margin-inline-start:8px";
    btn.addEventListener("click", function () {
      setLang(document.documentElement.lang === "en" ? "ar" : "en");
    });
    host.appendChild(btn);
  }

  function start() {
    collect();
    addButton();
    apply(pickLang());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
