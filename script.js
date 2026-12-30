(function () {
  const translations = {
    en: {
      skip: "Skip to content",
      menu: "Menu",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      navProblem: "Problem",
      navSolution: "Solution",
      navWhy: "Why SEER",
      navProducts: "Products",
      navAbout: "About",
      navRoadmap: "Roadmap",
      navContact: "Contact",
      joinPilot: "Join the pilot",
      heroPlace: "Aqaba, Jordan",
      slogan: "Fishermen can't see underwater, but they can SEER.",
      problemEyebrow: "The problem",
      problemTitle: "Little local data for the next fishing spot",
      problemLead:
        "Fishermen in Aqaba often choose where to fish with little local data about the water in front of them.",
      stat1Number: "about 1 in 4",
      stat1Label: "boats returned empty",
      stat2Number: "about 80 of 350+",
      stat2Label: "licensed fishermen fished all year",
      problemSource: "Source: JREDS/GIZ booklet, Local Fish in Aqaba (2015).",
      solutionEyebrow: "The solution",
      solutionTitle: "Measure, match, guide, record",
      solutionLead:
        "A sensor sphere and app compare sea conditions and catch records to show high, medium, or low suitability. SEER does not promise a catch.",
      flowMeasure: "Measure",
      flowMeasureText: "Read local sea conditions from the boat.",
      flowMatch: "Match",
      flowMatchText:
        "Compare those readings with catch records and local species.",
      flowGuide: "Guide",
      flowGuideText: "Show high, medium, or low suitability for the day.",
      flowRecord: "Record",
      flowRecordText:
        "Save the trip so later advice can learn from real catches.",
      demoTitle: "Suitability demo",
      demoNote: "Illustrative demo, not real predictions",
      demoCopy:
        "Move the sliders to see how temperature and depth change a simple suitability label for two local species. This is a teaching example, not a forecast.",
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
      whyTitle: "Built around the boat, the catch, and the cost",
      why1Title: "Boat-level readings",
      why1Text:
        "Conditions are measured where the fisherman actually works, not only from distant averages.",
      why2Title: "Local Aqaba species",
      why2Text:
        "Guidance is framed around species fishermen in Aqaba already know and target.",
      why3Title: "Learning from catches",
      why3Text:
        "Catch records help the advice stay tied to what fishermen actually bring back.",
      why4Title: "Affordable",
      why4Text: "The tools are meant to stay within reach of small fishing boats.",
      productsEyebrow: "Products",
      productsTitle: "Three pieces of one daily picture",
      statusDev: "In development",
      statusPlanned: "Planned",
      product1Title: "Smart Sphere",
      product1Text: "A sensor sphere for boat-level sea readings.",
      product2Title: "SEER app",
      product2Text:
        "An app that turns readings and catch records into simple suitability guidance.",
      product3Title: "Data insights",
      product3Text: "A later view of recorded conditions and catches.",
      aboutEyebrow: "About",
      aboutTitle: "Started in Aqaba, with fishermen and a prototype",
      aboutLead:
        "SEER is a startup from Aqaba, Jordan. The work so far is early, practical, and close to the people who fish these waters.",
      about1: "Founded at the Blue Economy Hackathon, where the team placed 3rd.",
      about2: "Shaped by interviews with fishermen and experts.",
      about3: "An ESP32 prototype measures temperature and dissolved solids.",
      about4: "A test web app explores how guidance could be shown.",
      visionEyebrow: "Vision",
      visionTitle: "Know the water before fishing",
      visionText:
        "Every small fisherman in the Red Sea knows the water before fishing.",
      missionEyebrow: "Mission",
      missionTitle: "Simple daily advice",
      missionText:
        "Turn sea readings and fishermen's experience into simple daily advice.",
      valuesEyebrow: "Values",
      valuesTitle: "How SEER wants to work",
      value1: "Respect experience",
      value1Text:
        "Fishermen already read the sea. SEER should add to that knowledge.",
      value2: "Honesty",
      value2Text: "Show suitability clearly, and never promise a catch.",
      value3: "Affordability",
      value3Text: "Keep the tools practical for small boats.",
      value4: "Care for the sea",
      value4Text: "Better local knowledge should support careful fishing.",
      roadmapEyebrow: "Roadmap",
      roadmapTitle: "From setup to growth",
      road1Date: "Jan–Mar 2027",
      road1Title: "Setup",
      road1Text: "Prepare the sphere, app, and pilot with local fishermen.",
      road2Date: "Apr–Sep 2027",
      road2Title: "Launch",
      road2Text: "Run the pilot and learn from daily use on the water.",
      road3Date: "From Oct 2027",
      road3Title: "Growth",
      road3Text:
        "Extend the same approach to more small fishermen in the Red Sea.",
      contactEyebrow: "Contact",
      contactTitle: "Join the pilot or write to us",
      contactLead:
        "Tell us who you are and how you would like to take part. Placeholders below will be replaced with real contact details.",
      contactEmailLabel: "Email",
      contactPhoneLabel: "Phone",
      contactSocialLabel: "Social",
      formName: "Name",
      formEmail: "Email",
      formMessage: "Message",
      formSend: "Send message",
      footerNote: "Suitability guidance is not a promise of a catch.",
      pageTitle: "SEER — Fishermen can't see underwater, but they can SEER",
      pageDescription:
        "SEER is an Aqaba startup helping small fishermen read local sea conditions. Sensor sphere, app, and daily suitability guidance — without promising a catch.",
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
      navWhy: "لماذا SEER",
      navProducts: "المنتجات",
      navAbout: "من نحن",
      navRoadmap: "خارطة الطريق",
      navContact: "تواصل",
      joinPilot: "انضم إلى التجربة",
      heroPlace: "العقبة، الأردن",
      slogan: "الصيادون لا يرون ما تحت الماء، لكنهم يستطيعون SEER.",
      problemEyebrow: "المشكلة",
      problemTitle: "بيانات محلية قليلة لاختيار موقع الصيد التالي",
      problemLead:
        "غالبًا ما يختار الصيادون في العقبة مكان الصيد مع بيانات محلية قليلة عن المياه أمامهم.",
      stat1Number: "نحو 1 من كل 4",
      stat1Label: "قوارب عادت فارغة",
      stat2Number: "نحو 80 من أكثر من 350",
      stat2Label: "صيادًا مرخّصًا مارسوا الصيد طوال العام",
      problemSource: "المصدر: كتيّب JREDS/GIZ، الأسماك المحلية في العقبة (2015).",
      solutionEyebrow: "الحل",
      solutionTitle: "قِس، طابِق، وجِّه، سجِّل",
      solutionLead:
        "تقارن كرة الاستشعار والتطبيق ظروف البحر وسجلات المصيد لإظهار ملاءمة مرتفعة أو متوسطة أو منخفضة. SEER لا يعد بمصيد.",
      flowMeasure: "القياس",
      flowMeasureText: "قراءة ظروف البحر المحلية من القارب.",
      flowMatch: "المطابقة",
      flowMatchText: "مقارنة تلك القراءات بسجلات المصيد والأنواع المحلية.",
      flowGuide: "التوجيه",
      flowGuideText: "إظهار ملاءمة مرتفعة أو متوسطة أو منخفضة لذلك اليوم.",
      flowRecord: "التسجيل",
      flowRecordText: "حفظ الرحلة حتى تتعلم النصيحة لاحقًا من المصيد الحقيقي.",
      demoTitle: "عرض الملاءمة",
      demoNote: "عرض توضيحي، وليس تنبؤات حقيقية",
      demoCopy:
        "حرّك المنزلقين لترى كيف تغيّر الحرارة والعمق تصنيف الملاءمة لنوعين محليين. هذا مثال تعليمي وليس توقعًا.",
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
      whyTitle: "مصمم حول القارب والمصيد والتكلفة",
      why1Title: "قراءات على مستوى القارب",
      why1Text:
        "تُقاس الظروف حيث يعمل الصياد فعلًا، وليس فقط من متوسطات بعيدة.",
      why2Title: "أنواع العقبة المحلية",
      why2Text:
        "تُصاغ النصيحة حول أنواع يعرفها صيادو العقبة ويستهدفونها أصلًا.",
      why3Title: "التعلّم من المصيد",
      why3Text: "تساعد سجلات المصيد على إبقاء النصيحة مرتبطة بما يعود به الصيادون.",
      why4Title: "تكلفة ميسورة",
      why4Text: "الأدوات مقصودة لتبقى في متناول قوارب الصيد الصغيرة.",
      productsEyebrow: "المنتجات",
      productsTitle: "ثلاث قطع لصورة يومية واحدة",
      statusDev: "قيد التطوير",
      statusPlanned: "مخطط",
      product1Title: "الكرة الذكية",
      product1Text: "كرة استشعار لقراءات البحر على مستوى القارب.",
      product2Title: "تطبيق SEER",
      product2Text:
        "تطبيق يحوّل القراءات وسجلات المصيد إلى إرشاد بسيط عن الملاءمة.",
      product3Title: "رؤى البيانات",
      product3Text: "عرض لاحق للظروف والمصيد المسجَّلين.",
      aboutEyebrow: "من نحن",
      aboutTitle: "بدأت في العقبة، مع الصيادين ونموذج أولي",
      aboutLead:
        "SEER شركة ناشئة من العقبة في الأردن. العمل حتى الآن مبكر وعملي وقريب من الذين يصطادون في هذه المياه.",
      about1: "تأسست في هاكاثون الاقتصاد الأزرق، حيث حلّ الفريق في المركز الثالث.",
      about2: "تشكّلت من خلال مقابلات مع صيادين وخبراء.",
      about3: "نموذج أولي بـ ESP32 يقيس الحرارة والمواد الصلبة الذائبة.",
      about4: "تطبيق ويب تجريبي يستكشف كيف يمكن عرض الإرشاد.",
      visionEyebrow: "الرؤية",
      visionTitle: "معرفة المياه قبل الصيد",
      visionText: "كل صياد صغير في البحر الأحمر يعرف المياه قبل الصيد.",
      missionEyebrow: "الرسالة",
      missionTitle: "نصيحة يومية بسيطة",
      missionText:
        "تحويل قراءات البحر وخبرة الصيادين إلى نصيحة يومية بسيطة.",
      valuesEyebrow: "القيم",
      valuesTitle: "كيف تريد SEER أن تعمل",
      value1: "احترام الخبرة",
      value1Text: "الصيادون يقرأون البحر أصلًا. على SEER أن تضيف إلى تلك المعرفة.",
      value2: "الصدق",
      value2Text: "إظهار الملاءمة بوضوح، وعدم الوعد بمصيد أبدًا.",
      value3: "التكلفة الميسورة",
      value3Text: "إبقاء الأدوات عملية للقوارب الصغيرة.",
      value4: "العناية بالبحر",
      value4Text: "المعرفة المحلية الأفضل ينبغي أن تدعم صيدًا حذرًا.",
      roadmapEyebrow: "خارطة الطريق",
      roadmapTitle: "من التأسيس إلى النمو",
      road1Date: "يناير–مارس 2027",
      road1Title: "التأسيس",
      road1Text: "تجهيز الكرة والتطبيق والتجربة مع الصيادين المحليين.",
      road2Date: "أبريل–سبتمبر 2027",
      road2Title: "الإطلاق",
      road2Text: "تشغيل التجربة والتعلّم من الاستخدام اليومي على الماء.",
      road3Date: "من أكتوبر 2027",
      road3Title: "النمو",
      road3Text: "توسيع النهج نفسه ليشمل مزيدًا من الصيادين الصغار في البحر الأحمر.",
      contactEyebrow: "تواصل",
      contactTitle: "انضم إلى التجربة أو راسلنا",
      contactLead:
        "أخبرنا من أنت وكيف تود المشاركة. العناصر بين قوسين أدناه ستُستبدل ببيانات تواصل حقيقية.",
      contactEmailLabel: "البريد الإلكتروني",
      contactPhoneLabel: "الهاتف",
      contactSocialLabel: "وسائل التواصل",
      formName: "الاسم",
      formEmail: "البريد الإلكتروني",
      formMessage: "الرسالة",
      formSend: "إرسال الرسالة",
      footerNote: "إرشاد الملاءمة ليس وعدًا بمصيد.",
      pageTitle: "SEER — الصيادون لا يرون ما تحت الماء، لكنهم يستطيعون SEER",
      pageDescription:
        "SEER شركة ناشئة من العقبة تساعد صغار الصيادين على قراءة ظروف البحر المحلية. كرة استشعار وتطبيق وإرشاد يومي عن الملاءمة دون وعد بمصيد.",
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

  function applyTranslations(lang) {
    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.pageDescription);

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
      if (!header.contains(event.target)) closeMenu();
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
