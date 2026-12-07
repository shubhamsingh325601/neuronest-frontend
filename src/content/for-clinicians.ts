export const forCliniciansContent = {
  hero: {
    badge: "For UK Schools, SENCos & Clinical Reviewers",
    heading: "Practical Support Today. Honest Evidence Every Fortnight.",
    subhead:
      "NeuroNestle brings together UK primary schools, SENCos, and HCPC-registered practitioners so any adult in the building can use signed-off strategies and see clearly what actually helped each child.",
    cta: {
      label: "Register School or Clinical Interest",
      href: "#intake-form",
    },
    imageAlt: "School and clinical support planning session",
  },

  overview: {
    tag: "Schools, Practice Leads & Co-Design",
    heading: "Built for real classrooms and clinical rigour.",
    body: "Every strategy in NeuroNestle's library is reviewed and signed off by an HCPC-registered practitioner before pilot use, and our decision rules are pre-registered on the Open Science Framework. Schools get ready-to-use 30-second Help Now cards plus automatic Assess-Plan-Do-Review evidence — without adding teacher workload.",
    badges: [
      { label: "OSF Pre-Registered Rules", icon: "♧" },
      { label: "HCPC Signed-Off Library", icon: "⊞" },
      { label: "SEND Code of Practice Fit", icon: "♧" },
    ],
  },

  standards: [
    {
      title: "HCPC Strategy Sign-Off",
      desc: "Every strategy in the NeuroNestle library is reviewed and approved by an HCPC-registered Practice Lead before any child's data is used.",
    },
    {
      title: "Pre-Registered Trial Rules",
      desc: "Two-week strategy trials follow fixed decision rules pre-registered on the Open Science Framework (keep, change, or stop) — preventing post-hoc bias.",
    },
    {
      title: "SEND Graduated Approach",
      desc: "Trials automatically produce dated Assess, Plan, Do, and Review evidence packs that save SENCo time in provision reviews and EHC requests.",
    },
    {
      title: "Strict Non-Diagnostic Boundary",
      desc: "NeuroNestle records everyday observations and strategy outcomes only. It never diagnoses, screens, scores, or prioritises children for referral.",
    },
  ],

  scopeOfPractice: [
    {
      specialty: "Primary Schools & SENCos",
      focus: "30-second Help Now cards for any staff member, quiet-signal tracking, automatic termly impact reports, and equity checks by sex and ethnicity.",
    },
    {
      specialty: "Educational & Child Psychology",
      focus: "Co-designing and reviewing strategy libraries, single-case experimental design rules, and evaluating whole-child patterns across Body, Mind, Social, and Belonging.",
    },
    {
      specialty: "Speech, Language & Occupational Therapy",
      focus: "Everyday classroom and sensory adjustments, communication scripts, and practical regulation strategies any teaching assistant can follow.",
    },
    {
      specialty: "Assessment Providers & GPs (2028+)",
      focus: "Parent-consented two-page Health Professional Summaries containing home, school, and child views alongside every strategy tried and its outcome.",
    },
  ],

  testimonial: {
    name: "Built With UK Schools & Families",
    position: "39 Questionnaires & 3 Support Letters (December 2026)",
    quote:
      "“74% of school staff chose in-the-moment strategies as their highest priority. NeuroNestle gives every adult in the classroom what works for that child in under 30 seconds.”",
    avatar: "/assets/neuronest-avatar.png",
  },

  form: {
    badge: "School Pilots & Clinical Network",
    heading: "Register School or Clinical Interest",
    body: "Whether you are a SENCo interested in our London pilot, a trust leader, or an HCPC-registered practitioner, share your details below.",
    fields: {
      name: {
        label: "Full Name & Role",
        placeholder: "Jordan Lee, SENCo / Practice Lead",
      },
      email: {
        label: "Professional Email",
        placeholder: "jordan.lee@school.sch.uk or nhs.net",
      },
      specialty: {
        label: "Your Role / Discipline",
        options: [
          "Special Educational Needs Coordinator (SENCo)",
          "Primary School Teacher / Senior Leader / MAT",
          "Educational or Child Psychologist (HCPC / BPS)",
          "Speech & Language Therapist (HCPC)",
          "Occupational Therapist (HCPC)",
          "Paediatrics / NHS Assessment Service",
        ],
      },
      experience: {
        label: "Setting / Years of Experience",
        options: [
          "Primary school / Multi-academy trust",
          "3–5 years clinical/SEND experience",
          "5–10 years clinical/SEND experience",
          "10+ years clinical/SEND experience",
        ],
      },
    },
    submit: "Register Interest",
    pendingText: "Submitting details...",
    success: "Thank you for registering. Our team will review your details and be in touch shortly.",
  },
};
