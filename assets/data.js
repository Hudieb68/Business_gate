/* بيانات الخدمات والحالات — مصدر واحد تستخدمه كل الصفحات */
window.BG_DATA = {
  services: [
    {
      id: "company-formation", icon: "building",
      ar: { t: "تأسيس الشركات", s: "من اختيار نوع الكيان حتى استلام السجل التجاري.",
        d: "نحدد معك الشكل القانوني الأنسب لنشاطك وعدد الشركاء، نجهّز عقد التأسيس، ونتابع المعاملة مع الجهات المختصة حتى صدور السجل التجاري والرخصة.",
        q: "نوع الشركة المراد تأسيسها" },
      en: { t: "Company formation", s: "From choosing the entity type to receiving your CR.",
        d: "We help you pick the right legal form for your activity and partners, prepare the articles of association, and follow the file with the authorities until your commercial registration and licence are issued.",
        q: "Type of company" },
      subs: [
        ["llc", "شركة ذات مسؤولية محدودة (W.L.L / L.L.C)", "Limited Liability Company (W.L.L / L.L.C)"],
        ["one-person", "شركة الشخص الواحد", "Single Person Company"],
        ["foreign-branch", "فرع شركة أجنبية", "Foreign Company Branch"],
        ["free-zone", "شركة في المناطق الحرة (QFZ / QFC)", "Free Zone Entity (QFZ / QFC)"],
        ["holding", "شركة قابضة", "Holding Company"],
        ["sole-proprietorship", "مؤسسة فردية", "Sole Proprietorship"],
        ["other-comp", "نوع آخر / غير محدد بعد", "Other / Not decided yet"]
      ]
    },
    {
      id: "investment-evaluation", icon: "chart",
      ar: { t: "التقييم الاستثماري", s: "اعرف قيمة الفرصة ومخاطرها قبل أن تدفع.",
        d: "فحص مالي وقانوني للشركة أو المشروع قبل الشراء أو الدخول كشريك، مع تقرير يوضح القيمة العادلة والمخاطر ومؤشرات الربحية.",
        q: "مجال التقييم" },
      en: { t: "Investment evaluation", s: "Know the value and the risk before you commit.",
        d: "Financial and legal review of a company or project before you buy in or partner, with a report on fair value, risks and profitability indicators.",
        q: "Evaluation scope" },
      subs: [
        ["due-diligence", "فحص نافي للجهالة (Due Diligence)", "Financial & Legal Due Diligence"],
        ["risk-assessment", "تقييم مخاطر الاستثمار", "Investment Risk Assessment"],
        ["company-valuation", "تقييم القيمة العادلة للشركة", "Company Fair Valuation"],
        ["asset-evaluation", "تقييم الأصول والمشاريع", "Assets & Projects Valuation"],
        ["other-eval", "استشارة تقييم أخرى", "Other valuation service"]
      ]
    },
    {
      id: "legal-registration", icon: "scale",
      ar: { t: "التسجيل القانوني والتراخيص", s: "عقود، سجلات، تراخيص وعلامات تجارية.",
        d: "صياغة العقود وتعديل عقد التأسيس، استخراج وتجديد السجل التجاري والرخصة البلدية، توثيق عقود الإيجار، وتسجيل العلامة التجارية.",
        q: "نوع الإجراء القانوني" },
      en: { t: "Legal & licensing", s: "Contracts, registrations, licences and trademarks.",
        d: "Contract drafting and MOA amendments, issuing and renewing the commercial registration and municipal licence, lease attestation, and trademark registration.",
        q: "Type of procedure" },
      subs: [
        ["contract-drafting", "صياغة ومراجعة العقود وتعديل عقد التأسيس", "Contract Drafting & MOA Amendment"],
        ["cr-licensing", "استخراج/تجديد السجل التجاري والترخيص البلدي", "Commercial Registration & Municipal Licence"],
        ["lease-attestation", "توثيق عقود إيجار المكاتب", "Office Lease Attestation"],
        ["trademark-brand", "تسجيل العلامات التجارية والملكية الفكرية", "Trademark & Intellectual Property"],
        ["other-legal", "إجراء قانوني آخر", "Other legal procedure"]
      ]
    },
    {
      id: "feasibility-study", icon: "study",
      ar: { t: "دراسة الجدوى الاقتصادية", s: "أرقام واضحة تساعدك تقرر: تبدأ أو لا.",
        d: "دراسة السوق والمنافسين، تقدير التكاليف والإيرادات، ونموذج مالي يبيّن متى يسترد المشروع رأس ماله. مناسبة للتمويل البنكي وعرضها على الشركاء.",
        q: "نوع الدراسة" },
      en: { t: "Feasibility studies", s: "Clear numbers to help you decide.",
        d: "Market and competitor research, cost and revenue estimates, and a financial model showing the payback period. Suitable for bank financing and partners.",
        q: "Study type" },
      subs: [
        ["full-feasibility", "دراسة جدوى اقتصادية متكاملة", "Comprehensive Feasibility Study"],
        ["market-research", "دراسة وتحليل السوق والمنافسين", "Market & Competitor Analysis"],
        ["business-plan", "إعداد خطة عمل (Business Plan)", "Business Plan"],
        ["financial-model", "النموذج المالي فقط", "Financial Model Only"],
        ["other-feasibility", "دراسة خاصة أخرى", "Custom study"]
      ]
    },
    {
      id: "financial-consulting", icon: "wallet",
      ar: { t: "استشارات مالية وإدارية", s: "ضبط المصاريف والهيكل قبل أن يكبر الخلل.",
        d: "موازنات وتخطيط مالي، إعادة هيكلة الإدارة والأقسام، خفض تكاليف التشغيل، وأنظمة حوكمة تحدد الصلاحيات والمسؤوليات.",
        q: "مجال الاستشارة" },
      en: { t: "Financial & management advisory", s: "Fix costs and structure before problems grow.",
        d: "Budgeting and financial planning, organisational restructuring, operating-cost reduction, and governance frameworks that define authority and responsibility.",
        q: "Advisory area" },
      subs: [
        ["restructuring", "إعادة الهيكلة الإدارية والمالية", "Administrative & Financial Restructuring"],
        ["budgeting-planning", "التخطيط المالي والموازنات", "Financial Planning & Budgeting"],
        ["operational-efficiency", "تحسين كفاءة التشغيل وتقليل التكاليف", "Operational Efficiency & Cost Reduction"],
        ["governance", "الحوكمة والتنظيم", "Corporate Governance"],
        ["other-financial", "استشارة مالية/إدارية أخرى", "Other advisory"]
      ]
    },
    {
      id: "talent-management", icon: "people",
      ar: { t: "التوظيف واستقطاب الكفاءات", s: "الشخص المناسب في المكان المناسب.",
        d: "البحث عن الموظفين والقيادات التنفيذية، تقييم الفريق الحالي، وبناء الهيكل التنظيمي وسياسات الموارد البشرية.",
        q: "مجال التوظيف" },
      en: { t: "Talent & recruitment", s: "The right people in the right roles.",
        d: "Sourcing staff and executives, assessing your current team, and building the organisational structure and HR policies.",
        q: "Recruitment area" },
      subs: [
        ["executive-search", "توظيف الكفاءات والقيادات التنفيذية", "Executive & Talent Acquisition"],
        ["skills-assessment", "تقييم وتطوير الكادر الوظيفي", "Workforce Assessment & Development"],
        ["hr-structuring", "الهياكل التنظيمية وسياسات التوظيف", "Org Structure & HR Policies"],
        ["hr-advisory", "استشارات الموارد البشرية (HR)", "HR Advisory"],
        ["other-talent", "خدمة توظيف أخرى", "Other talent service"]
      ]
    },
    {
      id: "business-growth", icon: "globe",
      ar: { t: "دعم نمو الأعمال والاستثمار", s: "توسّع داخل قطر وخارجها بخطوات محسوبة.",
        d: "خطط التوسع وفتح فروع جديدة، البحث عن شركاء ومستثمرين، حلول الامتياز التجاري (Franchise)، واستشارات شهرية مستمرة.",
        q: "نوع الدعم" },
      en: { t: "Business growth support", s: "Expand in Qatar and abroad, step by step.",
        d: "Expansion plans and new branches, partner and investor matchmaking, franchising solutions, and ongoing monthly advisory.",
        q: "Support type" },
      subs: [
        ["expansion-strategy", "التوسع والتطوير الاستثماري", "Expansion & Scale-up"],
        ["matchmaking", "البحث عن شركاء ومستثمرين", "Investor & Partner Matchmaking"],
        ["franchising", "حلول الامتياز التجاري (Franchise)", "Franchising Solutions"],
        ["retained-advisory", "استشارات استراتيجية شهرية", "Ongoing Monthly Advisory"],
        ["other-growth", "دعم آخر", "Other support"]
      ]
    }
  ],

  statuses: {
    new:         { ar: "جديد",          en: "New" },
    reviewing:   { ar: "قيد المراجعة",  en: "Under review" },
    in_progress: { ar: "قيد التنفيذ",   en: "In progress" },
    completed:   { ar: "مكتمل",         en: "Completed" },
    cancelled:   { ar: "ملغي",          en: "Cancelled" }
  },

  contactPrefs: { whatsapp: "واتساب", call: "اتصال هاتفي", email: "بريد إلكتروني", meeting: "اجتماع في المكتب" }
};

window.BG_DATA.service = id => window.BG_DATA.services.find(s => s.id === id);
window.BG_DATA.subName = (sid, sub, lang = "ar") => {
  const s = window.BG_DATA.service(sid); if (!s) return sub || "";
  const x = s.subs.find(v => v[0] === sub); return x ? (lang === "en" ? x[2] : x[1]) : (sub || "");
};
