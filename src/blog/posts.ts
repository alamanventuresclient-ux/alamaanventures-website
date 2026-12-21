// Blog articles supporting the company formation pillar guide. Both languages live side by side per post.
// TODO: client to review facts before launch. Fees and processing times are deliberately not stated.
import type { Lang } from "@/i18n";

type Section = { h: string; p?: string[]; list?: string[]; after?: string };
export type PostContent = {
  title: string; // used as the absolute <title>: keep it 60 characters or fewer
  description: string; // meta description: 120-160 characters
  excerpt: string;
  sections: Section[];
  faqs: { q: string; a: string }[];
};
export type Post = { slug: string; date: string } & Record<Lang, PostContent>;

export const posts: Post[] = [
  {
    slug: "misa-licence-saudi-arabia",
    date: "2026-12-17",
    en: {
      title: "MISA Licence in Saudi Arabia: Requirements and Process",
      description:
        "What the MISA investment licence is, who needs one, the documents required and how the application works, explained for foreign investors in Saudi Arabia.",
      excerpt:
        "Every foreign-owned company in Saudi Arabia starts with an investment licence from the Ministry of Investment. Here is what it is, who needs it and how to prepare.",
      sections: [
        {
          h: "What is a MISA licence?",
          p: [
            "The MISA licence is the investment licence issued by the Ministry of Investment of Saudi Arabia (MISA, formerly SAGIA). It authorises a foreign company or individual to invest in the Kingdom and carry out a specific business activity.",
            "Without it, a foreign investor cannot register a company with the Ministry of Commerce. It is the first official step of foreign company formation in Saudi Arabia.",
          ],
        },
        {
          h: "Who needs a MISA licence?",
          p: [
            "Any company with foreign ownership needs a MISA licence, whether the foreign shareholder owns all of the company or a smaller share. This applies to new limited liability companies, branches of foreign companies and joint stock companies with foreign shareholders.",
            "Saudi citizens, and in most cases GCC nationals, invest without a MISA licence and register directly with the Ministry of Commerce.",
          ],
        },
        {
          h: "Licence categories",
          p: [
            "The licence is issued for a specific activity, so choosing the right one matters. Categories cover areas such as services, trading, industry and professional activities, along with specialised licences such as those for entrepreneurs and regional headquarters.",
            "Some activities carry extra conditions, for example on capital, Saudi partners or approvals from another authority. Confirming these before you apply avoids rejected applications and wasted fees.",
          ],
        },
        {
          h: "Documents required",
          p: ["Requirements vary by activity, but most applications from a foreign company include:"],
          list: [
            "Commercial registration or certificate of incorporation of the parent company",
            "Articles of association of the parent company",
            "Board resolution approving the investment and appointing the manager",
            "Latest audited financial statements of the parent company",
            "Passport copy of the appointed manager",
            "Power of attorney for the person handling the application",
          ],
          after:
            "Documents issued outside Saudi Arabia must be apostilled (if the issuing country is a member of the Apostille Convention) or legalised through the Saudi embassy, and translated into Arabic.",
        },
        {
          h: "How the application works",
          list: [
            "Confirm the activity, its ISIC code and whether it is open to foreign ownership",
            "Prepare, apostille or legalise, and translate the documents",
            "Submit the application through the MISA online portal",
            "Answer any questions or additional requests from MISA",
            "Pay the licence fee and receive the licence",
            "Use the licence to register your company and obtain the Commercial Registration",
          ],
        },
        {
          h: "Fees and renewal",
          p: [
            "MISA charges a licence fee, and the licence must stay valid and be renewed for the company to keep operating. Fees and validity periods depend on the licence type and are updated by MISA from time to time, so we confirm the current figures when we prepare your quote.",
          ],
        },
        {
          h: "How Al Aman Ventures helps",
          p: [
            "We check your activity and eligibility, prepare and attest your documents, file the MISA application, and carry your file through to Commercial Registration and the registrations that follow. You deal with one advisor from start to finish.",
          ],
        },
      ],
      faqs: [
        {
          q: "How long does a MISA licence take?",
          a: "Once complete, correctly attested documents are submitted, the application itself moves quickly. Most delays come from preparing and attesting documents abroad, which is why we start there.",
        },
        {
          q: "Can an individual get a MISA licence, or only companies?",
          a: "Both foreign companies and foreign individuals can apply. The documents differ: individuals provide personal documents instead of parent company papers.",
        },
        {
          q: "Do I still need a Commercial Registration after the MISA licence?",
          a: "Yes. The MISA licence permits the investment; the Commercial Registration from the Ministry of Commerce creates the company. You need both.",
        },
      ],
    },
    ar: {
      title: "ترخيص وزارة الاستثمار في السعودية: المتطلبات والإجراءات",
      description:
        "ما هو ترخيص الاستثمار من وزارة الاستثمار، ومن يحتاجه، والمستندات المطلوبة، وكيف يتم تقديم الطلب، بشرح مبسّط للمستثمرين الأجانب في السعودية.",
      excerpt: "تبدأ كل شركة مملوكة لأجانب في السعودية بترخيص استثمار من وزارة الاستثمار. إليك ما هو، ومن يحتاجه، وكيف تستعد له.",
      sections: [
        {
          h: "ما هو ترخيص وزارة الاستثمار؟",
          p: [
            "ترخيص وزارة الاستثمار هو الترخيص الذي تصدره وزارة الاستثمار السعودية (الهيئة العامة للاستثمار سابقًا)، ويخوّل الشركة أو الفرد الأجنبي الاستثمار في المملكة وممارسة نشاط تجاري محدد.",
            "ولا يمكن للمستثمر الأجنبي تسجيل شركة لدى وزارة التجارة دونه، فهو الخطوة الرسمية الأولى في تأسيس الشركات الأجنبية في السعودية.",
          ],
        },
        {
          h: "من يحتاج إلى ترخيص وزارة الاستثمار؟",
          p: [
            "تحتاج كل شركة فيها ملكية أجنبية إلى ترخيص استثمار، سواء امتلك الشريك الأجنبي الشركة كلها أو حصة منها. وينطبق ذلك على الشركات ذات المسؤولية المحدودة الجديدة، وفروع الشركات الأجنبية، وشركات المساهمة التي فيها شركاء أجانب.",
            "أما المواطنون السعوديون، وفي أغلب الحالات مواطنو دول الخليج، فيستثمرون دون ترخيص استثمار ويسجّلون مباشرة لدى وزارة التجارة.",
          ],
        },
        {
          h: "فئات التراخيص",
          p: [
            "يصدر الترخيص لنشاط محدد، لذا فاختيار الفئة الصحيحة مهم. وتشمل الفئات مجالات مثل الخدمات والتجارة والصناعة والأنشطة المهنية، إلى جانب تراخيص متخصصة مثل تراخيص رواد الأعمال والمقرات الإقليمية.",
            "وبعض الأنشطة لها شروط إضافية، مثل رأس المال أو الشريك السعودي أو موافقات جهات أخرى. والتأكد منها قبل التقديم يجنّبك رفض الطلب وهدر الرسوم.",
          ],
        },
        {
          h: "المستندات المطلوبة",
          p: ["تختلف المتطلبات حسب النشاط، لكن أغلب طلبات الشركات الأجنبية تشمل:"],
          list: [
            "السجل التجاري أو شهادة تأسيس الشركة الأم",
            "عقد تأسيس الشركة الأم",
            "قرار مجلس الإدارة بالموافقة على الاستثمار وتعيين المدير",
            "آخر قوائم مالية مدققة للشركة الأم",
            "صورة جواز سفر المدير المعيّن",
            "وكالة للشخص الذي يتولى تقديم الطلب",
          ],
          after:
            "يجب توثيق المستندات الصادرة خارج السعودية بالأبوستيل (إذا كانت دولة الإصدار عضوًا في اتفاقية الأبوستيل) أو تصديقها من السفارة السعودية، ثم ترجمتها إلى العربية.",
        },
        {
          h: "كيف يتم تقديم الطلب",
          list: [
            "تأكيد النشاط ورمزه (ISIC) وإتاحته للتملك الأجنبي",
            "تجهيز المستندات وتوثيقها أو تصديقها وترجمتها",
            "تقديم الطلب عبر بوابة وزارة الاستثمار الإلكترونية",
            "الرد على أي استفسارات أو طلبات إضافية من الوزارة",
            "سداد رسوم الترخيص واستلامه",
            "استخدام الترخيص لتسجيل الشركة واستخراج السجل التجاري",
          ],
        },
        {
          h: "الرسوم والتجديد",
          p: [
            "تفرض وزارة الاستثمار رسومًا على الترخيص، ويجب أن يبقى ساريًا ويُجدَّد لتستمر الشركة في العمل. وتختلف الرسوم ومدة الصلاحية حسب نوع الترخيص وتحدّثها الوزارة من وقت لآخر، لذا نؤكد لك الأرقام الحالية عند إعداد عرض السعر.",
          ],
        },
        {
          h: "كيف تساعدك شركة الأمان فينتشرز",
          p: [
            "نتحقق من نشاطك وأهليتك، ونجهّز مستنداتك ونوثّقها، ونقدّم طلب الترخيص، ونتابع ملفك حتى السجل التجاري والتسجيلات التي تليه، مع مستشار واحد من البداية حتى النهاية.",
          ],
        },
      ],
      faqs: [
        {
          q: "كم يستغرق ترخيص وزارة الاستثمار؟",
          a: "بعد تقديم مستندات مكتملة وموثّقة بشكل صحيح تسير معالجة الطلب بسرعة، وأغلب التأخير يأتي من تجهيز المستندات وتوثيقها في الخارج، ولهذا نبدأ بها.",
        },
        {
          q: "هل يمكن للأفراد الحصول على الترخيص أم للشركات فقط؟",
          a: "يمكن للشركات والأفراد الأجانب التقديم، وتختلف المستندات: إذ يقدّم الأفراد مستنداتهم الشخصية بدلًا من أوراق الشركة الأم.",
        },
        {
          q: "هل أحتاج إلى سجل تجاري بعد ترخيص الاستثمار؟",
          a: "نعم. ترخيص الاستثمار يسمح بالاستثمار، والسجل التجاري من وزارة التجارة هو ما يُنشئ الشركة، وتحتاج إلى الاثنين.",
        },
      ],
    },
  },
  {
    slug: "llc-vs-branch-saudi-arabia",
    date: "2026-12-17",
    en: {
      title: "LLC vs Branch Office in Saudi Arabia: Which to Choose?",
      description:
        "Compare a Saudi limited liability company with a branch of a foreign company: liability, ownership, activities, tax and setup, to choose the right structure.",
      excerpt: "The two most common routes for foreign companies entering Saudi Arabia work very differently. This comparison helps you choose before you apply.",
      sections: [
        {
          h: "Two routes into the Saudi market",
          p: [
            "Foreign investors setting up in Saudi Arabia usually choose between a limited liability company (LLC) and a branch of their existing foreign company. Both need a MISA licence and a Commercial Registration, but they differ in liability, flexibility and how closely the parent company is involved.",
          ],
        },
        {
          h: "Limited liability company (LLC)",
          p: [
            "An LLC is a new Saudi legal entity, separate from its shareholders. Liability is limited to the capital each shareholder contributes, so the parent company's wider assets are protected.",
            "An LLC can have one or more shareholders, can be fully foreign-owned in many activities, and can carry out any activity it is licensed for, even if the parent does not do the same business abroad.",
          ],
        },
        {
          h: "Branch of a foreign company",
          p: [
            "A branch is an extension of the parent company, not a separate entity. The parent is fully liable for the branch's obligations, and the branch generally carries out the same activities as the parent.",
            "Branches suit companies that want to deliver a defined project or contract under their established name and track record.",
          ],
        },
        {
          h: "Key differences at a glance",
          list: [
            "Legal status: an LLC is a separate Saudi entity; a branch is part of the foreign parent",
            "Liability: limited to capital in an LLC; the parent carries full liability for a branch",
            "Activities: an LLC can take on any licensed activity; a branch follows the parent's activities",
            "Documents: both need attested parent company documents; a branch relies more heavily on the parent's records",
            "Exit: an LLC is liquidated as a company; a branch is closed by the parent",
          ],
        },
        {
          h: "Tax and Zakat",
          p: [
            "In both structures, profits attributable to foreign ownership are subject to Saudi corporate income tax, and the share owned by Saudi or GCC shareholders is subject to Zakat. Both must also register for VAT once they reach the threshold.",
            "The final tax position depends on your structure and any double tax treaty with your home country, so take advice before choosing.",
          ],
        },
        {
          h: "Which one is right for you?",
          p: [
            "Choose an LLC if you want limited liability, plan a long-term presence or will run activities different from your parent company. Choose a branch if you are delivering a specific contract and want to work under the parent's name and credentials.",
            "Map your activity, timeline and appetite for risk with an advisor before deciding. We compare both routes for your case and give you a written recommendation.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can I change from a branch to an LLC later?",
          a: "Changing structure later is possible in some cases, but it means new approvals, registrations and paperwork. It is simpler and cheaper to choose the right structure at the start.",
        },
        {
          q: "Which is faster to set up?",
          a: "Timelines are similar, because both need a MISA licence and a Commercial Registration. The biggest factor is how quickly the parent company's documents are attested and translated.",
        },
      ],
    },
    ar: {
      title: "شركة ذات مسؤولية محدودة أم فرع شركة أجنبية في السعودية؟",
      description:
        "مقارنة بين الشركة ذات المسؤولية المحدودة وفرع الشركة الأجنبية في السعودية: المسؤولية، والملكية، والأنشطة، والضرائب، والتأسيس، لاختيار الكيان المناسب.",
      excerpt: "المساران الأكثر شيوعًا لدخول الشركات الأجنبية إلى السعودية يختلفان كثيرًا. تساعدك هذه المقارنة على الاختيار قبل التقديم.",
      sections: [
        {
          h: "مساران لدخول السوق السعودي",
          p: [
            "يختار المستثمرون الأجانب عادةً بين تأسيس شركة ذات مسؤولية محدودة أو فتح فرع لشركتهم الأجنبية القائمة. ويحتاج كلاهما إلى ترخيص استثمار وسجل تجاري، لكنهما يختلفان في المسؤولية والمرونة ومدى ارتباط الشركة الأم.",
          ],
        },
        {
          h: "الشركة ذات المسؤولية المحدودة",
          p: [
            "الشركة ذات المسؤولية المحدودة كيان قانوني سعودي جديد مستقل عن الشركاء، وتقتصر مسؤولية كل شريك على حصته في رأس المال، فتبقى أصول الشركة الأم الأخرى محمية.",
            "ويمكن أن يكون لها شريك واحد أو أكثر، ويمكن تملّكها بالكامل للأجانب في كثير من الأنشطة، وممارسة أي نشاط مرخّص لها حتى لو لم تمارسه الشركة الأم في الخارج.",
          ],
        },
        {
          h: "فرع الشركة الأجنبية",
          p: [
            "الفرع امتداد للشركة الأم وليس كيانًا مستقلًا، وتتحمل الشركة الأم كامل التزاماته، ويمارس الفرع عادةً أنشطة الشركة الأم نفسها.",
            "ويناسب الفرع الشركات التي تريد تنفيذ مشروع أو عقد محدد باسمها وسجلها المعروف.",
          ],
        },
        {
          h: "أهم الفروق باختصار",
          list: [
            "الوضع القانوني: الشركة كيان سعودي مستقل، والفرع جزء من الشركة الأم الأجنبية",
            "المسؤولية: محدودة برأس المال في الشركة، وكاملة على الشركة الأم في الفرع",
            "الأنشطة: الشركة تمارس أي نشاط مرخّص، والفرع يتبع أنشطة الشركة الأم",
            "المستندات: يحتاج كلاهما إلى مستندات موثّقة للشركة الأم، ويعتمد الفرع عليها أكثر",
            "الخروج: تُصفّى الشركة ككيان، ويُغلق الفرع بقرار من الشركة الأم",
          ],
        },
        {
          h: "الضريبة والزكاة",
          p: [
            "في الحالتين تخضع الأرباح العائدة للملكية الأجنبية لضريبة الدخل في السعودية، وتخضع حصة الشركاء السعوديين أو الخليجيين للزكاة، ويجب على كليهما التسجيل في ضريبة القيمة المضافة عند بلوغ الحد المقرر.",
            "ويعتمد الوضع الضريبي النهائي على الكيان وأي اتفاقية لتجنب الازدواج الضريبي مع بلدك، لذا استشر مختصًا قبل الاختيار.",
          ],
        },
        {
          h: "أيهما يناسبك؟",
          p: [
            "اختر الشركة ذات المسؤولية المحدودة إذا أردت مسؤولية محدودة، أو وجودًا طويل الأمد، أو أنشطة مختلفة عن الشركة الأم. واختر الفرع إذا كنت تنفّذ عقدًا محددًا وتريد العمل باسم الشركة الأم وسجلها.",
            "حدّد نشاطك وجدولك الزمني ومدى تقبّلك للمخاطر مع مستشار قبل القرار، ونحن نقارن لك المسارين لحالتك ونقدّم توصية مكتوبة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يمكن التحول من فرع إلى شركة لاحقًا؟",
          a: "قد يكون ذلك ممكنًا في بعض الحالات، لكنه يعني موافقات وتسجيلات وأوراقًا جديدة، والأسهل والأوفر اختيار الكيان المناسب من البداية.",
        },
        {
          q: "أيهما أسرع في التأسيس؟",
          a: "المدة متقاربة لأن كليهما يحتاج إلى ترخيص استثمار وسجل تجاري، والعامل الأهم هو سرعة توثيق مستندات الشركة الأم وترجمتها.",
        },
      ],
    },
  },
  {
    slug: "vat-registration-saudi-arabia",
    date: "2026-12-17",
    en: {
      title: "VAT Registration in Saudi Arabia: Guide for New Companies",
      description:
        "When a new company in Saudi Arabia must register for VAT, the SAR 375,000 and SAR 187,500 thresholds, how to register with ZATCA, and e-invoicing basics.",
      excerpt: "VAT applies to most goods and services in Saudi Arabia. Here is when your new company must register with ZATCA, and what comes after.",
      sections: [
        {
          h: "VAT in Saudi Arabia",
          p: [
            "Saudi Arabia applies value added tax (VAT) to most goods and services at a standard rate of 15%. It is administered by the Zakat, Tax and Customs Authority (ZATCA).",
            "Every new company should check its VAT position as soon as it starts trading, because registration depends on the value of its taxable supplies.",
          ],
        },
        {
          h: "When must you register?",
          list: [
            "Mandatory: when taxable supplies over the past 12 months exceed SAR 375,000, or are expected to exceed it over the next 12 months",
            "Voluntary: available when taxable supplies or expenses exceed SAR 187,500",
            "Below SAR 187,500: registration is not available, and you cannot charge VAT",
          ],
          after: "Thresholds are set by ZATCA and can change, so we confirm the current rules when we review your case.",
        },
        {
          h: "How to register with ZATCA",
          list: [
            "Obtain your Commercial Registration and create your ZATCA account",
            "Submit the VAT registration application on the ZATCA portal",
            "Provide company details, expected revenue and bank information",
            "Receive your VAT registration certificate and tax number",
          ],
        },
        {
          h: "After registration: returns and e-invoicing",
          p: [
            "Registered companies file periodic VAT returns, monthly or quarterly depending on their size, and pay the VAT due. Invoices must meet ZATCA's e-invoicing (FATOORA) requirements, which are being rolled out in phases.",
            "Late registration, late filing and incorrect invoices can lead to penalties, so it pays to set up your bookkeeping correctly from day one.",
          ],
        },
        {
          h: "How we help",
          p: [
            "Our VAT and accounting team registers your company with ZATCA, keeps your books, prepares and files your returns, and makes sure your invoices meet the e-invoicing rules.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does a new company have to register for VAT immediately?",
          a: "Only if it expects taxable supplies above SAR 375,000 over the next 12 months, or chooses to register voluntarily once eligible. Otherwise it registers when it crosses the threshold.",
        },
        {
          q: "Is VAT the same as Zakat?",
          a: "No. VAT is a tax on supplies of goods and services; Zakat is an annual levy on the Saudi and GCC-owned share of a business. Both are administered by ZATCA.",
        },
      ],
    },
    ar: {
      title: "التسجيل في ضريبة القيمة المضافة في السعودية للشركات الجديدة",
      description:
        "متى يجب على الشركة الجديدة في السعودية التسجيل في ضريبة القيمة المضافة، وحدّا 375,000 و187,500 ريال، وكيفية التسجيل لدى الهيئة، وأساسيات الفوترة الإلكترونية.",
      excerpt: "تُطبَّق ضريبة القيمة المضافة على أغلب السلع والخدمات في السعودية. إليك متى يجب على شركتك الجديدة التسجيل لدى الهيئة، وما الذي يلي ذلك.",
      sections: [
        {
          h: "ضريبة القيمة المضافة في السعودية",
          p: [
            "تطبّق السعودية ضريبة القيمة المضافة على أغلب السلع والخدمات بنسبة أساسية قدرها 15%، وتديرها هيئة الزكاة والضريبة والجمارك.",
            "وينبغي لكل شركة جديدة أن تتحقق من وضعها الضريبي فور بدء نشاطها، لأن التسجيل يعتمد على قيمة توريداتها الخاضعة للضريبة.",
          ],
        },
        {
          h: "متى يجب التسجيل؟",
          list: [
            "إلزامي: عندما تتجاوز التوريدات الخاضعة للضريبة خلال 12 شهرًا الماضية 375,000 ريال، أو يُتوقع تجاوزها خلال 12 شهرًا القادمة",
            "اختياري: متاح عندما تتجاوز التوريدات أو المصروفات الخاضعة للضريبة 187,500 ريال",
            "أقل من 187,500 ريال: لا يتاح التسجيل، ولا يمكنك تحصيل الضريبة",
          ],
          after: "تحدد الهيئة هذه الحدود وقد تتغير، لذا نؤكد لك القواعد الحالية عند مراجعة حالتك.",
        },
        {
          h: "كيفية التسجيل لدى الهيئة",
          list: [
            "استخراج السجل التجاري وإنشاء حسابك لدى الهيئة",
            "تقديم طلب التسجيل في ضريبة القيمة المضافة عبر بوابة الهيئة",
            "إدخال بيانات الشركة والإيرادات المتوقعة والبيانات البنكية",
            "استلام شهادة التسجيل والرقم الضريبي",
          ],
        },
        {
          h: "بعد التسجيل: الإقرارات والفوترة الإلكترونية",
          p: [
            "تقدّم الشركات المسجلة إقرارات ضريبية دورية، شهرية أو ربع سنوية حسب حجمها، وتسدد الضريبة المستحقة. ويجب أن تستوفي الفواتير متطلبات الفوترة الإلكترونية (فاتورة) التي تُطبَّق على مراحل.",
            "وقد يؤدي التأخر في التسجيل أو تقديم الإقرارات أو الخطأ في الفواتير إلى غرامات، لذا من الأفضل ضبط المحاسبة بشكل صحيح من اليوم الأول.",
          ],
        },
        {
          h: "كيف نساعدك",
          p: [
            "يتولى فريق الضريبة والمحاسبة لدينا تسجيل شركتك لدى الهيئة، ومسك دفاترك، وإعداد إقراراتك وتقديمها، والتأكد من مطابقة فواتيرك لقواعد الفوترة الإلكترونية.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يجب على الشركة الجديدة التسجيل فورًا؟",
          a: "فقط إذا توقعت توريدات خاضعة للضريبة تتجاوز 375,000 ريال خلال 12 شهرًا القادمة، أو اختارت التسجيل الاختياري عند الأهلية، وإلا فتسجّل عند تجاوز الحد.",
        },
        {
          q: "هل ضريبة القيمة المضافة هي الزكاة؟",
          a: "لا. ضريبة القيمة المضافة تُفرض على توريد السلع والخدمات، والزكاة تُفرض سنويًا على حصة الملكية السعودية والخليجية في المنشأة، وتديرهما معًا هيئة الزكاة والضريبة والجمارك.",
        },
      ],
    },
  },
  {
    slug: "document-attestation-saudi-company-formation",
    date: "2026-12-17",
    en: {
      title: "Document Attestation for Company Formation in Saudi Arabia",
      description:
        "Which documents need an apostille or attestation to set up a company in Saudi Arabia, how the process works, and why Arabic translation is required.",
      excerpt: "Most delays in Saudi company formation start with paperwork from abroad. Here is how to get your documents accepted the first time.",
      sections: [
        {
          h: "Why attestation matters",
          p: [
            "Saudi authorities accept documents issued abroad only once their authenticity has been confirmed. For company formation, that means your parent company papers and shareholder documents must be apostilled or legalised, then translated into Arabic.",
            "Document preparation is often the longest part of company formation, so it pays to start early and get it right the first time.",
          ],
        },
        {
          h: "Apostille or embassy legalisation?",
          p: [
            "Saudi Arabia has joined the Hague Apostille Convention, which entered into force for the Kingdom on 7 December 2022. If your documents come from another member country, an apostille from that country's competent authority replaces the longer embassy legalisation chain.",
            "If the issuing country is not a member, documents follow the traditional route: notarisation, authentication by that country's foreign ministry, then legalisation by the Saudi embassy or consulate.",
          ],
        },
        {
          h: "Documents that usually need it",
          list: [
            "Commercial registration or certificate of incorporation of the parent company",
            "Articles and memorandum of association",
            "Board resolutions approving the Saudi investment",
            "Audited financial statements",
            "Powers of attorney",
            "Personal documents of shareholders or managers, where required",
          ],
        },
        {
          h: "Arabic translation",
          p: [
            "Documents in other languages must be translated into Arabic by a licensed translator. The translation must match the attested original exactly, including names, dates and figures, or the file may be returned.",
          ],
        },
        {
          h: "Tips to avoid delays",
          list: [
            "Check that names, dates and registration numbers match across all documents",
            "Make sure the board resolution names the activity and manager exactly as in your application",
            "Use recently issued documents, as older certificates may not be accepted",
            "Keep certified copies of everything you submit",
          ],
        },
        {
          h: "How we help",
          p: [
            "We tell you exactly which documents you need, check them before they are attested, handle the Arabic translation and submit them with your application. Attestation and translation are part of our business setup services.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do personal documents also need attestation?",
          a: "Often, yes. Educational certificates and personal documents used for visas or professional registration in Saudi Arabia usually need attestation too, and we handle those as well.",
        },
        {
          q: "Can documents issued abroad be attested inside Saudi Arabia?",
          a: "No. Documents issued abroad are apostilled or legalised in the country that issued them. Documents issued in Saudi Arabia for use abroad can be apostilled in the Kingdom.",
        },
      ],
    },
    ar: {
      title: "تصديق المستندات لتأسيس شركة في السعودية",
      description:
        "ما المستندات التي تحتاج إلى أبوستيل أو تصديق لتأسيس شركة في السعودية، وكيف تتم الإجراءات، ولماذا تلزم الترجمة إلى العربية، في دليل مبسّط.",
      excerpt: "يبدأ أغلب التأخير في تأسيس الشركات في السعودية من الأوراق الصادرة في الخارج. إليك كيف تُقبل مستنداتك من المرة الأولى.",
      sections: [
        {
          h: "لماذا يهم التصديق",
          p: [
            "لا تقبل الجهات السعودية المستندات الصادرة في الخارج إلا بعد التحقق من صحتها. وفي تأسيس الشركات يعني ذلك توثيق أوراق الشركة الأم ومستندات الشركاء بالأبوستيل أو تصديقها، ثم ترجمتها إلى العربية.",
            "وغالبًا ما يكون تجهيز المستندات أطول مراحل التأسيس، لذا من الأفضل البدء مبكرًا وإنجازه بشكل صحيح من المرة الأولى.",
          ],
        },
        {
          h: "أبوستيل أم تصديق من السفارة؟",
          p: [
            "انضمت السعودية إلى اتفاقية لاهاي للأبوستيل التي دخلت حيز التنفيذ في المملكة في 7 ديسمبر 2022. فإذا كانت مستنداتك صادرة من دولة عضو، تحل شهادة الأبوستيل من الجهة المختصة في تلك الدولة محل سلسلة التصديق الأطول عبر السفارة.",
            "وإذا لم تكن دولة الإصدار عضوًا، تتبع المستندات المسار التقليدي: التوثيق لدى كاتب العدل، ثم تصديق وزارة خارجية تلك الدولة، ثم تصديق السفارة أو القنصلية السعودية.",
          ],
        },
        {
          h: "المستندات التي تحتاج عادةً إلى ذلك",
          list: [
            "السجل التجاري أو شهادة تأسيس الشركة الأم",
            "عقد التأسيس والنظام الأساسي",
            "قرارات مجلس الإدارة بالموافقة على الاستثمار في السعودية",
            "القوائم المالية المدققة",
            "الوكالات",
            "المستندات الشخصية للشركاء أو المديرين عند الحاجة",
          ],
        },
        {
          h: "الترجمة إلى العربية",
          p: [
            "يجب ترجمة المستندات المحررة بلغات أخرى إلى العربية لدى مترجم معتمد، ويجب أن تطابق الترجمة الأصل الموثّق تمامًا، بما في ذلك الأسماء والتواريخ والأرقام، وإلا قد يُعاد الملف.",
          ],
        },
        {
          h: "نصائح لتجنب التأخير",
          list: [
            "تأكد من تطابق الأسماء والتواريخ وأرقام التسجيل في جميع المستندات",
            "تأكد أن قرار مجلس الإدارة يذكر النشاط والمدير كما في طلبك تمامًا",
            "استخدم مستندات حديثة الإصدار، فقد لا تُقبل الشهادات القديمة",
            "احتفظ بنسخ معتمدة من كل ما تقدّمه",
          ],
        },
        {
          h: "كيف نساعدك",
          p: [
            "نحدد لك المستندات المطلوبة بدقة، ونراجعها قبل توثيقها، ونتولى ترجمتها إلى العربية، ونقدّمها مع طلبك. فالتصديق والترجمة جزء من خدمات تأسيس الأعمال لدينا.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تحتاج المستندات الشخصية أيضًا إلى تصديق؟",
          a: "غالبًا نعم. فالشهادات التعليمية والمستندات الشخصية المستخدمة للتأشيرات أو التسجيل المهني في السعودية تحتاج عادةً إلى تصديق، ونتولاها أيضًا.",
        },
        {
          q: "هل يمكن تصديق المستندات الأجنبية داخل السعودية؟",
          a: "لا. تُوثَّق المستندات الأجنبية بالأبوستيل أو تُصدَّق في الدولة التي أصدرتها، أما المستندات الصادرة في السعودية لاستخدامها في الخارج فيمكن توثيقها بالأبوستيل داخل المملكة.",
        },
      ],
    },
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Gregorian date in the page language (ar-SA defaults to the Hijri calendar, so force Gregorian). */
export const formatDate = (date: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));

/** Rough reading time at ~200 words a minute. */
export const readMinutes = (c: PostContent) => {
  const text = [c.excerpt, ...c.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? []), s.after ?? ""]), ...c.faqs.flatMap((f) => [f.q, f.a])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
};
