export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalPage = {
  slug: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export const legalPages: LegalPage[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary:
      "How Synergionix Technologies collects, uses, shares and protects personal information.",
    lastUpdated: "July 10, 2025",
    sections: [
      {
        heading: "Information We Collect",
        paragraphs: [
          "We collect information you provide directly to us, such as when you contact us, request services, or subscribe to our newsletter.",
        ],
      },
      {
        heading: "How We Use Your Information",
        paragraphs: [
          "We use the information we collect to provide, maintain, and improve our services, communicate with you, and comply with legal obligations.",
        ],
      },
      {
        heading: "Information Sharing",
        paragraphs: [
          "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.",
        ],
      },
      {
        heading: "Data Security",
        paragraphs: [
          "We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
        ],
      },
      {
        heading: "Contact Us",
        paragraphs: [
          "If you have questions about this privacy policy, please contact us at support@synergionix.com.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    summary: "The terms that govern access to and use of Synergionix Technologies services.",
    lastUpdated: "July 10, 2025",
    sections: [
      {
        heading: "Acceptance of Terms",
        paragraphs: [
          "By accessing and using our services, you accept and agree to be bound by the terms and provision of this agreement.",
        ],
      },
      {
        heading: "Service Description",
        paragraphs: [
          "Synergionix Technologies provides compliance consulting, AI solutions, and audit training services as described on our website.",
        ],
      },
      {
        heading: "User Responsibilities",
        paragraphs: [
          "You agree to use our services in compliance with all applicable laws and regulations and not to use our services for any unlawful purpose.",
        ],
      },
      {
        heading: "Limitation of Liability",
        paragraphs: [
          "Our liability is limited to the maximum extent permitted by law. We shall not be liable for any indirect, incidental, or consequential damages.",
        ],
      },
      {
        heading: "Modifications",
        paragraphs: [
          "We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    summary: "How Synergionix Technologies uses cookies and how you can manage them.",
    lastUpdated: "July 10, 2025",
    sections: [
      {
        heading: "What Are Cookies",
        paragraphs: [
          "Cookies are small text files that are placed on your computer or mobile device when you visit our website.",
        ],
      },
      {
        heading: "How We Use Cookies",
        paragraphs: [
          "We use cookies to improve your browsing experience, analyze website traffic, and personalize content.",
        ],
      },
      {
        heading: "Types of Cookies We Use",
        list: [
          "Essential cookies: Required for the website to function properly",
          "Analytics cookies: Help us understand how visitors interact with our website",
          "Functional cookies: Enable enhanced functionality and personalization",
        ],
      },
      {
        heading: "Managing Cookies",
        paragraphs: [
          "You can control and manage cookies through your browser settings. However, disabling certain cookies may impact your experience on our website.",
        ],
      },
    ],
  },
  {
    slug: "data-protection",
    title: "Data Protection Policy",
    summary:
      "Our principles for processing personal data lawfully, fairly and transparently.",
    lastUpdated: "July 10, 2025",
    sections: [
      {
        heading: "Data Protection Principles",
        paragraphs: [
          "We are committed to protecting your personal data in accordance with applicable data protection laws and regulations.",
        ],
      },
      {
        heading: "Lawful Basis for Processing",
        paragraphs: [
          "We process personal data based on legitimate interests, contract performance, legal obligations, and consent where applicable.",
        ],
      },
      {
        heading: "Data Subject Rights",
        paragraphs: [
          "You have the right to access, rectify, erase, restrict processing, data portability, and object to processing of your personal data.",
        ],
      },
      {
        heading: "Data Retention",
        paragraphs: [
          "We retain personal data only for as long as necessary to fulfill the purposes for which it was collected or as required by law.",
        ],
      },
      {
        heading: "International Transfers",
        paragraphs: [
          "When transferring data internationally, we ensure appropriate safeguards are in place to protect your personal data.",
        ],
      },
    ],
  },
  {
    slug: "compliance",
    title: "Compliance Statement",
    summary: "Our commitment to regulatory, professional and quality standards.",
    lastUpdated: "July 10, 2025",
    sections: [
      {
        heading: "Our Commitment to Compliance",
        paragraphs: [
          "Synergionix Technologies is committed to maintaining the highest standards of compliance across all our operations and service delivery.",
        ],
      },
      {
        heading: "Regulatory Compliance",
        paragraphs: [
          "We comply with all applicable laws and regulations in the jurisdictions where we operate, including privacy, data protection, and industry-specific requirements.",
        ],
      },
      {
        heading: "Professional Standards",
        paragraphs: [
          "Our consultants maintain relevant professional certifications and adhere to industry best practices and ethical standards.",
        ],
      },
      {
        heading: "Quality Assurance",
        paragraphs: [
          "We have implemented comprehensive quality assurance processes to ensure the delivery of high-quality services to our clients.",
        ],
      },
      {
        heading: "Continuous Improvement",
        paragraphs: [
          "We regularly review and update our compliance practices to ensure they remain current with evolving regulations and standards.",
        ],
      },
    ],
  },
];

export function getLegalPage(slug: string | undefined): LegalPage | undefined {
  return legalPages.find((page) => page.slug === slug);
}
