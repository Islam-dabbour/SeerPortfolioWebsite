(function () {
  const translations = {
    en: {
      skip: "Skip to content",
      menu: "Menu",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      navProblem: "Problem",
      navSolution: "Solution",
      navProducts: "Products",
      navAbout: "About",
      navVision: "Vision",
      navValues: "Values",
      navRoadmap: "Roadmap",
      navContact: "Contact",
      viewStatus: "Project status",
      heroPlace: "Aqaba, Jordan",
      slogan: "Environmental measurements to support fishing decisions.",
      heroNote:
        "SEER does not detect fish underwater, guarantee a catch, or decide whether a fish may legally be caught.",
      problemEyebrow: "The problem",
      problemTitle: "Little local data for the next fishing spot",
      problemLead:
        "Fishermen in Aqaba often choose where to fish with little local data about the water in front of them.",
      problemHistory:
        "The figures below are historical data from 2015. They are not current statistics.",
      statHistorical: "Historical, 2015",
      stat1Number: "about 1 in 4",
      stat1Label: "boats returned empty",
      stat2Number: "about 80 of 350+",
      stat2Label: "licensed fishermen fished all year",
      problemSource: "Source: JREDS/GIZ booklet, Local Fish in Aqaba (2015).",
      solutionEyebrow: "The solution",
      solutionTitle: "Measure, match, guide, record",
      solutionLead:
        "SEER aims to support fishermen's decisions with environmental measurements and local knowledge. Temperature and TDS readings can help describe local water conditions. Species suitability guidance is planned, not a completed feature. SEER does not identify fish or determine legal fishing permissions.",
      flowMeasure: "Measure",
      flowMeasureText:
        "The ESP32 prototype measures water temperature and TDS. GPS and maps are planned.",
      flowMatch: "Match",
      flowMatchText:
        "Species suitability assessments are planned. They are not available as a finished tool.",
      flowGuide: "Guide",
      flowGuideText:
        "Practical guidance from measurements and local knowledge is planned. It will not promise a catch.",
      flowRecord: "Record",
      flowRecordText:
        "Catch logging is planned so later work can learn from real trips.",
      demoTitle: "Suitability demo",
      demoNote: "Illustrative demo, not a scientifically validated prediction model",
      demoCopy:
        "Move the sliders to see how temperature and depth change a simple suitability label for two local species. Depth is part of this teaching example. The current prototype measures temperature and TDS, not depth. This is not a forecast, a fish detection tool, or a legal assessment.",
      demoTemp: "Temperature",
      demoDepth: "Depth",
      tempMin: "18°C",
      tempMax: "32°C",
      depthMin: "0 m",
      depthMax: "60 m",
      snapper: "Snapper",
      snapperRange: "24–29°C · 5–30 m",
      mackerel: "Mackerel",
      mackerelRange: "20–26°C · 0–15 m",
      demoLegend:
        "High: temperature and depth both in range. Medium: one of the two is in range. Low: neither is in range.",
      high: "High",
      medium: "Medium",
      low: "Low",
      whyEyebrow: "Why SEER",
      whyTitle: "Built around local water, local knowledge, and practical tools",
      why1Title: "Local measurements",
      why1Text:
        "The prototype is meant to measure conditions in the water being considered, starting with temperature and TDS.",
      why2Title: "Local knowledge",
      why2Text:
        "The project aims to support decisions with environmental measurements and fishermen's experience.",
      why3Title: "Honest limits",
      why3Text:
        "SEER does not detect fish, guarantee a catch, or decide whether fishing is legally permitted.",
      why4Title: "Accessible tools",
      why4Text: "The tools are meant to stay practical for small-scale fishermen.",
      productsEyebrow: "Products",
      productsTitle: "What exists now, and what is planned",
      productsLead:
        "The Smart Sphere prototype and the software foundation already exist. The intended workflow is Measure → Match → Guide → Record. Only measurement is available in the prototype today. Location tools, species guidance, catch logging, and further insights are planned.",
      systemTitle: "How the pieces relate",
      systemNote:
        "This diagram shows the project structure. It is not a photograph of hardware or the application.",
      systemHardware: "Smart Sphere",
      systemHardwareText: "ESP32 prototype · temperature and TDS",
      systemSoftware: "Test web app and backend",
      systemSoftwareText: "API and database foundation",
      systemPlanned: "Field tools",
      systemPlannedText: "GPS, maps, suitability, catch logs",
      statusExisting: "Existing prototype",
      statusSoftware: "Existing software",
      statusPlanned: "Planned",
      product1Title: "Smart Sphere",
      product1Item1: "ESP32-based hardware",
      product1Item2: "Temperature measurement",
      product1Item3: "TDS measurement",
      product2Title: "Software foundation",
      product2Item1: "Test web application",
      product2Item2: "Backend/API and database implementation",
      product3Title: "Planned capabilities",
      product3Item1: "GPS integration",
      product3Item2: "Maps and location-based information",
      product3Item3: "Species suitability assessments",
      product3Item4: "Catch logging",
      product3Item5: "Further data insights",
      aboutEyebrow: "About",
      aboutTitle: "An early-stage marine technology project in Aqaba",
      aboutLead:
        "SEER is an early-stage marine technology project based in Aqaba, Jordan. The work so far is practical and still in development.",
      about1: "The project achieved third place at the Blue Economy Hackathon.",
      about2: "The existing ESP32 prototype measures water temperature and TDS.",
      about3: "A test web application and backend have been developed.",
      about4:
        "GPS, maps, species suitability guidance, and catch logging are planned or in development, not completed.",
      visionEyebrow: "Vision",
      visionTitle: "Data-supported fishing for small-scale fishermen",
      visionText:
        "To make data-supported and responsible fishing accessible to small-scale fishermen across the Red Sea and the wider Gulf region.",
      missionEyebrow: "Mission",
      missionTitle: "Measurements, technology, and local knowledge",
      missionText:
        "To combine marine environmental measurements, technology and local fishing knowledge into practical tools that help fishermen better understand their fishing environments and make informed decisions.",
      valuesEyebrow: "Values",
      valuesTitle: "How SEER wants to work",
      value1: "Respect for experience",
      value1Text:
        "Fishermen already read the sea. SEER should add to that knowledge.",
      value2: "Honesty and scientific integrity",
      value2Text:
        "Show what is measured, what is planned, and never promise a catch.",
      value3: "Affordability and accessibility",
      value3Text:
        "Keep the tools practical and reachable for small-scale fishermen.",
      value4: "Adaptability",
      value4Text:
        "Learn from local conditions, field use, and fishermen's experience.",
      value5: "Marine responsibility",
      value5Text:
        "Better local knowledge should support careful, responsible fishing.",
      roadmapEyebrow: "Roadmap",
      roadmapTitle: "Ongoing work and future targets",
      road1Date: "Jan–Mar 2027 · Ongoing",
      road1Title: "Current setup",
      road1Text:
        "Continue the ESP32 prototype, test web application, and backend. Prepare later field tools. This work is in progress.",
      road2Date: "Apr–Sep 2027 · Future target",
      road2Title: "Pilot target",
      road2Text:
        "A later target is to test planned tools with local fishermen, if the work is ready. This has not been completed.",
      road3Date: "From Oct 2027 · Future target",
      road3Title: "Growth target",
      road3Text:
        "A later target is to extend the same approach to more small-scale fishermen in the Red Sea and wider Gulf region.",
      contactEyebrow: "Contact",
      contactTitle: "Contact SEER",
      contactLead:
        "Use the website, email, or phone number below. Online form submission is not available on this site.",
      contactWebsiteLabel: "Website",
      contactEmailLabel: "Email",
      contactPhoneLabel: "Phone",
      contactNoticeTitle: "No submission form yet",
      contactNoticeText:
        "This website is hosted as a static site and has no configured form service. A message cannot be sent from this page, and no confirmation of delivery will be shown.",
      contactNoticeFollow:
        "To get in touch, use the email address or phone number listed here.",
      footerNote:
        "SEER does not detect fish, guarantee a catch, or determine legal fishing permissions.",
      pageTitle: "SEER — Environmental measurements for fishing decisions",
      pageDescription:
        "SEER is an early-stage marine technology project in Aqaba, Jordan. An ESP32 prototype measures temperature and TDS. Species guidance, GPS, maps, and catch logging are planned.",
      successTitle: "No message sent — SEER",
      successDescription:
        "This page does not confirm a message. Online submission is not available on the SEER site.",
      successHeading: "No message was sent",
      successText:
        "Online message sending is not available on this site. Visiting this page does not mean a message was delivered.",
      successBack: "Back to SEER",
      notFoundTitle: "Page not found — SEER",
      notFoundDescription: "This SEER page could not be found.",
      notFoundHeading: "Page not found",
      notFoundText:
        "This address is not part of the SEER site. Return to the homepage to continue.",
      notFoundBack: "Back to SEER",
      langButton: "العربية",
      langButtonLang: "ar",
      langAria: "Switch language to Arabic",
      tempUnit: "°C",
      depthUnit: " m",
    },
    ar: {
      skip: "تخطَّ إلى المحتوى",
      menu: "القائمة",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
      navProblem: "المشكلة",
      navSolution: "الحل",
      navProducts: "المنتجات",
      navAbout: "من نحن",
      navVision: "الرؤية",
      navValues: "القيم",
      navRoadmap: "خارطة الطريق",
      navContact: "تواصل",
      viewStatus: "حالة المشروع",
      heroPlace: "العقبة، الأردن",
      slogan: "قياسات بيئية لدعم قرارات الصيد.",
      heroNote:
        "SEER لا تكشف الأسماك تحت الماء، ولا تضمن مصيدًا، ولا تقرر ما إذا كان يجوز قانونًا صيد سمكة.",
      problemEyebrow: "المشكلة",
      problemTitle: "بيانات محلية قليلة لاختيار موقع الصيد التالي",
      problemLead:
        "غالبًا ما يختار الصيادون في العقبة مكان الصيد مع بيانات محلية قليلة عن المياه أمامهم.",
      problemHistory:
        "الأرقام أدناه بيانات تاريخية من عام 2015. وهي ليست إحصاءات حالية.",
      statHistorical: "تاريخي، 2015",
      stat1Number: "نحو 1 من كل 4",
      stat1Label: "قوارب عادت فارغة",
      stat2Number: "نحو 80 من أكثر من 350",
      stat2Label: "صيادًا مرخّصًا مارسوا الصيد طوال العام",
      problemSource: "المصدر: كتيّب JREDS/GIZ، الأسماك المحلية في العقبة (2015).",
      solutionEyebrow: "الحل",
      solutionTitle: "قِس، طابِق، وجِّه، سجِّل",
      solutionLead:
        "تهدف SEER إلى دعم قرارات الصيادين بالقياسات البيئية والمعرفة المحلية. يمكن لقراءات الحرارة والمواد الصلبة الذائبة أن تساعد في وصف ظروف المياه المحلية. إرشاد ملاءمة الأنواع مخطط وليس ميزة مكتملة. SEER لا تحدد الأسماك ولا تقرر أذونات الصيد القانونية.",
      flowMeasure: "القياس",
      flowMeasureText:
        "يقيس النموذج الأولي بـ ESP32 حرارة الماء والمواد الصلبة الذائبة. نظام تحديد المواقع والخرائط مخطط.",
      flowMatch: "المطابقة",
      flowMatchText:
        "تقييمات ملاءمة الأنواع مخطط لها. وهي غير متاحة كأداة مكتملة.",
      flowGuide: "التوجيه",
      flowGuideText:
        "الإرشاد العملي من القياسات والمعرفة المحلية مخطط. ولن يعد بمصيد.",
      flowRecord: "التسجيل",
      flowRecordText:
        "تسجيل المصيد مخطط حتى يتعلم العمل لاحقًا من الرحلات الحقيقية.",
      demoTitle: "عرض الملاءمة",
      demoNote: "عرض توضيحي، وليس نموذج تنبؤ متحققًا علميًا",
      demoCopy:
        "حرّك المنزلقين لترى كيف تغيّر الحرارة والعمق تصنيف الملاءمة لنوعين محليين. العمق جزء من هذا المثال التعليمي. النموذج الأولي الحالي يقيس الحرارة والمواد الصلبة الذائبة، وليس العمق. هذا ليس توقعًا ولا أداة لكشف الأسماك ولا تقييمًا قانونيًا.",
      demoTemp: "درجة الحرارة",
      demoDepth: "العمق",
      tempMin: "18°C",
      tempMax: "32°C",
      depthMin: "0 m",
      depthMax: "60 m",
      snapper: "النهاش",
      snapperRange: "24–29°C · 5–30 m",
      mackerel: "الماكريل",
      mackerelRange: "20–26°C · 0–15 m",
      demoLegend:
        "مرتفع: الحرارة والعمق كلاهما ضمن النطاق. متوسط: أحدهما ضمن النطاق. منخفض: لا هذا ولا ذاك.",
      high: "مرتفع",
      medium: "متوسط",
      low: "منخفض",
      whyEyebrow: "لماذا SEER",
      whyTitle: "مصمم حول المياه المحلية والمعرفة المحلية والأدوات العملية",
      why1Title: "قياسات محلية",
      why1Text:
        "النموذج الأولي مقصود لقياس ظروف المياه قيد النظر، بدءًا بالحرارة والمواد الصلبة الذائبة.",
      why2Title: "معرفة محلية",
      why2Text:
        "يهدف المشروع إلى دعم القرارات بالقياسات البيئية وخبرة الصيادين.",
      why3Title: "حدود واضحة",
      why3Text:
        "SEER لا تكشف الأسماك، ولا تضمن مصيدًا، ولا تقرر ما إذا كان الصيد مسموحًا قانونًا.",
      why4Title: "أدوات ميسّرة",
      why4Text: "الأدوات مقصودة لتبقى عملية لصغار الصيادين.",
      productsEyebrow: "المنتجات",
      productsTitle: "ما هو موجود الآن، وما هو مخطط",
      productsLead:
        "النموذج الأولي للكرة الذكية والأساس البرمجي موجودان بالفعل. سير العمل المقصود هو: قِس، طابِق، وجِّه، سجِّل. القياس وحده متاح في النموذج الأولي اليوم. أدوات الموقع وإرشاد الأنواع وتسجيل المصيد والمزيد من الرؤى مخطط لها.",
      systemTitle: "كيف ترتبط الأجزاء",
      systemNote:
        "يوضح هذا المخطط بنية المشروع. وهو ليس صورة للأجهزة أو التطبيق.",
      systemHardware: "الكرة الذكية",
      systemHardwareText: "نموذج ESP32 الأولي · الحرارة والمواد الصلبة الذائبة",
      systemSoftware: "تطبيق ويب تجريبي وخلفية",
      systemSoftwareText: "أساس واجهة برمجية وقاعدة بيانات",
      systemPlanned: "أدوات ميدانية",
      systemPlannedText: "تحديد المواقع والخرائط والملاءمة وسجلات المصيد",
      statusExisting: "نموذج أولي موجود",
      statusSoftware: "برمجيات موجودة",
      statusPlanned: "مخطط",
      product1Title: "الكرة الذكية",
      product1Item1: "أجهزة قائمة على ESP32",
      product1Item2: "قياس الحرارة",
      product1Item3: "قياس المواد الصلبة الذائبة",
      product2Title: "الأساس البرمجي",
      product2Item1: "تطبيق ويب تجريبي",
      product2Item2: "تنفيذ خلفية وواجهة برمجية وقاعدة بيانات",
      product3Title: "قدرات مخطط لها",
      product3Item1: "دمج نظام تحديد المواقع",
      product3Item2: "خرائط ومعلومات مرتبطة بالموقع",
      product3Item3: "تقييمات ملاءمة الأنواع",
      product3Item4: "تسجيل المصيد",
      product3Item5: "مزيد من رؤى البيانات",
      aboutEyebrow: "من نحن",
      aboutTitle: "مشروع تقنية بحرية في مرحلة مبكرة في العقبة",
      aboutLead:
        "SEER مشروع تقنية بحرية في مرحلة مبكرة ومقره العقبة في الأردن. العمل حتى الآن عملي ولا يزال قيد التطوير.",
      about1: "حقق المشروع المركز الثالث في هاكاثون الاقتصاد الأزرق.",
      about2: "النموذج الأولي الحالي بـ ESP32 يقيس حرارة الماء والمواد الصلبة الذائبة.",
      about3: "تم تطوير تطبيق ويب تجريبي وخلفية.",
      about4:
        "نظام تحديد المواقع والخرائط وإرشاد ملاءمة الأنواع وتسجيل المصيد مخطط لها أو قيد التطوير، وليست مكتملة.",
      visionEyebrow: "الرؤية",
      visionTitle: "صيد مدعوم بالبيانات لصغار الصيادين",
      visionText:
        "جعل الصيد المدعوم بالبيانات والمسؤول متاحًا لصغار الصيادين في البحر الأحمر ومنطقة الخليج الأوسع.",
      missionEyebrow: "الرسالة",
      missionTitle: "قياسات وتقنية ومعرفة محلية",
      missionText:
        "الجمع بين القياسات البيئية البحرية والتقنية ومعرفة الصيد المحلية في أدوات عملية تساعد الصيادين على فهم بيئات صيدهم بشكل أفضل واتخاذ قرارات مستنيرة.",
      valuesEyebrow: "القيم",
      valuesTitle: "كيف تريد SEER أن تعمل",
      value1: "احترام الخبرة",
      value1Text: "الصيادون يقرأون البحر أصلًا. على SEER أن تضيف إلى تلك المعرفة.",
      value2: "الصدق والنزاهة العلمية",
      value2Text: "إظهار ما يُقاس وما هو مخطط، وعدم الوعد بمصيد أبدًا.",
      value3: "التكلفة الميسورة وإمكانية الوصول",
      value3Text: "إبقاء الأدوات عملية وفي متناول صغار الصيادين.",
      value4: "القدرة على التكيف",
      value4Text: "التعلم من الظروف المحلية والاستخدام الميداني وخبرة الصيادين.",
      value5: "المسؤولية البحرية",
      value5Text: "المعرفة المحلية الأفضل ينبغي أن تدعم صيدًا حذرًا ومسؤولًا.",
      roadmapEyebrow: "خارطة الطريق",
      roadmapTitle: "عمل جارٍ وأهداف مستقبلية",
      road1Date: "يناير–مارس 2027 · جارٍ",
      road1Title: "التجهيز الحالي",
      road1Text:
        "مواصلة نموذج ESP32 الأولي وتطبيق الويب التجريبي والخلفية. تجهيز أدوات ميدانية لاحقة. هذا العمل قيد التنفيذ.",
      road2Date: "أبريل–سبتمبر 2027 · هدف مستقبلي",
      road2Title: "هدف التجربة",
      road2Text:
        "الهدف اللاحق هو اختبار الأدوات المخطط لها مع الصيادين المحليين إذا كان العمل جاهزًا. هذا لم يكتمل.",
      road3Date: "من أكتوبر 2027 · هدف مستقبلي",
      road3Title: "هدف النمو",
      road3Text:
        "الهدف اللاحق هو توسيع النهج نفسه ليشمل مزيدًا من صغار الصيادين في البحر الأحمر ومنطقة الخليج الأوسع.",
      contactEyebrow: "تواصل",
      contactTitle: "تواصل مع SEER",
      contactLead:
        "استخدم الموقع أو البريد الإلكتروني أو رقم الهاتف أدناه. إرسال النموذج عبر الإنترنت غير متاح على هذا الموقع.",
      contactWebsiteLabel: "الموقع",
      contactEmailLabel: "البريد الإلكتروني",
      contactPhoneLabel: "الهاتف",
      contactNoticeTitle: "لا يوجد نموذج إرسال بعد",
      contactNoticeText:
        "هذا الموقع مستضاف كموقع ثابت وليس لديه خدمة نماذج مهيأة. لا يمكن إرسال رسالة من هذه الصفحة، ولن تظهر أي تأكيد بالتسليم.",
      contactNoticeFollow:
        "للتواصل، استخدم البريد الإلكتروني أو رقم الهاتف المذكورين هنا.",
      footerNote:
        "SEER لا تكشف الأسماك، ولا تضمن مصيدًا، ولا تحدد أذونات الصيد القانونية.",
      pageTitle: "SEER — قياسات بيئية لقرارات الصيد",
      pageDescription:
        "SEER مشروع تقنية بحرية في مرحلة مبكرة في العقبة، الأردن. نموذج ESP32 الأولي يقيس الحرارة والمواد الصلبة الذائبة. إرشاد الأنواع وتحديد المواقع والخرائط وتسجيل المصيد مخطط لها.",
      successTitle: "لم تُرسل رسالة — SEER",
      successDescription:
        "هذه الصفحة لا تؤكد إرسال رسالة. الإرسال عبر الإنترنت غير متاح على موقع SEER.",
      successHeading: "لم تُرسل أي رسالة",
      successText:
        "إرسال الرسائل عبر الإنترنت غير متاح على هذا الموقع. زيارة هذه الصفحة لا تعني أن رسالة قد سُلّمت.",
      successBack: "العودة إلى SEER",
      notFoundTitle: "الصفحة غير موجودة — SEER",
      notFoundDescription: "تعذر العثور على صفحة SEER هذه.",
      notFoundHeading: "الصفحة غير موجودة",
      notFoundText:
        "هذا العنوان ليس جزءًا من موقع SEER. عد إلى الصفحة الرئيسية للمتابعة.",
      notFoundBack: "العودة إلى SEER",
      langButton: "English",
      langButtonLang: "en",
      langAria: "التبديل إلى الإنجليزية",
      tempUnit: "°C",
      depthUnit: " m",
    },
  };

  const species = {
    snapper: { temp: [24, 29], depth: [5, 30] },
    mackerel: { temp: [20, 26], depth: [0, 15] },
  };

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#nav-menu");
  const langToggle = document.querySelector("#lang-toggle");
  const tempSlider = document.querySelector("#temp-slider");
  const depthSlider = document.querySelector("#depth-slider");
  const tempValue = document.querySelector("#temp-value");
  const depthValue = document.querySelector("#depth-value");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const page = document.body.getAttribute("data-page") || "home";

  let currentLang = "en";

  function inRange(value, range) {
    return value >= range[0] && value <= range[1];
  }

  function suitabilityFor(temp, depth, profile) {
    const tempOk = inRange(temp, profile.temp);
    const depthOk = inRange(depth, profile.depth);
    if (tempOk && depthOk) return "high";
    if (tempOk || depthOk) return "medium";
    return "low";
  }

  function pageMeta(dict) {
    if (page === "success") {
      return { title: dict.successTitle, description: dict.successDescription };
    }
    if (page === "notfound") {
      return { title: dict.notFoundTitle, description: dict.notFoundDescription };
    }
    return { title: dict.pageTitle, description: dict.pageDescription };
  }

  function applyTranslations(lang) {
    const dict = translations[lang];
    const metaCopy = pageMeta(dict);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = metaCopy.title;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", metaCopy.description);

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });

    if (navToggle) {
      const open = navMenu && navMenu.classList.contains("is-open");
      navToggle.setAttribute("aria-label", open ? dict.menuClose : dict.menuOpen);
    }

    if (langToggle) {
      langToggle.textContent = dict.langButton;
      langToggle.lang = dict.langButtonLang;
      langToggle.setAttribute("aria-pressed", lang === "ar" ? "true" : "false");
      langToggle.setAttribute("aria-label", dict.langAria);
    }

    currentLang = lang;
    updateDemo();
    closeMenu();
  }

  function setLanguage(lang) {
    applyTranslations(lang);
    try {
      localStorage.setItem("seer-lang", lang);
    } catch (error) {
      /* Storage can be unavailable; language still switches for this visit. */
    }
  }

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", translations[currentLang].menuOpen);
  }

  function openMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", translations[currentLang].menuClose);
  }

  function updateDemo() {
    if (!tempSlider || !depthSlider) return;
    const dict = translations[currentLang];
    const temp = Number(tempSlider.value);
    const depth = Number(depthSlider.value);

    tempValue.textContent = temp + dict.tempUnit;
    depthValue.textContent = depth + dict.depthUnit;
    tempSlider.setAttribute("aria-valuetext", temp + dict.tempUnit);
    depthSlider.setAttribute("aria-valuetext", depth + dict.depthUnit);

    ["snapper", "mackerel"].forEach(function (name) {
      const level = suitabilityFor(temp, depth, species[name]);
      const label = document.querySelector("#" + name + "-suitability");
      if (!label) return;
      label.dataset.level = level;
      label.textContent = dict[level];
    });
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      if (navMenu.classList.contains("is-open")) closeMenu();
      else openMenu();
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (header && !header.contains(event.target)) closeMenu();
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      setLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  if (tempSlider && depthSlider) {
    tempSlider.addEventListener("input", updateDemo);
    depthSlider.addEventListener("input", updateDemo);
  }

  const skipLink = document.querySelector(".skip-link");
  const main = document.querySelector("#main");
  if (skipLink && main) {
    skipLink.addEventListener("click", function () {
      main.focus();
    });
  }

  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("seer-lang") || "en";
  } catch (error) {
    savedLang = "en";
  }
  if (savedLang !== "ar") savedLang = "en";

  applyTranslations(savedLang);
  initReveal();
})();
