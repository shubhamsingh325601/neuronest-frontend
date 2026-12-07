// Public founder copy, drawn from NeuroNestle business plan & founder profile.
// Deliberately left out: BPS member number, personal email, phone, home address,
// legal/tax placeholders and unfinished items. founder.test.ts guards this.
export const founderContent = {
  eyebrow: "Meet the founder",
  heading: "Why I built NeuroNestle",

  name: "Vanshika Bharti",
  role: "Founder & Director, NeuroNestle Limited",

  image: {
    src: "/assets/founderimg.jpeg",
    alt: "Vanshika Bharti, founder of NeuroNestle, smiling with her arms folded in a cream tweed jacket.",
    width: 1200,
    height: 1600,
  },

  // Floating pill over the photo.
  pill: { label: "BPS Member", icon: "shield" },

  credentials: [
    { key: "product", label: "Founder & Product Lead", icon: "layers" },
    {
      key: "degree",
      label: "MSc Applied Neuropsychology, University of Bristol",
      icon: "graduation",
    },
    {
      key: "nhs",
      label: "Activity Coordinator, South London and Maudsley NHS Foundation Trust",
      icon: "stethoscope",
    },
    { key: "research", label: "Research in cognitive assessment", icon: "microscope" },
    { key: "community", label: "Led a community centre", icon: "people" },
  ],

  story: [
    "Vanshika is a neuropsychology graduate (MSc Applied Neuropsychology, University of Bristol) and a member of the British Psychological Society. She has worked alongside autistic children, children with ADHD, and people with complex needs across clinical, community, and research settings in the UK and India.",
    "Seeing children spend years on assessment waiting lists while classrooms and families are left guessing, she created NeuroNestle so support starts on the day someone notices — turning everyday observations into tested strategies and a record the family owns.",
  ],

  quote: {
    text: "Every child deserves to be a child. I have sat beside children who were told, in a hundred quiet ways, that they were too much, too loud, too different. I have watched parents carry that weight alone, searching for help in many places and rarely finding it in one. Being different should never cost a child their childhood.",
    attribution: "Vanshika Bharti, Founder, NeuroNestle",
  },

  vision: {
    label: "Our vision",
    text: "A world where help starts on the day someone notices — so no child waits years in an ordinary classroom without tested, practical support.",
  },
  mission: {
    label: "Our mission",
    text: "To equip every school and family with immediate, child-specific strategies, honest two-week trials, and a portable Child Passport owned by the family.",
  },

  links: [
    { label: "See how it works", href: "/how-it-works" },
    { label: "For schools & clinicians", href: "/for-clinicians" },
  ],

  // Facts shown on the page, reused for Person structured data.
  person: {
    jobTitle: "Founder & Director",
    alumniOf: "University of Bristol",
    memberOf: "British Psychological Society",
  },
};
