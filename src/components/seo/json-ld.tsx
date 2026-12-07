import React from "react";
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "@/lib/seo";
import { founderContent } from "@/content/founder";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/icons/logo.png`,
    description: DEFAULT_DESCRIPTION,
    founder: {
      "@type": "Person",
      name: founderContent.name,
      jobTitle: founderContent.person.jobTitle,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: founderContent.person.alumniOf,
      },
      memberOf: {
        "@type": "Organization",
        name: founderContent.person.memberOf,
      },
    },
    sameAs: [
      "https://www.linkedin.com/company/neuronestle",
      "https://www.instagram.com/neuronestle_uk",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqJsonLd({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
