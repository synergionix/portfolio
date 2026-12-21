import caseGlobalFinancial from "@/assets/images/case-global-financial.jpg";
import caseCloudAims from "@/assets/images/case-cloud-aims.jpg";
import caseCloudAimsDetail from "@/assets/images/case-cloud-aims-detail.jpg";
import caseIso27001 from "@/assets/images/case-iso27001.jpg";
import caseSaasInfosec from "@/assets/images/case-saas-infosec.jpg";

export type CaseStudy = {
  slug: string;
  category: string;
  title: string;
  client: string;
  duration: string;
  image: string;
  imageAlt: string;
  detailImage?: string;
  detailImageAlt?: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  outcomes: string;
  relatedServices: string[];
  metaTitle: string;
  metaDescription: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "global-financial-aims",
    category: "AIMS & ISMS Compliance",
    title: "Credit Rating Agency AIMS & ISMS Integration (Cloud AI)",
    client: "Major Credit Rating Agency",
    duration: "6 months",
    image: caseGlobalFinancial,
    imageAlt: "Business team reviewing financial compliance data on a laptop",
    detailImage: caseGlobalFinancial,
    detailImageAlt: "Business team reviewing financial compliance data on a laptop",
    summary:
      "Delivered integrated AIMS (ISO 42001) and ISMS (ISO 27001/27017/27018) rollout for a global credit-rating agency's cloud-based AI services, ensuring full audit-readiness and information security assurance.",
    challenge:
      "The client had fragmented AI risk management and legacy data security controls across cloud deployments — creating gaps in bias oversight, auditability, and regulatory trust.",
    solution:
      "We performed comprehensive risk and gap analysis, designed an integrated compliance roadmap, deployed automated bias monitoring and data lineage tools, formalized a Statement of Applicability (SoA), and trained internal audit and governance teams.",
    results: [
      "100% AIMS & ISMS compliance achieved within 6 months",
      "60% reduction in audit preparation effort",
      "40% uplift in AI fairness and data security posture",
      "Zero compliance violations post-deployment",
    ],
    technologies: [
      "ISO 42001 AIMS",
      "ISO 27001/27017/27018 ISMS",
      "Automated Compliance & Bias Analytics",
      "Unified Risk & Governance Platform",
    ],
    outcomes:
      "Strengthened regulatory standing, operational efficiency across AI and data workflows, and enhanced stakeholder trust via transparent and ethical governance.",
    relatedServices: ["aims-compliance", "isms-compliance", "ai-transformation"],
    metaTitle: "Credit Rating Agency AIMS & ISMS Integration | Synergionix",
    metaDescription:
      "Case study: integrated ISO 42001 AIMS and ISO 27001/27017/27018 ISMS rollout for a global credit-rating agency's cloud-based AI services.",
  },
  {
    slug: "cloud-aims",
    category: "AIMS & ISMS Compliance",
    title: "Integrated AIMS & ISMS Rollout for Cloud AI Systems",
    client: "Global SaaS Platform",
    duration: "6 months",
    image: caseCloudAims,
    imageAlt: "Cloud infrastructure and data centre servers",
    detailImage: caseCloudAimsDetail,
    detailImageAlt: "Global cloud network and enterprise technology infrastructure",
    summary:
      "Implemented an enterprise-wide AIMS and ISMS solution for a cloud-based platform provider, ensuring both AI governance (ISO 42001) and cloud information security (ISO 27001/27017/27018) across distributed services.",
    challenge:
      "The organization managed AI services across global cloud environments without unified controls, leading to fragmented risk oversight and audit readiness gaps.",
    solution:
      "We unified AI and information security governance by aligning AIMS and ISMS frameworks, implemented a Statement of Applicability (SoA) for both ISO 42001 and ISO 27001/27017/27018, set up cross-functional audit processes, and established a governance hub for ongoing monitoring.",
    results: [
      "95% improvement in compliance consistency",
      "50% fewer compliance audit non-conformities",
      "30% accelerated regulatory reporting",
      "Robust protection for AI-generated and customer data",
    ],
    technologies: [
      "Cloud ISMS (ISO 27001 / 27017 / 27018)",
      "ISO 42001 AIMS Standards",
      "Compliance Automation",
      "Unified Risk Management",
    ],
    outcomes:
      "This integrated initiative improved stakeholder trust, ensured seamless audit readiness, and created a scalable compliance foundation to support future AI deployments in cloud environments.",
    relatedServices: ["aims-compliance", "isms-compliance", "google-cloud-migration"],
    metaTitle: "Integrated AIMS & ISMS Rollout for Cloud AI | Synergionix",
    metaDescription:
      "Case study: enterprise-wide ISO 42001 AIMS and ISO 27001/27017/27018 ISMS rollout for a global SaaS platform's cloud AI services.",
  },
  {
    slug: "technology-iso27001",
    category: "ISMS Compliance",
    title: "Technology Firm ISO 27001 Certification Success",
    client: "Leading Software Company",
    duration: "10 months",
    image: caseIso27001,
    imageAlt: "Software engineers working with code on multiple screens",
    summary:
      "Guided a rapidly growing technology company through complete ISO 27001 ISMS implementation and certification, establishing world-class information security practices.",
    challenge:
      "A fast-growing technology company needed ISO 27001 certification to win enterprise clients but lacked structured information security management processes.",
    solution:
      "We implemented a comprehensive ISMS from the ground up, including policy development, risk assessment framework, control implementation and staff training programmes.",
    results: [
      "ISO 27001 certification achieved on first attempt",
      "75% reduction in security incidents",
      "200% increase in enterprise client acquisitions",
      "Improved competitive positioning in the market",
    ],
    technologies: [
      "ISO 27001 Standards",
      "Security Management Systems",
      "Risk Assessment Frameworks",
      "Policy Management",
    ],
    outcomes:
      "The certification opened new market opportunities, enhanced client confidence, and established the company as a trusted enterprise software provider.",
    relatedServices: ["isms-compliance", "aims-compliance", "google-cloud-migration"],
    metaTitle: "Technology Firm ISO 27001 Certification | Synergionix",
    metaDescription:
      "Case study: complete ISO 27001 ISMS implementation and first-attempt certification for a fast-growing technology company.",
  },
  {
    slug: "saas-ai-infosec",
    category: "AI Security Solutions",
    title: "AI-First Cloud Security Transformation for SaaS Platform",
    client: "Leading SaaS Platform",
    duration: "5 months",
    image: caseSaasInfosec,
    imageAlt: "Professional analysing analytics dashboards on a laptop",
    summary:
      "Executed a full rollout of an AI-powered security platform for cloud infrastructure and SaaS applications, enabling real-time threat detection, behavioural risk scoring, misconfiguration remediation, and compliance insights.",
    challenge:
      "The SaaS provider lacked unified visibility into cloud misconfigurations, anomalous user behaviours, and evolving threat patterns, resulting in undetected exposures and slow incident response.",
    solution:
      "Engineered an AI-based security stack that continuously monitors cloud workloads, applies anomaly detection models, automates misconfiguration scanning, integrates behavioural analytics, and triggers automated incident response workflows.",
    results: [
      "70% reduction in cloud security breaches",
      "50% enhanced real-time compliance visibility",
      "60% faster threat response time",
      "$10M breach cost savings through early remediation",
    ],
    technologies: [
      "Cloud Threat Analytics AI",
      "Automated Misconfiguration Detection",
      "Behavioural Risk Scoring",
      "AI-Orchestrated Response Flows",
    ],
    outcomes:
      "Strengthened organisational resilience against advanced threats, accelerated compliance posture, and significantly reduced security incident costs while empowering security teams with deep cloud visibility.",
    relatedServices: ["ai-solutions", "aims-compliance", "google-cloud-migration"],
    metaTitle: "AI-First Cloud Security for a SaaS Platform | Synergionix",
    metaDescription:
      "Case study: AI-powered cloud security platform rollout delivering real-time threat detection, behavioural risk scoring and automated response.",
  },
];

export function getCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
