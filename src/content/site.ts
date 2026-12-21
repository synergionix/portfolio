export const site = {
  name: "Synergionix",
  legalName: "Synergionix Technologies",
  url: "https://synergionix.com",
  tagline: "Enterprise Technology Consulting",
  description:
    "Synergionix helps enterprises modernise SAP landscapes, migrate to Google Cloud, strengthen AI governance and information security, and deliver technology transformation with vetted partners.",
  email: "info@synergionix.com",
  supportEmail: "support@synergionix.com",
  address: {
    line1: "JP Nagar",
    city: "Bengaluru",
    region: "Karnataka",
    country: "India",
    full: "JP Nagar, Bengaluru, Karnataka, India",
  },
  hours: "Monday – Friday · 9:00 AM – 6:00 PM IST",
  consultationHours: "Monday – Friday · 9:00 AM – 6:00 PM IST / EST",
  copyrightYear: 2026,
} as const;

export type NavItem = {
  label: string;
  href: string;
  description: string;
};

export const allServiceLinks: NavItem[] = [
  {
    label: "AI & Agentic AI Solutions",
    href: "/services/ai-solutions/",
    description: "Custom AI Systems, Agentic Workflows and Applied Machine Learning.",
  },
  {
    label: "AI Transformation",
    href: "/services/ai-transformation/",
    description: "Readiness Assessment, Adoption Strategy, Training and Change Management.",
  },
  {
    label: "ISMS Compliance",
    href: "/services/isms-compliance/",
    description: "ISO/IEC 27001 Implementation, Risk Management and Audit Training.",
  },
  {
    label: "AIMS Compliance",
    href: "/services/aims-compliance/",
    description: "ISO/IEC 42001 Implementation, Gap Analysis and Audit Capability.",
  },
  {
    label: "SAP ECC to S/4HANA",
    href: "/services/sap-s4hana-migration/",
    description: "Landscape Assessment, Migration Planning and Partner-Led S/4HANA Delivery.",
  },
  {
    label: "Google Cloud Migration",
    href: "/services/google-cloud-migration/",
    description: "Move From On-Premises, AWS or Azure to a Governed Google Cloud Foundation.",
  },
];

export const mainNav = [
  { label: "Services", href: "/services/", mega: true },
  { label: "About", href: "/about/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Contact", href: "/contact/" },
];

export const serviceOptions = [
  "AI & Agentic AI Solutions",
  "AI Transformation Consulting",
  "ISMS Compliance Consulting",
  "AIMS Compliance Consulting",
  "SAP ECC to S/4HANA Migration",
  "Google Cloud Migration",
  "Audit Training",
  "General Inquiry",
];

export const legacyMetrics = [
  { value: "125+", label: "Compliance Audits" },
  { value: "28+", label: "AI Implementations" },
  { value: "50+", label: "Client Organisations" },
  { value: "99%", label: "Client Satisfaction" },
] as const;

export const principles = [
  {
    number: "01",
    title: "Innovation with a Business Case",
    description:
      "We evaluate emerging technology against commercial reality, operating constraints and risk before recommending a direction.",
  },
  {
    number: "02",
    title: "Client-Centric by Design",
    description:
      "Every engagement is shaped around your landscape, priorities and internal capability. We do not force a fixed delivery template onto every organisation.",
  },
  {
    number: "03",
    title: "Proven, Structured Methodology",
    description:
      "Our work is organised into clear phases, decision points and deliverables so stakeholders know what is being decided, by whom and when.",
  },
] as const;

export const approachSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We build a factual picture of your landscape, dependencies, risks and commercial objectives — not a generic maturity score.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "We define the target state, delivery model and business case, then sequence the work into practical, decision-ready phases.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We coordinate specialist teams and vetted partners, maintaining governance, quality gates and clear communication throughout.",
  },
  {
    number: "04",
    title: "Stabilise",
    description:
      "We support cutover, hypercare, adoption and continuous improvement so the new platform performs in the real operating environment.",
  },
] as const;

export const differentiators = [
  {
    title: "Specialist Expertise",
    description:
      "Senior practitioners across SAP transformation, cloud migration, applied AI, and ISO 27001 / ISO 42001 compliance.",
  },
  {
    title: "Curated Partner Network",
    description:
      "Access to vetted SAP Gold and Silver partners and premium Google Cloud partners, matched to the requirements of your programme.",
  },
  {
    title: "Business-First Architecture",
    description:
      "Technology decisions are framed around operating outcomes, risk, cost and the capability of your teams to sustain change.",
  },
  {
    title: "Flexible Engagement Models",
    description:
      "Choose an advisory role, programme coordination or a more hands-on transformation mandate depending on where you need support.",
  },
  {
    title: "End-to-End Stewardship",
    description:
      "From initial assessment through cutover and stabilisation, we remain accountable for governance and quality without inflating scope.",
  },
] as const;

export const partnerModel = {
  sap: {
    title: "SAP Gold & Silver Partner Network",
    description:
      "For SAP transformation and S/4HANA migration, Synergionix coordinates a network of vetted SAP Gold and Silver partners. Partner selection is matched to your landscape, sector requirements and programme scope.",
    note: "Synergionix does not itself hold SAP Gold or Silver partner status. Delivery is performed by the appointed SAP partner.",
  },
  gcp: {
    title: "Premium Google Cloud Partner Network",
    description:
      "For cloud migration and modernization, Synergionix works with a network of premium Google Cloud partners. We help define the migration path, coordinate the programme and keep architecture, security and cost outcomes on track.",
    note: "Synergionix does not itself hold Google Cloud Partner status. Delivery is performed by the appointed Google Cloud partner.",
  },
} as const;
