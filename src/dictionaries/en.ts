const en = {
  // SEO: titles <= ~60 chars incl. the " | Al Aman Ventures" suffix, descriptions 120-160 chars.
  seo: {
    home: {
      title: "Business Setup in Saudi Arabia | Al Aman Ventures",
      description:
        "Company formation, PRO, VAT and accounting, real estate, construction, and travel and visa services in Saudi Arabia, from one trusted team in Madinah.",
    },
    about: {
      title: "About Our Madinah Business Advisory",
      description:
        "Al Aman Ventures is a Madinah-based partner bringing business setup, PRO services, real estate, construction, and travel and visa services under one roof.",
    },
    contact: {
      title: "Contact a Business Advisor in Madinah",
      description:
        "Talk to an advisor in Madinah on WhatsApp, phone or email about company setup, PRO, VAT, property, or travel and visas. Free first consultation.",
    },
    servicesIndex: {
      title: "Our Services in Madinah & Saudi Arabia",
      description:
        "Business setup, PRO, VAT, translation and attestation; real estate, leasing and construction; flights, hotels and visit visas. All from one Madinah team.",
    },
    services: {
      "business-setup": {
        title: "PRO, VAT & Business Setup Services in KSA",
        description:
          "Company formation, MISA registration and CR, PRO services, VAT registration and accounting, official translation and document attestation in Saudi Arabia.",
      },
      "real-estate": {
        title: "Property, Leasing & Construction in KSA",
        description:
          "Real estate advisory, office and residential leasing, property purchase and sale, and construction projects across Saudi Arabia, with Ejar registration.",
      },
      travel: {
        title: "Flights, Hotels & Visit Visas in Madinah",
        description:
          "Air ticketing, hotel booking and visit visa services for all countries, from Madinah. One team handles your bookings, documents and visa applications.",
      },
    },
  },
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
    blog: "Insights",
    cta: "Book a consultation",
    menu: "Menu",
    close: "Close menu",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Business setup in Saudi Arabia",
    title: "Start, grow and invest in Saudi Arabia with confidence",
    subtitle:
      "From company formation and government paperwork to your office and your next trip, we handle every step so you can focus on building your business.",
    primary: "Talk to an advisor",
    secondary: "Explore our services",
  },
  trust: {
    title: "Government platforms we work with every day",
    items: ["MISA", "Ministry of Commerce", "ZATCA", "GOSI", "Qiwa", "Muqeem", "Ejar"],
  },
  // Facts about the offer itself, not track-record claims: 3 categories, 12 offerings (sum of services.*.offerings).
  stats: [
    { value: "3", label: "Service areas" },
    { value: "12", label: "Services under one roof" },
    { value: "3", label: "Languages: Arabic, English & Urdu" },
    { value: "1", label: "Point of contact per client" },
  ],
  servicesSection: {
    eyebrow: "What we do",
    title: "Everything your business needs in the Kingdom, under one roof.",
    subtitle: "Business setup, property and travel, delivered by one accountable team.",
    learnMore: "Learn more",
  },
  services: {
    "business-setup": {
      title: "Business Setup & PRO Services",
      short: "Company formation, PRO and government services, VAT and accounting, translation and document attestation.",
      intro:
        "Starting and running a company in Saudi Arabia means dealing with many authorities, filings and documents. We handle the paperwork end to end, from your MISA registration and commercial registration to monthly VAT returns, so you can focus on your business.",
      offerings: [
        { title: "Company formation", desc: "End to end, from your MISA investment registration and commercial registration to activating all your government portals and opening your company bank account." },
        { title: "PRO services", desc: "Government transactions handled for you: Iqama, work visas, renewals, Qiwa, Muqeem and Chamber of Commerce." },
        { title: "VAT & accounting", desc: "ZATCA VAT registration and returns, bookkeeping, Zakat filing and financial statements." },
        { title: "Translation", desc: "Official Arabic–English translation of contracts, licences, certificates and corporate documents." },
        { title: "Attestation", desc: "Attestation of educational, commercial and personal documents through the relevant ministries and embassies." },
      ],
      process: [
        { title: "Consultation", desc: "We confirm your activity, entity type and the documents you need." },
        { title: "Documents", desc: "We prepare, translate and attest your paperwork." },
        { title: "Registration", desc: "We complete your MISA registration, CR and government registrations." },
        { title: "Ongoing support", desc: "PRO, VAT and accounting, handled every month." },
      ],
      faqs: [
        { q: "Can a foreign investor own 100% of a Saudi company?", a: "In most activities, yes. After registering with MISA, foreign investors can fully own companies in many sectors. We confirm eligibility for your specific activity." },
        { q: "Do you handle VAT registration and returns?", a: "Yes. We register your company with ZATCA, keep your books and prepare and file your VAT returns on time." },
        { q: "Which documents can you attest?", a: "Educational certificates, commercial documents such as powers of attorney and company papers, and personal documents. Tell us the document and the country it is from." },
        { q: "Do I need to be in Saudi Arabia during setup?", a: "Much of the process can be handled on your behalf through a power of attorney. We tell you exactly when your presence is required." },
      ],
    },
    "real-estate": {
      title: "Real Estate & Construction",
      short: "Real estate advisory, leasing, property purchase and sale, and construction projects across the Kingdom.",
      intro:
        "Whether you need an office for your licence, a home for your family or an investment property, the right decision needs local knowledge. We advise, negotiate and manage the whole process, and deliver construction projects from plan to handover.",
      offerings: [
        { title: "Real estate advisory", desc: "Market insight, valuations and due diligence before you commit." },
        { title: "Leasing", desc: "Offices, retail, warehouses and residential units, with Ejar contract registration." },
        { title: "Property purchase & sale", desc: "We find buyers and sellers, negotiate terms and coordinate the transfer of title." },
        { title: "Construction", desc: "Building and fit-out projects managed end to end: design, licensed contractors, permits and handover." },
      ],
      process: [
        { title: "Brief", desc: "We understand your budget, location and requirements." },
        { title: "Options", desc: "We present vetted properties or a project plan." },
        { title: "Negotiate", desc: "We secure fair terms and review every contract." },
        { title: "Handover", desc: "Ejar registration, transfer of title or project handover." },
      ],
      faqs: [
        { q: "Can you find an office that meets my company's licensing needs?", a: "Yes. We shortlist properties that meet the requirements for your commercial registration and municipal licence." },
        { q: "Do you help with buying and selling property?", a: "Yes. We advise on price, find the right buyer or property, negotiate and coordinate the transfer of title." },
        { q: "What kind of construction projects do you take on?", a: "Residential and commercial building and fit-out projects. Share your plot or space and we prepare a scope, budget and timeline." },
      ],
    },
    travel: {
      title: "Travel & Visa Services",
      short: "Air tickets, hotel bookings and visit visa services for all countries, handled by one team.",
      intro:
        "Business trips, family visits and holidays all start with the same paperwork. We book your flights and hotels at competitive rates and prepare your visit visa application for any country, so you travel with everything in order.",
      offerings: [
        { title: "Air ticketing", desc: "Flights on all major airlines, for business and leisure, with changes handled for you." },
        { title: "Hotel booking", desc: "Hotels and serviced apartments worldwide, matched to your budget and itinerary." },
        { title: "Visit visas, all countries", desc: "Document checklist, application forms, appointments and follow-up for visit visas to any country." },
      ],
      process: [
        { title: "Tell us your trip", desc: "Destination, dates and number of travellers." },
        { title: "Options & checklist", desc: "Flight and hotel options, plus the visa documents you need." },
        { title: "Apply & book", desc: "We submit your visa application and confirm your bookings." },
        { title: "Travel", desc: "Tickets, vouchers and visa ready before you fly." },
      ],
      faqs: [
        { q: "Which countries can you arrange visit visas for?", a: "All countries. Requirements and processing times differ by embassy, so we send you an exact document checklist for your destination." },
        { q: "Can you guarantee my visa?", a: "No one can: the final decision belongs to the embassy. We make sure your application is complete and correct, which gives it the best chance." },
        { q: "Do you book travel for companies?", a: "Yes. We handle flights, hotels and visas for business teams as well as individuals and families." },
      ],
    },
  },
  why: {
    eyebrow: "Why Al Aman",
    title: "Built on trust, focused on results",
    items: [
      { title: "Local expertise", desc: "Deep knowledge of Saudi regulations, authorities and business culture." },
      { title: "One accountable team", desc: "Business setup, real estate and travel, coordinated by one point of contact." },
      { title: "Transparent pricing", desc: "Clear scope and fees agreed upfront. No surprises." },
      { title: "Multilingual service", desc: "We work in Arabic, English and Urdu, in documents and in meetings." },
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "From first call to open for business.",
    steps: [
      {
        title: "Consultation & structure",
        tags: ["Free consultation"],
      },
      {
        title: "Investment registration",
        tags: ["MISA"],
      },
      {
        title: "Commercial Registration",
        tags: ["Ministry of Commerce"],
      },
      {
        title: "Government registrations",
        tags: ["ZATCA", "GOSI", "Qiwa", "Chamber of Commerce"],
      },
      {
        title: "Office, bank & people",
        tags: ["Ejar", "Muqeem"],
      },
    ],
    finish: "Open for business",
  },
  cta: {
    title: "One message away from your Commercial Registration.",
    subtitle: "Pick what you need. WhatsApp opens with your message already written, and an advisor replies within one business day. The first consultation is on us.",
    whatsapp: "Chat on WhatsApp",
    advisor: "Al Aman advisor",
    status: "Replies within one business day",
    greeting: "Ahlan! What are you planning to build in the Kingdom?",
    options: [
      { label: "Set up my company", message: "Hello Al Aman Ventures, I'd like to set up a company in Saudi Arabia." },
      { label: "Find an office or property", message: "Hello Al Aman Ventures, I'm looking for an office or property in Saudi Arabia." },
      { label: "Book a flight or visa", message: "Hello Al Aman Ventures, I need help with a flight, hotel or visit visa." },
      { label: "Something else", message: "Hello Al Aman Ventures, I have a question about doing business in Saudi Arabia." },
    ],
    emailAlt: "Prefer email?",
  },
  servicePage: {
    offeringsTitle: "What's included",
    processTitle: "How it works",
    faqTitle: "Frequently asked questions",
    otherServices: "Other services",
  },
  about: {
    title: "A Saudi partner built on a single promise: safety.",
    subtitle: "We help investors and entrepreneurs enter, establish and grow in the Kingdom, with one accountable team from first idea to fully operational.",
    nameLabel: "The name",
    nameWord: "أمان",
    nameTranslit: "a·mān",
    nameType: "noun, Arabic",
    nameMeaning: "Peace; safety; security; protection.",
    storyTitle: "Why we exist",
    story: [
      "Doing business in a new market should not feel like a risk you take alone. We founded Al Aman Ventures so investors arriving in Saudi Arabia, and Saudi entrepreneurs building at home, have a partner who makes every step clear and every commitment kept.",
      "As the Kingdom opens new sectors under Vision 2030, opportunity moves fast and regulations evolve. We bring business setup, real estate and travel services together, so our clients deal with one team that sees the whole picture and answers for all of it.",
    ],
    glanceTitle: "At a glance",
    glance: [
      { label: "Headquarters", value: "Madinah, Kingdom of Saudi Arabia" },
      { label: "Commercial Registration", value: "7054056481" },
      { label: "Established", value: "2026" },
      { label: "Working languages", value: "Arabic · English · Urdu" },
      { label: "Practice areas", value: "Business setup · Real estate · Travel & visas" },
      { label: "Coverage", value: "Major cities across the Kingdom" },
    ],
    missionTitle: "Mission",
    mission: "To make establishing and growing a business in Saudi Arabia simple, transparent and secure.",
    visionTitle: "Vision",
    vision: "To be the most trusted gateway for investors building their future in the Kingdom.",
    valuesTitle: "The principles we work by",
    values: [
      { title: "Integrity", desc: "Honest advice, even when it is not what you want to hear. If something will not work, we say so before you spend on it." },
      { title: "Clarity", desc: "Plain language, fixed fees and realistic timelines, agreed in writing before any work begins." },
      { title: "Commitment", desc: "One named advisor owns your file from start to finish, and is reachable when you need them." },
      { title: "Precision", desc: "Government files are unforgiving. We check every document twice so yours are accepted the first time." },
    ],
    founder: {
      label: "A message from our founder",
      name: "Ushama Adam Saboowala (Sufyan Madni)",
      role: "Founder & Chairman",
      photo: "/founder_alaman_ventures_Ushama_Adam_Saboowala.jpeg",
      message: [
        "When we chose the name Al Aman, we chose a promise. Amān means peace, safety, security and protection, and that is what every client should feel when they hand us their file.",
        "Whether you are registering a company, securing a property or arranging travel for your family, the work behind it is detailed and often unfamiliar. Our job is to carry that weight for you: to explain every step plainly, to agree fees before we begin, and to see every matter through to the end.",
        "From our office in Madinah, we serve investors, entrepreneurs and families across the Kingdom. We measure our success by one thing: clients who return, and who send us the people they trust.",
      ],
      signoff: "I look forward to welcoming you.",
    },
    teamTitle: "Leadership",
    teamSubtitle: "The people accountable for your file.",
    // TODO: real names, roles, bios. Photos are placeholders by design for now.
    team: [
      {
        name: "[Full name]",
        role: "Partner, Business Setup & Real Estate",
        bio: "[Two lines on background: years of experience in the Kingdom, sectors advised, previous roles.]",
        linkedin: "",
      },
    ],
    v2030Label: "Vision 2030",
    v2030Title: "The Kingdom is opening. We help you move early, and move correctly.",
    v2030Body: "Saudi Arabia is transforming its economy at a pace few markets have seen. These are some of the sectors where our clients are building today.",
    sectors: ["Tourism & hospitality", "Technology", "Logistics", "Manufacturing", "Healthcare", "Entertainment", "Retail & e-commerce", "Real estate & construction"],
  },
  contact: {
    title: "Speak to an advisor, not a call centre.",
    subtitle: "Every enquiry is read and answered by a member of our advisory team, in Arabic, English or Urdu, within one business day.",
    fastest: "Fastest",
    whatsappLabel: "WhatsApp",
    whatsappDesc: "Message an advisor directly",
    whatsappValue: "Start a chat",
    phoneLabel: "Phone",
    phoneDesc: "Sunday to Thursday, 9 AM – 6 PM",
    emailLabel: "Email",
    emailDesc: "For documents and detailed briefs",
    nextLabel: "What happens next",
    next: [
      { title: "We reply within one business day", desc: "An advisor reads your message and asks the questions that matter for your case." },
      { title: "Free consultation", desc: "A call, video meeting or visit to our Madinah office. We outline your options, costs and timeline." },
      { title: "A written proposal", desc: "Fixed scope, fixed fee and a realistic schedule. You decide, with no obligation." },
    ],
    prepTitle: "Get a precise answer, faster",
    prepIntro: "Include these in your first message and we can usually give you a clear answer in our first reply.",
    prep: [
      "The business activity you plan to carry out",
      "Your nationality, or where your parent company is registered",
      "Whether you need an office, and in which city",
      "Your target timeline",
    ],
    prepButton: "Send my details on WhatsApp",
    prepMessage: "Hello Al Aman Ventures. My business activity: ... / Nationality or parent company country: ... / Office needed (city): ... / Timeline: ...",
    officeLabel: "Visit us",
    officeTitle: "Our office",
    hoursTitle: "Working hours",
    hours: [
      { day: "Sunday – Thursday", time: "9:00 AM – 6:00 PM" },
      { day: "Friday – Saturday", time: "Closed" },
    ],
    appointment: "Office visits are by appointment.",
    map: "Get directions",
    waMessage: "Hello Al Aman Ventures, I would like to book a consultation.",
    emailSubject: "Consultation enquiry",
  },
  // Pillar page for the target keyword "company formation in Saudi Arabia".
  // TODO: client to review facts before launch; no fees or timelines are stated on purpose.
  formation: {
    seoTitle: "Company Formation in Saudi Arabia: Complete 2026 Guide",
    seoDescription:
      "How to set up a company in Saudi Arabia in 2026: MISA registration, commercial registration, legal structures, documents and post-registration steps explained.",
    eyebrow: "Company formation guide",
    title: "Company Formation in Saudi Arabia",
    subtitle:
      "A clear, step-by-step guide to setting up your company in the Kingdom, from MISA investment registration to your first employee. Updated for 2026.",
    updated: "Last reviewed: December 2026",
    linkLabel: "Read our complete guide to company formation in Saudi Arabia",
    startCta: "Start my company setup",
    startMessage: "Hello Al Aman Ventures, I'd like to start company formation in Saudi Arabia.",
    intro: [
      "Saudi Arabia is one of the fastest-moving markets in the world. Under Vision 2030 most sectors are open to foreign investors, and in many activities a foreign company or individual can own 100% of a Saudi entity.",
      "Setting up still means working with several authorities in the right order. This guide explains who needs which registration, which legal structure fits, the documents you will need and what happens after registration, so you know what to expect before you start.",
    ],
    tocTitle: "In this guide",
    whoTitle: "Do you need MISA registration?",
    who: [
      { title: "Foreign investors", desc: "Since February 2025, foreign companies and individuals register their investment with the Ministry of Investment (MISA) and receive an Investment Registration Certificate, which replaced the MISA licence. This comes before the company is registered." },
      { title: "Saudi and GCC nationals", desc: "Saudi citizens register directly with the Ministry of Commerce. Whether GCC nationals need MISA registration depends on the case, and we confirm it for you." },
    ],
    entitiesTitle: "Choose the right legal structure",
    entities: [
      { title: "Limited Liability Company (LLC)", desc: "The most common choice for foreign investors. One or more shareholders, liability limited to their capital, and full foreign ownership in many activities." },
      { title: "Branch of a foreign company", desc: "Lets an existing foreign company operate in the Kingdom under its own name. The parent company remains fully liable for the branch." },
      { title: "Joint Stock Company", desc: "Suited to larger investments and companies planning to raise capital. The Companies Law also offers a Simplified Joint Stock Company." },
      { title: "Regional Headquarters (RHQ)", desc: "For multinationals that manage their regional operations from Saudi Arabia, with dedicated incentives under the RHQ programme." },
    ],
    stepsTitle: "How to set up a company in Saudi Arabia, step by step",
    steps: [
      { title: "Define your activity and structure", desc: "Confirm your business activity (ISIC code), whether it is open to foreign ownership, and the right legal entity." },
      { title: "Prepare, attest and translate documents", desc: "Parent company or shareholder documents are apostilled (or legalised by the Saudi embassy) in the home country and translated into Arabic." },
      { title: "Register your investment with MISA", desc: "Submit your documents and business details to the Ministry of Investment to receive your Investment Registration Certificate." },
      { title: "Reserve the trade name and draft the articles", desc: "Reserve your company name and prepare the articles of association." },
      { title: "Register the company", desc: "Issue your Commercial Registration (CR) with the Ministry of Commerce and join the Chamber of Commerce." },
      { title: "Lease an office and get the municipal licence", desc: "Register a business address, sign your lease on Ejar and obtain the municipal licence through Balady." },
      { title: "Register with government platforms", desc: "ZATCA for Zakat and VAT, GOSI, Qiwa, Muqeem and the National Address." },
      { title: "Open a bank account and hire", desc: "Open your corporate bank account, deposit capital where required, and issue work visas and Iqamas for your team." },
    ],
    docsTitle: "Documents you will typically need",
    docsIntro: "Exact requirements depend on your activity and shareholders. As a starting point:",
    docs: [
      "Commercial registration (or equivalent) of the parent company",
      "Articles of association of the parent company",
      "Board resolution approving the Saudi investment and appointing the manager",
      "Latest audited financial statements of the parent company",
      "Passport copies of the shareholders and the appointed manager",
      "Power of attorney for the person handling the registration",
    ],
    docsNote: "Documents issued abroad must be apostilled, or legalised by the Saudi embassy if the issuing country is not part of the Apostille Convention, and translated into Arabic. We handle attestation and translation for you.",
    afterTitle: "After registration: what else is required",
    after: [
      { title: "ZATCA", desc: "Zakat, VAT and e-invoicing (FATOORA) registration." },
      { title: "GOSI", desc: "Social insurance for your employees." },
      { title: "Qiwa", desc: "Labour platform for contracts and work permits." },
      { title: "Muqeem", desc: "Residency (Iqama) management for foreign staff." },
      { title: "Balady", desc: "Municipal licence for your premises." },
      { title: "Nitaqat", desc: "Saudization targets based on your activity and size." },
    ],
    costTitle: "How much does company formation cost?",
    cost: [
      "There is no single price. The total depends on your activity, legal structure, number of shareholders, the office you choose and how many visas you need.",
      "Typical cost items are government fees (MISA registration, Commercial Registration, Chamber of Commerce and municipal licence), document attestation and translation, office rent, and professional fees.",
      "We give you a written, itemised quote before any work begins, with no hidden charges.",
    ],
    timeTitle: "How long does it take?",
    time: "Timelines depend mainly on how quickly documents are attested abroad and on your activity. Once documents are ready, the Saudi side moves quickly. We give you a realistic schedule at the start and keep you updated at every step.",
    whyTitle: "Why set up your company with Al Aman Ventures",
    why: [
      "One team for the whole journey: MISA registration, CR, PRO, VAT and accounting.",
      "Attestation and translation handled for you, so documents are accepted the first time.",
      "Office leasing through our real estate team, with Ejar registration.",
      "A fixed, written quote and one named advisor for your file.",
    ],
    faqTitle: "Company formation in Saudi Arabia: FAQs",
    faqs: [
      { q: "Can a foreigner own 100% of a company in Saudi Arabia?", a: "Yes, in most activities. After registering with MISA, many sectors allow full foreign ownership. A small number of activities are restricted or require a Saudi partner, so we confirm eligibility for your activity before you start." },
      { q: "What is the minimum capital for an LLC in Saudi Arabia?", a: "Capital requirements depend on your activity and the type of investment, and some activities have set minimums. We confirm the exact requirement for your case." },
      { q: "Do I need a Saudi partner or sponsor?", a: "Not in most activities. After registering with MISA, foreign investors can usually own the company outright without a local sponsor." },
      { q: "Do I need to be in Saudi Arabia to set up my company?", a: "Not for most steps: much of the process can be handled through a power of attorney. Some steps, such as opening the bank account, may need your presence, and we tell you exactly when." },
      { q: "Do I need an office to register a company?", a: "Yes. A registered business address is required for the municipal licence and other registrations. Our real estate team can help you find a suitable office." },
      { q: "What happens after the company is registered?", a: "You register with ZATCA, GOSI, Qiwa and Muqeem, obtain your municipal licence, open a bank account and apply for visas. We handle these registrations as part of our PRO services." },
    ],
    disclaimer: "This guide is general information, reviewed in December 2026. Regulations change, so contact us for advice on your specific case.",
  },
  blog: {
    seoTitle: "Company Formation Insights: Saudi Arabia",
    seoDescription:
      "Practical guides on company formation in Saudi Arabia: MISA registration, legal structures, VAT registration, document attestation and compliance.",
    eyebrow: "Insights",
    title: "Insights on doing business in Saudi Arabia",
    subtitle: "Practical guides on company formation, licensing, tax and compliance in the Kingdom.",
    readMore: "Read article",
    minRead: "min read",
    related: "More articles",
    faqTitle: "Frequently asked questions",
    guideTitle: "New to company formation in Saudi Arabia?",
    guideBody: "Start with our complete, step-by-step guide.",
    guideCta: "Read the guide",
    helpTitle: "Need help with your case?",
    helpBody: "Talk to an advisor on WhatsApp. The first consultation is free.",
  },
  footer: {
    tagline: "Business setup, PRO, VAT and accounting, real estate, construction, and travel and visa services in Saudi Arabia.",
    quickLinks: "Quick links",
    servicesTitle: "Services",
    madinahTitle: "Our services in Madinah",
    contactTitle: "Get in touch",
    rights: "All rights reserved.",
  },
  notFound: { title: "Page not found", back: "Back to home" },
};

export type Dict = typeof en;
export default en;
