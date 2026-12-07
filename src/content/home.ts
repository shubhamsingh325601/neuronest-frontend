export const homeContent = {
  hero: {
    eyebrow: "Built for UK primary schools & families — no diagnosis needed.",
    heading: "Days, not years.",
    script: "From first concern to support in place.",
    subhead:
      "NeuroNestle helps schools and families {understand} what helps a child in the moment, {nurture} progress with fair two-week trials, and {empower} every adult — without waiting for a diagnosis.",
    ctaPrimary: { label: "Explore for Families", href: "/for-parents" },
    ctaSecondary: { label: "For Schools & Clinicians", href: "/for-clinicians" },
    badges: [
      { key: "understand", label: "Help Now", icon: "brain" },
      { key: "nurture", label: "Pattern-to-Plan", icon: "hands" },
      { key: "empower", label: "Child Passport", icon: "sprout" },
    ],
    quote: "Support should start on the day someone notices.",
    imageAlt: "A parent and child reading together in a cosy woven nest.",
  },

  empathy: {
    heading: "Every child waits too long for a label.",
    script: "Support should not wait with them.",
    body: [
      "Across England, hundreds of thousands of children sit on neurodevelopmental waiting lists, spending ordinary school days with adults who want to help and do not know what will work.",
      "NeuroNestle closes the loop between noticing, helping, testing, and handing over. Any adult gets child-specific guidance in 30 seconds, tests each strategy against fixed rules, and builds a portable Child Passport owned by the family.",
    ],
    pullQuote:
      "We do not ask what is wrong with a child. We test what actually helps this child, in this setting, today.",
    pullQuoteLabel: "OUR GUIDING PRINCIPLE",
  },

  features: {
    script: "FOUR CONNECTED INNOVATIONS",
    heading: "One Learning Loop Around Every Child.",
    items: [
      {
        icon: "brain",
        tint: "coral" as const,
        title: "Help Now (30-Second Cards)",
        body: "Immediate, child-specific guidance for whoever is there — a cover teacher, teaching assistant, lunchtime supervisor, or parent — ranked by what has helped before.",
      },
      {
        icon: "shield",
        tint: "sage" as const,
        title: "Pattern-to-Plan",
        body: "Turns everyday observations and quiet signals into one small goal and a two-week trial, checked against pre-registered decision rules: keep, change, or stop.",
      },
      {
        icon: "person",
        tint: "gold" as const,
        title: "Family & Child Voice Bridge",
        body: "A portable Child Passport owned by the family, paired with simple picture check-ins for the child and a two-page Health Professional Summary.",
      },
      {
        icon: "sprout",
        tint: "coral" as const,
        title: "Whole-Child Compass",
        body: "Links Body, Mind, Social life, and Belonging across home and school using clear, explainable rules — with family privacy built in.",
      },
    ],
  },

  trust: {
    label: "Trust, Safety & Boundaries",
    heading: "Family ownership and children's privacy come first.",
    body: "NeuroNestle records everyday observations and support strategies — it never diagnoses, screens, scores, or suggests any condition. Built around UK GDPR, the ICO Children's Code, and strict safeguarding:",
    items: [
      "UK GDPR & ICO Children's Code Aligned",
      "UK-Hosted & Encrypted Data Custody",
      "Family Owns the Child Passport & Controls Access",
      "No Child Data Used to Train AI",
    ],
    cta: {
      label: "Read our Safety & Privacy Governance",
      href: "/privacy",
    },
  },

  closing: {
    script: "You do not have to wait years for clarity.",
    heading:
      "Start with what helps today, and carry what works into every classroom and new school.",
    items: [
      {
        icon: "heart",
        title: "In-the-moment confidence",
        body: "Practical cards so any adult in school or at home knows what to say and what to avoid.",
      },
      {
        icon: "chat",
        title: "Evidence without extra admin",
        body: "Assess, Plan, Do, and Review records are produced automatically from everyday trials.",
      },
      {
        icon: "lock",
        title: "Private and family-owned",
        body: "Families decide who sees the Child Passport and can withdraw access at any time.",
      },
    ],
    ctaCard: {
      title: "Bring NeuroNestle to your school or family.",
      cta: { label: "Register Interest", href: "/for-parents" },
    },
  },
};
