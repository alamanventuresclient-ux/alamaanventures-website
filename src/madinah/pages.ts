// Local landing pages, one per search intent the client targets in Madinah. Served at /[lang]/<slug>/.
// TODO: client to review facts before launch. Fees and processing times are deliberately not stated.
import type { Lang, ServiceSlug } from "@/i18n";
import type { PostContent } from "@/blog/posts";

// `label` is the short link text used in the footer and related-links lists.
export type LocalPage = { slug: string; service: ServiceSlug } & Record<Lang, PostContent & { label: string }>;

export const localPages: LocalPage[] = [
  {
    slug: "company-formation-madinah",
    service: "business-setup",
    en: {
      label: "Company formation in Madinah",
      title: "Company Formation & Business Setup in Madinah",
      description:
        "Set up your company in Madinah with a local team: MISA registration, Commercial Registration, municipal licence, government portals and your bank account.",
      excerpt:
        "From your first consultation to your first invoice, our Madinah office handles every registration your new company needs, in the right order.",
      sections: [
        {
          h: "Business setup in Madinah, handled locally",
          p: [
            "Madinah (Medina) is one of the Kingdom's busiest cities for hospitality, retail, real estate and services. Setting up a company here involves several authorities, and each step depends on the one before it.",
            "Our office in Alluqmani Business Centre handles the whole process for you, from the investment registration and Commercial Registration to activating your government portals and opening your company bank account. You deal with one team, in Arabic, English or Urdu.",
          ],
        },
        {
          h: "What we handle for you",
          list: [
            "Choosing the right activity and legal structure, such as an LLC or a branch",
            "MISA investment registration for foreign investors",
            "Trade name reservation and Commercial Registration (CR)",
            "Articles of association and shareholder documents",
            "Office lease on Ejar and the municipal licence through Balady",
            "Chamber of Commerce membership",
            "Activating your government portals: ZATCA, GOSI, Qiwa and Muqeem",
            "Support opening your company bank account",
          ],
        },
        {
          h: "Who needs MISA registration?",
          p: [
            "Since February 2025, foreign investors register their investment with the Ministry of Investment (MISA) and receive an Investment Registration Certificate. This replaced the former MISA licence.",
            "Saudi nationals register directly with the Ministry of Commerce. For GCC nationals and mixed ownership, we confirm what applies to your case before you start.",
          ],
        },
        {
          h: "How the process works",
          list: [
            "Consultation: we confirm your activity, ownership and structure",
            "Documents: we prepare, translate and attest your paperwork",
            "Registration: MISA registration where needed, then your CR",
            "Premises: office lease, Ejar contract and municipal licence",
            "Activation: government portals, Chamber of Commerce and bank account",
          ],
          after: "Fees and timelines depend on your activity and ownership. We give you a clear quote before any work starts.",
        },
      ],
      faqs: [
        {
          q: "Can a foreigner set up a company in Madinah?",
          a: "Yes. Foreign investors can own companies in Madinah in most activities, after registering their investment with MISA. We confirm whether your activity is open to foreign ownership.",
        },
        {
          q: "Do I need an office in Madinah to register?",
          a: "Yes. A registered business address is needed for the municipal licence and other registrations. Our real estate team can find a suitable office.",
        },
        {
          q: "Do you help open the company bank account?",
          a: "Yes. We prepare the documents the bank asks for and support you through the account opening. The final decision rests with the bank.",
        },
        {
          q: "Do I need to be in Madinah during setup?",
          a: "Much of the process can be handled on your behalf through a power of attorney. We tell you exactly when your presence is required.",
        },
      ],
    },
    ar: {
      label: "تأسيس الشركات في المدينة المنورة",
      title: "تأسيس الشركات والأعمال في المدينة المنورة",
      description:
        "أسّس شركتك في المدينة المنورة مع فريق محلي: تسجيل الاستثمار لدى وزارة الاستثمار، والسجل التجاري، والرخصة البلدية، وتفعيل المنصات الحكومية، وفتح الحساب البنكي.",
      excerpt: "من الاستشارة الأولى حتى أول فاتورة، يتولى مكتبنا في المدينة المنورة كل تسجيل تحتاجه شركتك الجديدة، وبالترتيب الصحيح.",
      sections: [
        {
          h: "تأسيس الأعمال في المدينة المنورة بفريق محلي",
          p: [
            "المدينة المنورة من أنشط مدن المملكة في الضيافة والتجزئة والعقار والخدمات. وتأسيس شركة فيها يمر بعدة جهات، وكل خطوة تعتمد على ما قبلها.",
            "يتولى مكتبنا في مركز اللقماني للأعمال الإجراءات كاملة نيابةً عنك، من تسجيل الاستثمار والسجل التجاري إلى تفعيل منصاتك الحكومية وفتح الحساب البنكي لشركتك. تتعامل مع فريق واحد، بالعربية أو الإنجليزية أو الأردية.",
          ],
        },
        {
          h: "ما نتولاه عنك",
          list: [
            "اختيار النشاط والكيان القانوني المناسب، مثل الشركة ذات المسؤولية المحدودة أو الفرع",
            "تسجيل الاستثمار لدى وزارة الاستثمار للمستثمر الأجنبي",
            "حجز الاسم التجاري واستخراج السجل التجاري",
            "عقد التأسيس ومستندات الشركاء",
            "عقد إيجار المكتب في منصة إيجار والرخصة البلدية عبر بلدي",
            "الاشتراك في الغرفة التجارية",
            "تفعيل المنصات الحكومية: هيئة الزكاة والضريبة والجمارك، والتأمينات الاجتماعية، وقوى، ومقيم",
            "المساعدة في فتح الحساب البنكي للشركة",
          ],
        },
        {
          h: "من يحتاج إلى التسجيل لدى وزارة الاستثمار؟",
          p: [
            "منذ فبراير 2025، يسجّل المستثمر الأجنبي استثماره لدى وزارة الاستثمار ويحصل على شهادة تسجيل استثمار، وقد حلّت محل ترخيص الاستثمار السابق.",
            "يسجّل المواطن السعودي مباشرةً لدى وزارة التجارة. أما مواطنو دول الخليج والملكية المختلطة، فنؤكد لك ما ينطبق على حالتك قبل البدء.",
          ],
        },
        {
          h: "كيف تسير الإجراءات",
          list: [
            "الاستشارة: نحدد النشاط والملكية والكيان المناسب",
            "المستندات: نُعدّ أوراقك ونترجمها ونصدّقها",
            "التسجيل: تسجيل الاستثمار عند الحاجة، ثم السجل التجاري",
            "المقر: عقد إيجار المكتب في منصة إيجار والرخصة البلدية",
            "التفعيل: المنصات الحكومية والغرفة التجارية والحساب البنكي",
          ],
          after: "تعتمد الرسوم والمدد على النشاط ونوع الملكية، ونقدّم لك عرض سعر واضحًا قبل بدء أي عمل.",
        },
      ],
      faqs: [
        {
          q: "هل يمكن للأجنبي تأسيس شركة في المدينة المنورة؟",
          a: "نعم. يمكن للمستثمر الأجنبي تملّك الشركات في المدينة المنورة في معظم الأنشطة بعد تسجيل استثماره لدى وزارة الاستثمار، ونتحقق لك من أن نشاطك متاح للملكية الأجنبية.",
        },
        {
          q: "هل أحتاج إلى مكتب في المدينة المنورة للتسجيل؟",
          a: "نعم. يلزم عنوان تجاري مسجّل للرخصة البلدية والتسجيلات الأخرى، ويمكن لفريقنا العقاري إيجاد مكتب مناسب لك.",
        },
        {
          q: "هل تساعدون في فتح الحساب البنكي للشركة؟",
          a: "نعم. نُعدّ المستندات التي يطلبها البنك ونرافقك في إجراءات فتح الحساب، والقرار النهائي يعود للبنك.",
        },
        {
          q: "هل يلزم وجودي في المدينة المنورة أثناء التأسيس؟",
          a: "يمكن إنجاز معظم الإجراءات نيابةً عنك بموجب وكالة، ونخبرك بدقة متى يلزم حضورك.",
        },
      ],
    },
  },
  {
    slug: "commercial-registration-madinah",
    service: "business-setup",
    en: {
      label: "Commercial Registration (CR)",
      title: "Commercial Registration (CR) in Madinah",
      description:
        "Commercial Registration in Madinah handled for you: trade name, new CR, amendments, branches and the annual confirmation under the 2025 Commercial Register Law.",
      excerpt: "Your Commercial Registration is your company's legal identity. We issue it, keep it up to date and make sure it never gets suspended.",
      sections: [
        {
          h: "What is a Commercial Registration?",
          p: [
            "The Commercial Registration (CR, السجل التجاري) is issued by the Ministry of Commerce and records your company's name, activities, capital, owners and managers. Banks, government portals and clients all rely on it.",
          ],
        },
        {
          h: "What changed under the new law",
          p: [
            "The new Commercial Register Law came into force on 3 April 2025. A CR no longer has an expiry date to renew. Instead, the company confirms its CR data once a year through the Business Saudi platform (business.sa).",
            "If the annual confirmation is not filed within 90 days of its due date, the CR is suspended. One national CR now covers all of a company's branches and activities.",
          ],
        },
        {
          h: "Our CR services",
          list: [
            "Trade name reservation",
            "New Commercial Registration for companies and establishments",
            "Amendments: activities, capital, address, managers and partners",
            "Adding branches under your national CR",
            "Annual confirmation, so your CR stays active",
            "Reactivation after suspension, and cancellation when you close",
          ],
        },
        {
          h: "What you need for a new CR",
          list: [
            "Identity documents of the owners and managers",
            "MISA investment registration, for foreign investors",
            "Articles of association, for companies",
            "A registered business address",
          ],
          after: "The exact list depends on your entity type and activity. We confirm it at the first consultation.",
        },
      ],
      faqs: [
        {
          q: "Does a Saudi CR still need to be renewed?",
          a: "No. Since 3 April 2025 a CR has no expiry date. It must be confirmed once a year on business.sa instead, or it is suspended after 90 days.",
        },
        {
          q: "Can you add a branch in Madinah to my existing CR?",
          a: "Yes. Under the new law, branches are added to your national CR. We handle the application and the branch's municipal licence.",
        },
        {
          q: "Can a foreign investor get a CR in Madinah?",
          a: "Yes, after registering the investment with MISA. We handle both steps in order.",
        },
      ],
    },
    ar: {
      label: "السجل التجاري",
      title: "السجل التجاري في المدينة المنورة",
      description:
        "نتولى سجلك التجاري في المدينة المنورة: حجز الاسم التجاري، والسجل الجديد، والتعديلات، والفروع، والتأكيد السنوي وفق نظام السجل التجاري الجديد لعام 2025.",
      excerpt: "السجل التجاري هو الهوية النظامية لشركتك. نستخرجه ونحدّثه ونحرص على ألا يُعلَّق أبدًا.",
      sections: [
        {
          h: "ما هو السجل التجاري؟",
          p: [
            "السجل التجاري وثيقة تصدرها وزارة التجارة، وتثبت اسم شركتك وأنشطتها ورأس مالها وملاكها ومديريها، وتعتمد عليه البنوك والمنصات الحكومية والعملاء.",
          ],
        },
        {
          h: "ما الذي تغيّر في النظام الجديد",
          p: [
            "دخل نظام السجل التجاري الجديد حيز التنفيذ في 3 أبريل 2025. لم يعد للسجل تاريخ انتهاء يُجدَّد، بل تؤكد الشركة بيانات سجلها مرة كل سنة عبر منصة الأعمال السعودية (business.sa).",
            "إذا لم يُقدَّم التأكيد السنوي خلال 90 يومًا من موعده، يُعلَّق السجل. ويشمل الآن سجل وطني واحد جميع فروع الشركة وأنشطتها.",
          ],
        },
        {
          h: "خدماتنا في السجل التجاري",
          list: [
            "حجز الاسم التجاري",
            "استخراج سجل تجاري جديد للشركات والمؤسسات",
            "التعديلات: الأنشطة، ورأس المال، والعنوان، والمديرون، والشركاء",
            "إضافة الفروع ضمن سجلك الوطني",
            "التأكيد السنوي ليبقى سجلك نشطًا",
            "إعادة التنشيط بعد التعليق، والشطب عند إغلاق النشاط",
          ],
        },
        {
          h: "ما تحتاجه لسجل تجاري جديد",
          list: [
            "هويات الملاك والمديرين",
            "تسجيل الاستثمار لدى وزارة الاستثمار للمستثمر الأجنبي",
            "عقد التأسيس للشركات",
            "عنوان تجاري مسجّل",
          ],
          after: "تختلف القائمة بحسب نوع الكيان والنشاط، ونؤكدها لك في الاستشارة الأولى.",
        },
      ],
      faqs: [
        {
          q: "هل ما زال السجل التجاري يحتاج إلى تجديد؟",
          a: "لا. منذ 3 أبريل 2025 لم يعد للسجل تاريخ انتهاء، لكن يجب تأكيده مرة كل سنة عبر business.sa، وإلا يُعلَّق بعد 90 يومًا.",
        },
        {
          q: "هل يمكنكم إضافة فرع في المدينة المنورة إلى سجلي الحالي؟",
          a: "نعم. وفق النظام الجديد تُضاف الفروع إلى سجلك الوطني، ونتولى الطلب والرخصة البلدية للفرع.",
        },
        {
          q: "هل يمكن للمستثمر الأجنبي استخراج سجل تجاري في المدينة المنورة؟",
          a: "نعم، بعد تسجيل استثماره لدى وزارة الاستثمار، ونتولى الخطوتين بالترتيب.",
        },
      ],
    },
  },
  {
    slug: "document-attestation-madinah",
    service: "business-setup",
    en: {
      label: "Document attestation",
      title: "Document Attestation Services in Madinah",
      description:
        "Document attestation in Madinah for certificates, powers of attorney and company papers: apostille, embassy legalisation and MOFA attestation.",
      excerpt: "Certificates, powers of attorney and company documents, attested correctly the first time, so your application is not sent back.",
      sections: [
        {
          h: "Why documents need attestation",
          p: [
            "Saudi authorities, employers and universities accept documents issued abroad only once their authenticity has been confirmed through the right chain. Documents issued in Saudi Arabia also need attestation before they are used in another country.",
          ],
        },
        {
          h: "Apostille or legalisation?",
          p: [
            "Saudi Arabia joined the Apostille Convention, in force since 7 December 2022. A document from another member country needs only an apostille from the country that issued it.",
            "Documents from countries outside the convention still follow the legalisation chain: attestation in the issuing country, then the Saudi embassy, then the Ministry of Foreign Affairs.",
          ],
        },
        {
          h: "Documents we attest",
          list: [
            "Educational certificates and transcripts",
            "Birth and marriage certificates and other personal documents",
            "Powers of attorney",
            "Company documents: CR, articles of association and board resolutions",
            "Commercial documents such as invoices and certificates of origin",
          ],
        },
        {
          h: "How we work",
          list: [
            "We check your document and tell you which route applies",
            "We arrange translation into Arabic where it is required",
            "We submit to the relevant authorities and follow up",
            "We return the attested document to you in Madinah",
          ],
        },
      ],
      faqs: [
        {
          q: "Does my foreign degree need embassy attestation?",
          a: "Not if it comes from an Apostille Convention member country: an apostille from that country is enough. Otherwise it follows the embassy legalisation route.",
        },
        {
          q: "Can you attest Saudi documents for use abroad?",
          a: "Yes. We handle attestation at the Ministry of Foreign Affairs and, where needed, the destination country's embassy, or an apostille if that country is a member.",
        },
        {
          q: "Do attested documents also need translation?",
          a: "Usually yes. Documents in other languages must be translated into Arabic for Saudi authorities. We arrange both.",
        },
      ],
    },
    ar: {
      label: "تصديق المستندات",
      title: "خدمات تصديق المستندات في المدينة المنورة",
      description:
        "تصديق المستندات في المدينة المنورة للشهادات والوكالات وأوراق الشركات: الأبوستيل، وتصديق السفارات، وتصديق وزارة الخارجية، مع متابعة كاملة حتى الاستلام.",
      excerpt: "الشهادات والوكالات ومستندات الشركات، مصدّقة بالطريقة الصحيحة من أول مرة، حتى لا يُعاد طلبك.",
      sections: [
        {
          h: "لماذا تحتاج المستندات إلى تصديق",
          p: [
            "لا تقبل الجهات الحكومية وأصحاب العمل والجامعات في المملكة المستندات الصادرة من الخارج إلا بعد التحقق من صحتها عبر جهات التصديق المعتمدة. كما تحتاج المستندات الصادرة في المملكة إلى تصديق قبل استخدامها في دولة أخرى.",
          ],
        },
        {
          h: "الأبوستيل أم التصديق التقليدي؟",
          p: [
            "انضمت المملكة إلى اتفاقية أبوستيل، وهي سارية منذ 7 ديسمبر 2022. فالمستند الصادر من دولة عضو يحتاج فقط إلى شهادة أبوستيل من الدولة التي أصدرته.",
            "أما مستندات الدول غير الأعضاء فتمر بسلسلة التصديق المعتادة: التصديق في بلد الإصدار، ثم السفارة السعودية، ثم وزارة الخارجية.",
          ],
        },
        {
          h: "المستندات التي نصدّقها",
          list: [
            "الشهادات الدراسية وكشوف الدرجات",
            "شهادات الميلاد والزواج وغيرها من المستندات الشخصية",
            "الوكالات",
            "مستندات الشركات: السجل التجاري وعقد التأسيس وقرارات الشركاء",
            "المستندات التجارية مثل الفواتير وشهادات المنشأ",
          ],
        },
        {
          h: "كيف نعمل",
          list: [
            "نراجع مستندك ونحدد طريق التصديق المناسب",
            "نرتّب الترجمة إلى العربية عند الحاجة",
            "نقدّم الطلب إلى الجهات المختصة ونتابعه",
            "نسلّمك المستند المصدّق في المدينة المنورة",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تحتاج شهادتي الأجنبية إلى تصديق السفارة؟",
          a: "لا، إذا صدرت من دولة عضو في اتفاقية أبوستيل، فتكفي شهادة أبوستيل من تلك الدولة. وإلا فتمر بطريق تصديق السفارة.",
        },
        {
          q: "هل تصدّقون المستندات السعودية لاستخدامها في الخارج؟",
          a: "نعم. نتولى التصديق لدى وزارة الخارجية، ولدى سفارة بلد الوجهة عند الحاجة، أو الأبوستيل إذا كان ذلك البلد عضوًا في الاتفاقية.",
        },
        {
          q: "هل تحتاج المستندات المصدّقة إلى ترجمة أيضًا؟",
          a: "غالبًا نعم. يجب ترجمة المستندات المكتوبة بلغات أخرى إلى العربية للجهات السعودية، ونرتّب الأمرين معًا.",
        },
      ],
    },
  },
  {
    slug: "translation-services-madinah",
    service: "business-setup",
    en: {
      label: "Official translation",
      title: "Official Translation Services in Madinah",
      description:
        "Official Arabic–English translation in Madinah for contracts, certificates, company documents and government submissions, checked against your originals.",
      excerpt: "Accurate Arabic–English translation of the documents Saudi authorities, banks and courts ask for, delivered from our Madinah office.",
      sections: [
        {
          h: "When you need an official translation",
          p: [
            "Arabic is the official language for government transactions in Saudi Arabia. Documents in other languages, from a foreign company's articles to a personal certificate, must be translated into Arabic before they are submitted.",
            "A translation must match the original exactly, including names, dates and figures. A single mismatch can send an application back.",
          ],
        },
        {
          h: "What we translate",
          list: [
            "Company documents: articles of association, CRs, board resolutions and financial statements",
            "Contracts and agreements",
            "Licences and government letters",
            "Educational, birth and marriage certificates",
            "Powers of attorney and legal documents",
          ],
        },
        {
          h: "How we work",
          list: [
            "Send us a clear copy of your document",
            "We confirm the price and delivery date before we start",
            "Your document is translated and checked against the original",
            "You receive the translation ready for submission",
          ],
          after: "Need the document attested as well? We handle attestation and translation together.",
        },
      ],
      faqs: [
        {
          q: "Which languages do you translate?",
          a: "Arabic to English and English to Arabic. For other languages, tell us the document and we confirm whether we can help.",
        },
        {
          q: "Will Saudi government entities accept your translation?",
          a: "Requirements vary by entity. We confirm what the receiving entity asks for before we start, so your translation is prepared to its standard.",
        },
        {
          q: "Do I need to visit your office?",
          a: "No. You can send a copy on WhatsApp or by email. Some entities ask to see the original, and we tell you when that applies.",
        },
      ],
    },
    ar: {
      label: "الترجمة الرسمية",
      title: "خدمات الترجمة الرسمية في المدينة المنورة",
      description:
        "ترجمة رسمية بين العربية والإنجليزية في المدينة المنورة للعقود والشهادات ومستندات الشركات والمعاملات الحكومية، مع مطابقة دقيقة لأصل كل مستند.",
      excerpt: "ترجمة دقيقة بين العربية والإنجليزية للمستندات التي تطلبها الجهات الحكومية والبنوك والمحاكم، من مكتبنا في المدينة المنورة.",
      sections: [
        {
          h: "متى تحتاج إلى ترجمة رسمية",
          p: [
            "العربية هي اللغة الرسمية للمعاملات الحكومية في المملكة. لذلك يجب ترجمة المستندات المكتوبة بلغات أخرى إلى العربية قبل تقديمها، من عقد تأسيس شركة أجنبية إلى شهادة شخصية.",
            "ويجب أن تطابق الترجمة الأصل تمامًا، بما في ذلك الأسماء والتواريخ والأرقام، فخطأ واحد قد يعيد الطلب.",
          ],
        },
        {
          h: "ما نترجمه",
          list: [
            "مستندات الشركات: عقود التأسيس والسجلات التجارية وقرارات الشركاء والقوائم المالية",
            "العقود والاتفاقيات",
            "التراخيص والخطابات الحكومية",
            "الشهادات الدراسية وشهادات الميلاد والزواج",
            "الوكالات والمستندات القانونية",
          ],
        },
        {
          h: "كيف نعمل",
          list: [
            "أرسل لنا نسخة واضحة من مستندك",
            "نؤكد السعر وموعد التسليم قبل البدء",
            "نترجم المستند ونطابقه مع الأصل",
            "تستلم الترجمة جاهزة للتقديم",
          ],
          after: "تحتاج تصديق المستند أيضًا؟ نتولى التصديق والترجمة معًا.",
        },
      ],
      faqs: [
        {
          q: "ما اللغات التي تترجمونها؟",
          a: "من العربية إلى الإنجليزية ومن الإنجليزية إلى العربية. وللغات الأخرى، أخبرنا بالمستند ونؤكد لك إن كنا نستطيع المساعدة.",
        },
        {
          q: "هل تقبل الجهات الحكومية ترجمتكم؟",
          a: "تختلف المتطلبات من جهة لأخرى، لذلك نتأكد مما تطلبه الجهة المستلمة قبل البدء، لتُعدّ الترجمة وفق معاييرها.",
        },
        {
          q: "هل يلزم أن أحضر إلى مكتبكم؟",
          a: "لا. يمكنك إرسال نسخة عبر واتساب أو البريد الإلكتروني. بعض الجهات تطلب الاطلاع على الأصل، ونخبرك متى ينطبق ذلك.",
        },
      ],
    },
  },
  {
    slug: "buy-property-madinah",
    service: "real-estate",
    en: {
      label: "Buying property in Madinah",
      title: "Buying Property in Madinah: 2026 Rules and Process",
      description:
        "Buying property in Madinah: who can own under the 2026 rules, how to check a property, and how we guide you from search to title transfer.",
      excerpt: "Buying in Madinah follows its own rules. We check your eligibility first, then guide you from the search to the title deed.",
      sections: [
        {
          h: "Who can buy property in Madinah?",
          p: [
            "The updated law on real estate ownership by non-Saudis came into force on 22 January 2026. It keeps special rules for Makkah and Madinah: ownership there is limited to Saudi nationals, Saudi companies and Muslim individuals, whether they live in the Kingdom or abroad.",
            "Detailed conditions are set by the implementing regulations and the Real Estate General Authority (REGA), and they continue to be updated. We confirm what applies to you before you commit to anything.",
          ],
        },
        {
          h: "How we help you buy",
          list: [
            "Eligibility check under the current rules",
            "Search and shortlist that match your budget and purpose",
            "Viewings in Madinah, in person or by video",
            "Checks on the title deed, ownership and any restrictions",
            "Price negotiation with the seller",
            "Contract and title transfer through the official channels",
          ],
        },
        {
          h: "Home or investment?",
          p: [
            "Properties close to Al-Masjid an-Nabawi attract strong demand from visitors, while quieter residential districts suit families and long-term living. We help you weigh location, price and the purpose of the purchase before you decide.",
          ],
          after: "Selling a property in Madinah? We also handle valuation, marketing and the sale process.",
        },
      ],
      faqs: [
        {
          q: "Can a non-Saudi Muslim buy property in Madinah?",
          a: "Under the law in force since January 2026, Muslim individuals can own property in Madinah, subject to the conditions in the implementing regulations. We confirm your eligibility first.",
        },
        {
          q: "Can a non-Muslim buy property in Madinah?",
          a: "No. Ownership in Makkah and Madinah is limited to Saudi nationals, Saudi companies and Muslim individuals.",
        },
        {
          q: "Do you help sell property in Madinah too?",
          a: "Yes. We advise on price, market the property and manage the sale through to the title transfer.",
        },
      ],
    },
    ar: {
      label: "شراء عقار في المدينة المنورة",
      title: "شراء عقار في المدينة المنورة: الأنظمة والخطوات 2026",
      description:
        "شراء عقار في المدينة المنورة: من يحق له التملك وفق أنظمة 2026، وكيف تتحقق من العقار، وكيف نرافقك من البحث حتى إفراغ الصك.",
      excerpt: "للشراء في المدينة المنورة أنظمته الخاصة. نتحقق أولًا من أحقيتك في التملك، ثم نرافقك من البحث حتى الصك.",
      sections: [
        {
          h: "من يحق له شراء عقار في المدينة المنورة؟",
          p: [
            "دخل نظام تملك غير السعوديين للعقار المحدّث حيز التنفيذ في 22 يناير 2026، وأبقى أحكامًا خاصة بمكة المكرمة والمدينة المنورة: يقتصر التملك فيهما على المواطنين السعوديين والشركات السعودية والأفراد المسلمين، سواء أقاموا في المملكة أو خارجها.",
            "وتحدد اللائحة التنفيذية والهيئة العامة للعقار الشروط التفصيلية، وهي تُحدَّث باستمرار. لذلك نؤكد لك ما ينطبق على حالتك قبل أي التزام.",
          ],
        },
        {
          h: "كيف نساعدك في الشراء",
          list: [
            "التحقق من أحقيتك في التملك وفق الأنظمة الحالية",
            "البحث وإعداد قائمة عقارات تناسب ميزانيتك وغرضك",
            "المعاينة في المدينة المنورة حضوريًا أو بالفيديو",
            "التحقق من الصك والملكية وأي قيود على العقار",
            "التفاوض على السعر مع البائع",
            "العقد وإفراغ الصك عبر القنوات الرسمية",
          ],
        },
        {
          h: "سكن أم استثمار؟",
          p: [
            "يشهد القرب من المسجد النبوي طلبًا قويًا من الزوار، بينما تناسب الأحياء السكنية الهادئة العائلات والإقامة الطويلة. نساعدك على الموازنة بين الموقع والسعر والغرض من الشراء قبل أن تقرر.",
          ],
          after: "تريد بيع عقار في المدينة المنورة؟ نتولى أيضًا التقييم والتسويق وإجراءات البيع.",
        },
      ],
      faqs: [
        {
          q: "هل يمكن للمسلم غير السعودي شراء عقار في المدينة المنورة؟",
          a: "وفق النظام الساري منذ يناير 2026، يمكن للأفراد المسلمين تملك العقار في المدينة المنورة بحسب الشروط الواردة في اللائحة التنفيذية، ونتحقق أولًا من أحقيتك.",
        },
        {
          q: "هل يمكن لغير المسلم شراء عقار في المدينة المنورة؟",
          a: "لا. يقتصر التملك في مكة المكرمة والمدينة المنورة على المواطنين السعوديين والشركات السعودية والأفراد المسلمين.",
        },
        {
          q: "هل تساعدون في بيع العقار في المدينة المنورة أيضًا؟",
          a: "نعم. ننصحك في السعر ونسوّق العقار ونتابع البيع حتى إفراغ الصك.",
        },
      ],
    },
  },
  {
    slug: "apartments-villas-rent-madinah",
    service: "real-estate",
    en: {
      label: "Apartments & villas for rent",
      title: "Apartments and Villas for Rent in Madinah",
      description:
        "Find an apartment or villa for rent in Madinah: furnished or unfurnished, near the Haram or in family districts, with your lease documented on Ejar.",
      excerpt: "Tell us what your family needs. We shortlist, arrange viewings, negotiate and register your lease on Ejar.",
      sections: [
        {
          h: "Renting a home in Madinah",
          p: [
            "Whether you are moving to Madinah for work, relocating your family or staying for a longer period near Al-Masjid an-Nabawi, the right home depends on location, budget and how long you plan to stay.",
            "We search on your behalf, filter out unsuitable listings and only take you to properties worth seeing.",
          ],
        },
        {
          h: "What we find",
          list: [
            "Apartments, furnished and unfurnished",
            "Villas and floors in villas for families",
            "Homes close to the Haram or in quieter residential districts",
            "Short and long lease terms, depending on the owner",
          ],
        },
        {
          h: "From viewing to keys",
          list: [
            "We agree your needs and budget",
            "We shortlist properties and arrange viewings",
            "We check the owner or agent and the property's condition",
            "We negotiate the rent and payment schedule",
            "We register the lease on Ejar, the official rental platform",
            "We attend the handover with you",
          ],
          after: "Every residential lease should be documented on Ejar. It protects both tenant and landlord and is needed for many government services.",
        },
      ],
      faqs: [
        {
          q: "Can expats rent an apartment or villa in Madinah?",
          a: "Yes. Residents and visitors can rent in Madinah. The lease is registered on Ejar using your identity details.",
        },
        {
          q: "Do you find furnished apartments?",
          a: "Yes. Tell us whether you need furnished or unfurnished, and we shortlist accordingly.",
        },
        {
          q: "Why should my lease be on Ejar?",
          a: "Ejar is the official platform for rental contracts in Saudi Arabia. A documented lease protects your rights and is often required for government services.",
        },
      ],
    },
    ar: {
      label: "شقق وفلل للإيجار",
      title: "شقق وفلل للإيجار في المدينة المنورة",
      description:
        "ابحث عن شقة أو فيلا للإيجار في المدينة المنورة: مفروشة أو غير مفروشة، قرب الحرم أو في الأحياء العائلية، مع توثيق عقدك في منصة إيجار.",
      excerpt: "أخبرنا بما تحتاجه عائلتك، ونحن نختار العقارات ونرتّب المعاينة ونتفاوض ونوثّق عقدك في منصة إيجار.",
      sections: [
        {
          h: "استئجار سكن في المدينة المنورة",
          p: [
            "سواء انتقلت إلى المدينة المنورة للعمل، أو نقلت عائلتك، أو أردت الإقامة مدة أطول قرب المسجد النبوي، فالسكن المناسب يعتمد على الموقع والميزانية ومدة الإقامة.",
            "نبحث نيابةً عنك، ونستبعد الإعلانات غير المناسبة، ولا نأخذك إلا إلى العقارات التي تستحق المعاينة.",
          ],
        },
        {
          h: "ما نوفّره لك",
          list: [
            "شقق مفروشة وغير مفروشة",
            "فلل وأدوار في فلل للعائلات",
            "مساكن قرب الحرم أو في أحياء سكنية هادئة",
            "عقود قصيرة أو طويلة بحسب المالك",
          ],
        },
        {
          h: "من المعاينة حتى استلام المفاتيح",
          list: [
            "نتفق على احتياجاتك وميزانيتك",
            "نختار العقارات ونرتّب المعاينة",
            "نتحقق من المالك أو الوسيط ومن حالة العقار",
            "نتفاوض على الإيجار وجدول الدفعات",
            "نوثّق العقد في منصة إيجار الرسمية",
            "نحضر معك استلام العقار",
          ],
          after: "ينبغي توثيق كل عقد إيجار سكني في منصة إيجار، فهو يحمي المستأجر والمؤجر، وتطلبه كثير من الخدمات الحكومية.",
        },
      ],
      faqs: [
        {
          q: "هل يمكن للمقيمين استئجار شقة أو فيلا في المدينة المنورة؟",
          a: "نعم. يمكن للمقيمين والزوار الاستئجار في المدينة المنورة، ويُوثَّق العقد في منصة إيجار ببيانات هويتك.",
        },
        {
          q: "هل توفّرون شققًا مفروشة؟",
          a: "نعم. أخبرنا إن كنت تحتاج سكنًا مفروشًا أو غير مفروش، ونختار العقارات على هذا الأساس.",
        },
        {
          q: "لماذا يجب توثيق عقدي في منصة إيجار؟",
          a: "إيجار هي المنصة الرسمية لعقود الإيجار في المملكة، والعقد الموثّق يحفظ حقوقك وتطلبه كثير من الخدمات الحكومية.",
        },
      ],
    },
  },
  {
    slug: "commercial-leasing-madinah",
    service: "real-estate",
    en: {
      label: "Commercial leasing in Madinah",
      title: "Commercial Leasing in Madinah: Offices, Shops, Warehouses",
      description:
        "Lease an office, shop or warehouse in Madinah that suits your licence: search, permitted-use checks, negotiation and an Ejar contract, handled by one team.",
      excerpt: "The right premises at the right terms, checked against your activity so your municipal licence goes through.",
      sections: [
        {
          h: "Leasing in Madinah for your business",
          p: [
            "Your premises affect more than your rent. The address goes on your Commercial Registration, and the property's permitted use must fit your activity for the municipal licence to be approved.",
            "We look at both sides: the commercial terms and the licensing requirements.",
          ],
        },
        {
          h: "What we lease",
          list: [
            "Offices and serviced offices",
            "Shops and showrooms",
            "Warehouses and storage",
            "Staff housing",
          ],
        },
        {
          h: "How we work",
          list: [
            "We agree your activity, size, location and budget",
            "We shortlist properties and check their permitted use",
            "We arrange viewings and negotiate the rent and terms",
            "We register the commercial lease on Ejar",
            "We link the lease to your municipal licence through Balady",
          ],
          after: "Setting up a new company? We can lease your office as part of your company formation.",
        },
      ],
      faqs: [
        {
          q: "Does a commercial lease need to be on Ejar?",
          a: "Yes. Commercial leases are documented on Ejar, and the documented lease is used for your municipal licence and other registrations.",
        },
        {
          q: "Can you lease on behalf of a company that is still being set up?",
          a: "Yes. We plan the lease and the company formation together, so each step is ready when the next one needs it.",
        },
        {
          q: "Do you also lease out properties for owners?",
          a: "Yes. We find tenants, document the lease on Ejar and can manage the property for you.",
        },
      ],
    },
    ar: {
      label: "التأجير التجاري في المدينة المنورة",
      title: "تأجير تجاري في المدينة المنورة: مكاتب ومحلات ومستودعات",
      description:
        "استأجر مكتبًا أو محلًا أو مستودعًا في المدينة المنورة يناسب ترخيصك: البحث، والتحقق من الاستخدام المسموح، والتفاوض، وعقد موثّق في منصة إيجار.",
      excerpt: "المقر المناسب بالشروط المناسبة، مع التحقق من ملاءمته لنشاطك حتى تُعتمد رخصتك البلدية.",
      sections: [
        {
          h: "التأجير في المدينة المنورة لأعمالك",
          p: [
            "مقر شركتك لا يؤثر على الإيجار فقط. فعنوانه يُسجَّل في سجلك التجاري، ويجب أن يتوافق الاستخدام المسموح للعقار مع نشاطك حتى تُعتمد الرخصة البلدية.",
            "لذلك ننظر إلى الجانبين: الشروط التجارية ومتطلبات الترخيص.",
          ],
        },
        {
          h: "ما نؤجّره",
          list: ["مكاتب ومكاتب مجهزة", "محلات ومعارض", "مستودعات ومخازن", "سكن للموظفين"],
        },
        {
          h: "كيف نعمل",
          list: [
            "نتفق على نشاطك والمساحة والموقع والميزانية",
            "نختار العقارات ونتحقق من استخدامها المسموح",
            "نرتّب المعاينة ونتفاوض على الإيجار والشروط",
            "نوثّق عقد الإيجار التجاري في منصة إيجار",
            "نربط العقد برخصتك البلدية عبر منصة بلدي",
          ],
          after: "تؤسس شركة جديدة؟ يمكننا استئجار مكتبك ضمن إجراءات التأسيس.",
        },
      ],
      faqs: [
        {
          q: "هل يجب توثيق عقد الإيجار التجاري في منصة إيجار؟",
          a: "نعم. تُوثَّق عقود الإيجار التجارية في منصة إيجار، ويُستخدم العقد الموثّق في الرخصة البلدية والتسجيلات الأخرى.",
        },
        {
          q: "هل يمكنكم الاستئجار لشركة ما زالت قيد التأسيس؟",
          a: "نعم. نخطط للإيجار والتأسيس معًا، لتكون كل خطوة جاهزة حين تحتاجها الخطوة التالية.",
        },
        {
          q: "هل تؤجّرون العقارات نيابةً عن الملاك أيضًا؟",
          a: "نعم. نجد المستأجرين، ونوثّق العقد في منصة إيجار، ويمكننا إدارة العقار نيابةً عنك.",
        },
      ],
    },
  },
];

export const getLocalPage = (slug: string) => localPages.find((p) => p.slug === slug);
