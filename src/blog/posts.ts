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
    date: "2026-12-21",
    en: {
      title: "MISA License in Saudi Arabia: 2026 Registration Guide",
      description:
        "The MISA license is now MISA investment registration. Who must register, the documents required and how the process works for foreign investors in Saudi Arabia.",
      excerpt:
        "Since February 2025 the MISA license has been replaced by an Investment Registration Certificate. Here is what changed, who needs it and how to prepare.",
      sections: [
        {
          h: "From MISA license to MISA registration",
          p: [
            "For years, every foreign investor in Saudi Arabia started with a MISA license, the investment license issued by the Ministry of Investment (MISA, formerly SAGIA).",
            "The updated Investment Law, in force since February 2025, replaced that license with a registration. Foreign investors now register their investment with MISA and receive an Investment Registration Certificate. Existing licenses are being converted to the new certificate.",
            "Many people still search for a \"MISA license\", and the term is still widely used. In practice it now means MISA investment registration.",
          ],
        },
        {
          h: "Who needs MISA registration?",
          p: [
            "Foreign investors register their investment with MISA before registering their company with the Ministry of Commerce. This covers foreign companies and foreign individuals, whether they own all of the Saudi company or a share of it.",
            "Saudi citizens register directly with the Ministry of Commerce. How the rules apply to GCC nationals depends on the case, so we confirm it before you start.",
          ],
        },
        {
          h: "Activities and restrictions",
          p: [
            "Most activities are open to foreign investment. MISA keeps a list of excluded activities that are closed or restricted for foreign investors, and some activities carry extra conditions, such as minimum capital, a Saudi partner or approval from another authority.",
            "Confirming your activity and its ISIC code before you apply avoids a rejected application.",
          ],
        },
        {
          h: "Documents required",
          p: ["Requirements vary by activity, but most registrations by a foreign company include:"],
          list: [
            "Commercial registration or certificate of incorporation of the parent company",
            "Articles of association of the parent company",
            "Board resolution approving the investment and appointing the manager",
            "Latest audited financial statements of the parent company",
            "Passport copy of the appointed manager",
            "Power of attorney for the person handling the registration",
          ],
          after:
            "Documents issued outside Saudi Arabia must be apostilled (if the issuing country is a member of the Apostille Convention) or legalised through the Saudi embassy, and translated into Arabic.",
        },
        {
          h: "How the registration works",
          list: [
            "Confirm the activity, its ISIC code and whether it is open to foreign investment",
            "Prepare, apostille or legalise, and translate the documents",
            "Submit the registration through MISA's online services",
            "Answer any questions or additional requests from MISA",
            "Receive your Investment Registration Certificate",
            "Register your company with the Ministry of Commerce and obtain the Commercial Registration",
          ],
          after: "Government charges are set by the authorities and change from time to time. We confirm the current figures in your quote.",
        },
        {
          h: "How Al Aman Ventures helps",
          p: [
            "We check your activity and eligibility, prepare and attest your documents, file your MISA registration, and carry your file through to Commercial Registration and the registrations that follow. You deal with one advisor from start to finish.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is the MISA license still required in Saudi Arabia?",
          a: "Not in its old form. Since February 2025 foreign investors register their investment with MISA and receive an Investment Registration Certificate instead of a license.",
        },
        {
          q: "Can an individual register with MISA, or only companies?",
          a: "Both foreign companies and foreign individuals can register. Individuals provide personal documents instead of parent company papers.",
        },
        {
          q: "Do I still need a Commercial Registration after MISA registration?",
          a: "Yes. MISA registration records the investment; the Commercial Registration from the Ministry of Commerce creates the company. You need both.",
        },
      ],
    },
    ar: {
      title: "ترخيص وزارة الاستثمار في السعودية: دليل التسجيل 2026",
      description:
        "حلّ التسجيل لدى وزارة الاستثمار محل ترخيص الاستثمار. من يلزمه التسجيل، والمستندات المطلوبة، وكيف تسير الإجراءات للمستثمرين الأجانب في السعودية.",
      excerpt: "منذ فبراير 2025 حلّت شهادة تسجيل الاستثمار محل ترخيص وزارة الاستثمار. إليك ما الذي تغيّر، ومن يحتاجها، وكيف تستعد لها.",
      sections: [
        {
          h: "من ترخيص الاستثمار إلى تسجيل الاستثمار",
          p: [
            "لسنوات، كانت بداية كل مستثمر أجنبي في السعودية ترخيص وزارة الاستثمار (الهيئة العامة للاستثمار سابقًا).",
            "ثم حلّ نظام الاستثمار المحدَّث، الساري منذ فبراير 2025، محل هذا الترخيص بنظام التسجيل. فأصبح المستثمر الأجنبي يسجّل استثماره لدى وزارة الاستثمار ويحصل على شهادة تسجيل استثمار، وتُحوَّل التراخيص القائمة إلى الشهادة الجديدة.",
            "وما زال كثيرون يبحثون عن «ترخيص وزارة الاستثمار»، والمقصود به اليوم عمليًا التسجيل لدى الوزارة.",
          ],
        },
        {
          h: "من يحتاج إلى التسجيل لدى وزارة الاستثمار؟",
          p: [
            "يسجّل المستثمر الأجنبي استثماره لدى وزارة الاستثمار قبل تسجيل شركته لدى وزارة التجارة، سواء كان شركة أو فردًا، وسواء امتلك الشركة السعودية كلها أو حصة منها.",
            "أما المواطن السعودي فيسجّل مباشرةً لدى وزارة التجارة. ويختلف تطبيق الأحكام على مواطني دول الخليج بحسب الحالة، لذلك نؤكدها لك قبل البدء.",
          ],
        },
        {
          h: "الأنشطة والقيود",
          p: [
            "أغلب الأنشطة متاحة للاستثمار الأجنبي. وتحتفظ وزارة الاستثمار بقائمة أنشطة مستثناة مغلقة أو مقيّدة أمام المستثمر الأجنبي، ولبعض الأنشطة شروط إضافية مثل حد أدنى لرأس المال أو شريك سعودي أو موافقة جهة أخرى.",
            "والتأكد من نشاطك ورمزه (ISIC) قبل التقديم يجنّبك رفض الطلب.",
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
            "وكالة للشخص الذي يتولى التسجيل",
          ],
          after:
            "يجب توثيق المستندات الصادرة خارج السعودية بالأبوستيل (إذا كانت دولة الإصدار عضوًا في اتفاقية الأبوستيل) أو تصديقها من السفارة السعودية، ثم ترجمتها إلى العربية.",
        },
        {
          h: "كيف يتم التسجيل",
          list: [
            "تأكيد النشاط ورمزه (ISIC) وإتاحته للاستثمار الأجنبي",
            "تجهيز المستندات وتوثيقها أو تصديقها وترجمتها",
            "تقديم التسجيل عبر الخدمات الإلكترونية لوزارة الاستثمار",
            "الرد على أي استفسارات أو طلبات إضافية من الوزارة",
            "استلام شهادة تسجيل الاستثمار",
            "تسجيل الشركة لدى وزارة التجارة واستخراج السجل التجاري",
          ],
          after: "تحدد الجهات الحكومية رسومها وتحدّثها من وقت لآخر، ونؤكد لك الأرقام الحالية في عرض السعر.",
        },
        {
          h: "كيف تساعدك شركة الأمان فينشرز",
          p: [
            "نتحقق من نشاطك وأهليتك، ونجهّز مستنداتك ونوثّقها، ونقدّم تسجيلك لدى وزارة الاستثمار، ونتابع ملفك حتى السجل التجاري والتسجيلات التي تليه، مع مستشار واحد من البداية حتى النهاية.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل ما زال ترخيص وزارة الاستثمار مطلوبًا؟",
          a: "ليس بصيغته القديمة. منذ فبراير 2025 يسجّل المستثمر الأجنبي استثماره لدى وزارة الاستثمار ويحصل على شهادة تسجيل استثمار بدلًا من الترخيص.",
        },
        {
          q: "هل يمكن للأفراد التسجيل لدى وزارة الاستثمار أم للشركات فقط؟",
          a: "يمكن للشركات والأفراد الأجانب التسجيل، ويقدّم الأفراد مستنداتهم الشخصية بدلًا من أوراق الشركة الأم.",
        },
        {
          q: "هل أحتاج إلى سجل تجاري بعد التسجيل لدى وزارة الاستثمار؟",
          a: "نعم. التسجيل لدى وزارة الاستثمار يثبت الاستثمار، والسجل التجاري من وزارة التجارة هو ما يُنشئ الشركة، وتحتاج إلى الاثنين.",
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
            "Foreign investors setting up in Saudi Arabia usually choose between a limited liability company (LLC) and a branch of their existing foreign company. Both need MISA registration and a Commercial Registration, but they differ in liability, flexibility and how closely the parent company is involved.",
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
          a: "Timelines are similar, because both need MISA registration and a Commercial Registration. The biggest factor is how quickly the parent company's documents are attested and translated.",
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
            "يختار المستثمرون الأجانب عادةً بين تأسيس شركة ذات مسؤولية محدودة أو فتح فرع لشركتهم الأجنبية القائمة. ويحتاج كلاهما إلى تسجيل استثمار لدى وزارة الاستثمار وسجل تجاري، لكنهما يختلفان في المسؤولية والمرونة ومدى ارتباط الشركة الأم.",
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
          a: "المدة متقاربة لأن كليهما يحتاج إلى تسجيل استثمار وسجل تجاري، والعامل الأهم هو سرعة توثيق مستندات الشركة الأم وترجمتها.",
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
