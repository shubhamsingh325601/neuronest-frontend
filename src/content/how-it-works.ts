export const howItWorksContent = {
  hero: {
    badge: "The NeuroNestle Learning Loop",
    heading: "From First Concern to Tested Support in Days, Not Years.",
    subhead:
      "Waiting months or years for a formal assessment leaves children and adults guessing. NeuroNestle connects in-the-moment help, fair two-week strategy trials, and a family-owned Child Passport.",
  },

  heading: "How NeuroNestle Works",
  steps: [
    {
      number: 1,
      icon: "brain",
      tint: "coral" as const,
      title: "Help Now",
      body: "During a hard moment, any adult opens a 30-second card tailored to that child: what may be overwhelming, what to say, what to avoid, and one tap to log whether it helped.",
    },
    {
      number: 2,
      icon: "shield",
      tint: "sage" as const,
      title: "Pattern-to-Plan",
      body: "Short observations — including quiet signals like withdrawal or rising absence — turn into one small goal and a two-week strategy trial evaluated against pre-registered rules: keep, change, or stop.",
    },
    {
      number: 3,
      icon: "hands",
      tint: "gold" as const,
      title: "Family & Child Voice Bridge",
      body: "The family owns the Child Passport, grants or revokes school access, and shares a two-page Health Professional Summary when needed. Children add their view through picture check-ins.",
    },
    {
      number: 4,
      icon: "people",
      tint: "coral" as const,
      title: "Whole-Child Compass",
      body: "Body (sleep, energy, sensory load), Mind, Social life, and Belonging connect across home and school to suggest one small, practical action in each circle — without extra teacher admin.",
    },
  ],

  phoneMock: {
    greeting: "Maya, Year 2",
    date: "Help Now Card",
    focusLabel: "Too much noise",
    focusTitle: "Offer ear defenders & quiet space",
    focusBody: "Lower your voice, crouch to her level, give five minutes with no questions yet.",
    progressLabel: "Two-Week Trial",
    progressValue: 80,
    progressNote: "Movement break before maths: verdict Keep.",
    recommendedLabel: "Child Passport",
    recommendedTitle: "Owned & shared by Maya's family",
  },

  testimonial: {
    quote:
      "Instead of guessing across different rooms and school terms, every adult who works with a child can see what actually helps on day one.",
    name: "NeuroNestle Pilot Design",
    context: "Co-designed with UK school staff & parents",
  },

  breakdown: {
    script: "Deep Dive",
    heading: "Four Connected Parts, One Learning Loop",
    subhead:
      "Every use teaches NeuroNestle what helps this child, so the next difficult moment goes better — without diagnosing, scoring, or labelling.",
    phases: [
      {
        phase: "Innovation 01",
        title: "Help Now: What to Do This Minute",
        iconType: "zap",
        tint: "coral" as const,
        summary:
          "Built for whoever is actually with the child — a cover teacher, lunchtime supervisor, teaching assistant, or parent. One tap logs whether the strategy helped.",
        highlights: [
          "Child-specific 30-second cards ranked by what worked before",
          "Clear 'what to say', 'what to avoid', and SENCo escalation link",
          "Never gives restraint advice; risk goes straight to school safeguarding",
        ],
      },
      {
        phase: "Innovation 02",
        title: "Pattern-to-Plan: Fair Two-Week Trials",
        iconType: "file-check",
        tint: "sage" as const,
        summary:
          "Takes a baseline, runs one chosen strategy for two weeks, and classifies the outcome as keep, change, or stop using rules pre-registered on the Open Science Framework.",
        highlights: [
          "Pre-registered decision rules — nobody can move the goalposts",
          "Captures quiet needs like withdrawal, skipped lunches, or absence",
          "Produces graduated-approach evidence automatically for SENCos",
        ],
      },
      {
        phase: "Innovation 03",
        title: "Family & Child Voice Bridge",
        iconType: "calendar-check",
        tint: "gold" as const,
        summary:
          "The Child Passport belongs to the family and moves with the child across teachers, carers, and schools — even to a school that does not use NeuroNestle.",
        highlights: [
          "Parents decide who sees the record and can withdraw access anytime",
          "Picture check-ins let young children share how their day felt",
          "Two-page Health Professional Summary with zero scores or diagnoses",
        ],
      },
      {
        phase: "Innovation 04",
        title: "Whole-Child Compass (2027 V1)",
        iconType: "trending-up",
        tint: "coral" as const,
        summary:
          "Brings together Body (one-tap morning parent check), Mind (Help Now), Social (Pattern-to-Plan), and Belonging (child voice) to spot patterns across home and school.",
        highlights: [
          "Transparent, explainable rules — not an opaque black box",
          "Privacy built in: teachers see 'low-energy day', not home details",
          "One small practical adjustment suggested across all four circles",
        ],
      },
    ],
  },

  cta: {
    heading: "Ready to see NeuroNestle in your school or home?",
    body: "Register your interest for our UK school pilots and early family access.",
    primaryBtn: {
      label: "For Families",
      href: "/for-parents",
    },
    secondaryBtn: {
      label: "For Schools & Clinicians",
      href: "/for-clinicians",
    },
  },
};
