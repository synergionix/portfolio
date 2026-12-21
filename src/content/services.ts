import {
  BrainCircuit,
  Cloud,
  Layers3,
  Shield,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import aiSolutionsImage from "@/assets/images/ai-solutions.jpg";
import aiTransformationImage from "@/assets/images/ai-transformation.jpg";
import aimsComplianceImage from "@/assets/images/aims-compliance.jpg";
import ismsComplianceImage from "@/assets/images/isms-compliance.jpg";
import sapS4hanaImage from "@/assets/images/sap-s4hana.jpg";
import googleCloudImage from "@/assets/images/google-cloud.jpg";

export type ServiceCapability = {
  title: string;
  description: string;
};

export type ServicePhase = {
  number: string;
  title: string;
  description: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceCallout = {
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
  note?: string;
};

export type ServiceData = {
  slug: string;
  name: string;
  navLabel: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  heroPoints: string[];
  metaTitle: string;
  metaDescription: string;
  challenge: {
    title: string;
    intro: string;
    points: string[];
  };
  capabilities: ServiceCapability[];
  approach: {
    title: string;
    intro: string;
    phases: ServicePhase[];
  };
  outcomes: string[];
  deliverables: string[];
  technologies: string[];
  scenarios?: { title: string; description: string }[];
  callout?: ServiceCallout;
  faqs: ServiceFaq[];
  related: string[];
  featured?: boolean;
};

const serviceCatalog: ServiceData[] = [
  {
    slug: "sap-s4hana-migration",
    name: "SAP ECC to S/4HANA Migration",
    navLabel: "SAP ECC to S/4HANA",
    eyebrow: "SAP Transformation",
    tagline: "Move from ECC 6.0 to S/4HANA with a clear plan, the right partner and controlled delivery.",
    summary:
      "Synergionix helps enterprises plan and execute their transition from SAP ECC 6.0 to SAP S/4HANA through structured assessment, migration strategy and a vetted network of SAP Gold and Silver partners.",
    description:
      "SAP ECC to S/4HANA migration, transformation planning and partner-led implementation. Synergionix connects your organisation with a vetted network of SAP Gold and Silver partners, and provides the structure, governance and specialist oversight to keep the programme on course.",
    image: sapS4hanaImage,
    imageAlt: "Enterprise data centre infrastructure supporting SAP transformation",
    icon: Layers3,
    heroPoints: [
      "ECC landscape and readiness assessment",
      "Migration strategy and phased roadmap",
      "Delivery through vetted SAP Gold and Silver partners",
    ],
    metaTitle: "SAP ECC to S/4HANA Migration Services | Synergionix",
    metaDescription:
      "Plan your SAP ECC 6.0 to S/4HANA migration with landscape assessment, roadmap, and partner-led delivery through vetted SAP Gold and Silver partners.",
    challenge: {
      title: "ECC Carries the Business. S/4HANA Has to Take It Forward.",
      intro:
        "Moving to SAP S/4HANA is not a like-for-like upgrade. It changes data models, processes, custom code, integrations and the way users work. For most enterprises, the hardest part is not selecting a target release — it is making a sequence of interdependent decisions without disrupting live operations.",
      points: [
        "Custom code and historical modifications that may not be compatible with S/4HANA.",
        "Complex interfaces across SAP and non-SAP systems that must be re-tested or redesigned.",
        "Data quality, volume and archiving decisions that affect migration effort and performance.",
        "Business process changes that require ownership, training and change management.",
        "Maintenance timelines that differ by ECC enhancement-pack level and contract.",
        "A crowded partner market where capability and sector fit vary considerably.",
      ],
    },
    capabilities: [
      {
        title: "SAP Landscape and Readiness Assessment",
        description:
          "We review your ECC release and enhancement-pack level, custom code inventory, interfaces, data volumes, infrastructure and process variants to establish a factual baseline for the migration.",
      },
      {
        title: "Business Case and Migration Roadmap",
        description:
          "We translate the target state into a phased roadmap with dependencies, decision points, resource assumptions and a total cost of ownership view that leadership can challenge and approve.",
      },
      {
        title: "Migration Strategy and Transition Planning",
        description:
          "We help you choose between greenfield, brownfield or selective data transition approaches, and define the sequencing, scope and governance needed to deliver the chosen path.",
      },
      {
        title: "Partner Selection and Programme Coordination",
        description:
          "We match your requirements to a vetted network of SAP Gold and Silver partners, then coordinate scoping, quality gates, risks and stakeholder reporting so accountability stays clear.",
      },
      {
        title: "Data Migration and System Integration",
        description:
          "We plan data cleansing, mapping, migration cycles and validation, and address integration changes across SAP and third-party systems before they become cutover risks.",
      },
      {
        title: "Testing, Validation and Cutover Planning",
        description:
          "We structure system integration testing, user acceptance testing, regression, performance validation and cutover rehearsals so go-live is a managed event rather than a hope.",
      },
      {
        title: "Post-Migration Support and Stabilisation",
        description:
          "We support hypercare, issue resolution, performance tuning and adoption, and help establish an improvement backlog for the first months after go-live.",
      },
    ],
    approach: {
      title: "A Phased Path from ECC to S/4HANA",
      intro:
        "Every migration is different, but the sequence of decisions is consistent. Our approach makes those decisions explicit and gives your team the evidence it needs at each stage.",
      phases: [
        {
          number: "01",
          title: "Assess",
          description:
            "Baseline the ECC landscape: release and EHP, custom code, integrations, data, infrastructure and process pain points.",
        },
        {
          number: "02",
          title: "Frame the Case",
          description:
            "Quantify the opportunity and risk, evaluate migration options, confirm scope and align the business case with leadership.",
        },
        {
          number: "03",
          title: "Plan",
          description:
            "Build the roadmap, select the delivery partner, define governance and mobilise the programme with clear quality gates.",
        },
        {
          number: "04",
          title: "Migrate",
          description:
            "Execute in controlled waves covering data, integrations, custom code, testing, training and organisational readiness.",
        },
        {
          number: "05",
          title: "Cut Over",
          description:
            "Run rehearsed cutover, go-live and hypercare with clear decision rights, escalation paths and rollback criteria.",
        },
        {
          number: "06",
          title: "Stabilise",
          description:
            "Resolve post-go-live issues, optimise performance and embed the operating model for continuous improvement.",
        },
      ],
    },
    outcomes: [
      "A migration plan grounded in your actual ECC landscape, not a generic template",
      "Clear visibility of cost, risk and dependencies before major commitments are made",
      "Confidence that the delivery partner has the SAP credentials and sector fit for the work",
      "Reduced disruption to business operations through phased migration and cutover discipline",
      "A modern S/4HANA platform that supports future finance, supply chain and analytics priorities",
      "Internal teams prepared for new processes, roles and ways of working",
    ],
    deliverables: [
      "ECC landscape and readiness assessment",
      "Custom code and integration impact inventory",
      "Migration options analysis and recommendation",
      "Phased migration roadmap and business case",
      "Partner selection and scoping pack",
      "Programme governance and quality-gate framework",
      "Data migration and testing strategy",
      "Cutover plan and hypercare framework",
    ],
    technologies: [
      "SAP S/4HANA",
      "SAP ERP 6.0 (ECC)",
      "SAP Fiori",
      "SAP Business Technology Platform (SAP BTP)",
      "SAP S/4HANA Migration Cockpit",
      "SAP Activate methodology",
    ],
    callout: {
      eyebrow: "Maintenance Planning",
      title: "The ECC Maintenance Date Depends on Your Enhancement Package.",
      body: "SAP's published maintenance position distinguishes between ECC enhancement-pack levels. Confirm your installed release and EHP before committing to a migration timeline.",
      points: [
        "SAP ERP 6.0 with EHP 6, 7 or 8: mainstream maintenance runs through 31 December 2027.",
        "Optional extended maintenance: available from 2028 through 31 December 2030, subject to SAP's terms and at additional cost.",
        "SAP ERP 6.0 with no enhancement package or EHP 1–5: mainstream maintenance ended 31 December 2025 and these systems are in customer-specific maintenance.",
        "SAP S/4HANA: SAP states a commitment that at least one S/4HANA release remains in maintenance until the end of 2040.",
      ],
      note: "Summary based on SAP's published release and maintenance strategy. Contractual entitlements depend on your specific agreement. Verify your release, enhancement-pack level and options with SAP or your appointed partner before planning.",
    },
    faqs: [
      {
        question: "Is SAP ECC support ending in 2027 for every customer?",
        answer:
          "No. SAP's published dates depend on the enhancement package installed. For SAP ERP 6.0 on EHP 6, 7 or 8, mainstream maintenance runs through 31 December 2027, with optional extended maintenance available from 2028 to 31 December 2030. Systems with no enhancement package or on EHP 1–5 left mainstream maintenance on 31 December 2025. Every organisation should verify its own release, EHP level and contract position.",
      },
      {
        question: "Does Synergionix hold SAP Gold or Silver partner status?",
        answer:
          "No. Synergionix provides assessment, migration strategy, programme coordination and quality oversight. Implementation is delivered through a vetted network of SAP Gold and Silver partners, matched to your landscape and requirements.",
      },
      {
        question: "What is the difference between greenfield, brownfield and selective data transition?",
        answer:
          "A greenfield approach implements S/4HANA as a new system and redesigns processes, typically with selective data migration. A brownfield approach converts the existing ECC system in place, retaining more history and customisation. A selective data transition combines elements of both. The right choice depends on process fit, custom code, data quality, risk appetite and time-to-value.",
      },
      {
        question: "How long does an SAP ECC to S/4HANA migration take?",
        answer:
          "Duration depends on landscape size, number of legal entities, custom code, integration complexity, data volumes and the chosen approach. We use the assessment phase to produce a realistic, scope-based roadmap rather than quoting a blanket timeline before the facts are known.",
      },
      {
        question: "What does a pre-migration assessment cover?",
        answer:
          "It covers your current ECC release and EHP, custom code and modifications, interfaces, data volumes and quality, infrastructure, process variants, pain points and the readiness of your internal team. The output is an evidence-based view of effort, risk and options.",
      },
      {
        question: "Can Synergionix support the programme after go-live?",
        answer:
          "Yes. We can provide hypercare coordination, issue and risk tracking, performance and adoption support, and a structured improvement backlog to take the platform into steady-state operation.",
      },
    ],
    related: ["google-cloud-migration", "ai-transformation", "isms-compliance"],
    featured: true,
  },
  {
    slug: "google-cloud-migration",
    name: "Google Cloud Migration",
    navLabel: "Google Cloud Migration",
    eyebrow: "Cloud Transformation",
    tagline: "Move to Google Cloud with an architecture, migration plan and operating model built for scale.",
    summary:
      "Synergionix helps organisations migrate from on-premises infrastructure, AWS or Microsoft Azure to Google Cloud, combining readiness assessment, landing-zone design, workload migration and cost optimisation with premium Google Cloud partners.",
    description:
      "Cloud migration, landing-zone architecture and modernisation on Google Cloud. Whether you are leaving a data centre, moving from another cloud provider or optimising an existing Google Cloud environment, we structure the journey and coordinate delivery through premium Google Cloud partners.",
    image: googleCloudImage,
    imageAlt: "Illuminated globe representing global cloud infrastructure",
    icon: Cloud,
    heroPoints: [
      "On-premises, AWS and Azure to Google Cloud",
      "Landing-zone, security and governance design",
      "Partner-led workload migration and FinOps",
    ],
    metaTitle: "Google Cloud Migration Services | Synergionix",
    metaDescription:
      "Migrate from on-premises, AWS or Azure to Google Cloud with assessment, landing-zone design, workload migration and FinOps, delivered with premium partners.",
    challenge: {
      title: "Cloud Migration Is an Operating-Model Change, Not a Hosting Move.",
      intro:
        "Moving workloads to Google Cloud can unlock scalability, resilience and access to modern data and AI services. It can also expose weak architecture, unclear ownership and uncontrolled cost if the migration is treated as a simple lift-and-shift exercise.",
      points: [
        "Incomplete application dependency maps that make migration waves difficult to sequence.",
        "Landing zones designed without the identity, network, logging and policy guardrails the business needs.",
        "Database and data platform migrations that stall on schema conversion, validation and downtime.",
        "Cloud cost models that are not understood by product or finance teams.",
        "Security and compliance obligations that must be evidenced from day one.",
        "Internal teams that need new skills and operating practices, not just access to cloud services.",
      ],
    },
    capabilities: [
      {
        title: "Cloud Readiness and Infrastructure Assessment",
        description:
          "We inventory applications, servers, databases and dependencies, assess readiness and build migration waves with effort, risk and cost estimates.",
      },
      {
        title: "Migration Strategy and Roadmap",
        description:
          "We define the target landing zone, migration approach and sequencing, aligning technical decisions with business priorities and operational constraints.",
      },
      {
        title: "Google Cloud Landing-Zone Architecture",
        description:
          "We design the organisation hierarchy, projects, networking, identity, policy, logging and security guardrails needed for a governed Google Cloud foundation.",
      },
      {
        title: "Workload and Application Migration",
        description:
          "We migrate virtual machines, containerised workloads and applications using Google Cloud migration tooling and repeatable factory patterns.",
      },
      {
        title: "Database and Data Platform Migration",
        description:
          "We plan and coordinate migrations to Cloud SQL, AlloyDB and BigQuery, including schema conversion, data validation and cutover planning.",
      },
      {
        title: "Security, Identity and Governance",
        description:
          "We design IAM, network segmentation, encryption, logging and organisation policies that make security and compliance measurable from the start.",
      },
      {
        title: "Cloud modernisation",
        description:
          "Where it creates value, we help replatform or refactor workloads onto containers, serverless and managed data services rather than recreating the data centre.",
      },
      {
        title: "Cost Optimisation and FinOps",
        description:
          "We establish visibility, budgets, rightsizing and commitment strategies so cloud spend remains connected to business value after migration.",
      },
    ],
    approach: {
      title: "A Structured Route from Assessment to Optimised Operations",
      intro:
        "We break the migration into clear phases with tangible outputs, so your team can make informed decisions and maintain control as complexity increases.",
      phases: [
        {
          number: "01",
          title: "Discover",
          description:
            "Inventory workloads, dependencies, data and current costs. Establish migration drivers, constraints and success measures.",
        },
        {
          number: "02",
          title: "Design",
          description:
            "Define the landing zone, security model, network topology, migration factory and wave plan.",
        },
        {
          number: "03",
          title: "Migrate",
          description:
            "Move workloads and data in controlled waves, with automated validation, testing and cutover criteria.",
        },
        {
          number: "04",
          title: "Validate",
          description:
            "Confirm performance, security, integration and business acceptance before and immediately after cutover.",
        },
        {
          number: "05",
          title: "Optimise",
          description:
            "Rightsize, modernise priority workloads, implement FinOps routines and improve reliability.",
        },
        {
          number: "06",
          title: "Operate",
          description:
            "Embed cloud operating practices, monitoring and continuous improvement with clear ownership.",
        },
      ],
    },
    outcomes: [
      "A migration plan based on real workload dependencies, not assumptions",
      "A governed Google Cloud foundation that supports security and compliance obligations",
      "Reduced downtime and business disruption through staged migration and validation",
      "A clearer view of cloud cost, ownership and value",
      "Access to managed data, container and analytics services that support modernisation",
      "Internal capability to operate and improve the environment after go-live",
    ],
    deliverables: [
      "Cloud readiness assessment and application inventory",
      "Migration wave plan and total cost of ownership model",
      "Google Cloud landing-zone design",
      "Security, identity and network architecture",
      "Workload and database migration runbooks",
      "Testing and cutover plan",
      "FinOps and cost-management framework",
      "Post-migration optimisation roadmap",
    ],
    technologies: [
      "Compute Engine",
      "Google Kubernetes Engine (GKE)",
      "Cloud Run",
      "Cloud Storage",
      "Cloud SQL",
      "AlloyDB for PostgreSQL",
      "BigQuery",
      "Database Migration Service",
      "Migrate to Virtual Machines",
      "Migration Center",
      "Virtual Private Cloud (VPC)",
      "Cloud IAM",
      "Cloud Logging and Cloud Monitoring",
    ],
    scenarios: [
      {
        title: "On-Premises to Google Cloud",
        description:
          "Retire or reduce data-centre footprint by migrating virtual machines, applications and databases in controlled waves.",
      },
      {
        title: "AWS to Google Cloud",
        description:
          "Move selected or substantial workloads from AWS to Google Cloud, re-architecting where it improves cost, resilience or access to data services.",
      },
      {
        title: "Microsoft Azure to Google Cloud",
        description:
          "Migrate workloads from Azure to Google Cloud with a clear view of identity, networking, licensing and application dependencies.",
      },
      {
        title: "Multi-Cloud and Hybrid",
        description:
          "Keep workloads where they belong while standardising governance, connectivity, observability and cost management across environments.",
      },
      {
        title: "Existing Google Cloud Optimisation",
        description:
          "Review an existing Google Cloud estate for architecture, security, reliability and cost improvements without a disruptive re-platform.",
      },
    ],
    callout: {
      eyebrow: "Partner-Led Delivery",
      title: "Specialist Delivery, Coordinated End to End.",
      body: "Synergionix provides assessment, migration strategy and programme coordination. Implementation is delivered with premium Google Cloud partners selected for your workload profile, sector and operating requirements.",
      note: "Synergionix does not itself hold Google Cloud Partner status. The partner, scope and commercial model are agreed with you before work begins.",
    },
    faqs: [
      {
        question: "Does Synergionix hold Google Cloud Partner status?",
        answer:
          "No. Synergionix provides cloud assessment, migration strategy, architecture coordination and programme governance. Delivery is performed by premium Google Cloud partners in our network, selected to match your requirements.",
      },
      {
        question: "Which environments can you migrate to Google Cloud?",
        answer:
          "We support migrations from on-premises infrastructure, AWS, Microsoft Azure and hybrid environments, as well as optimisation of existing Google Cloud deployments.",
      },
      {
        question: "How do you approach a Google Cloud migration?",
        answer:
          "We assess the current estate, design the landing zone and migration waves, migrate workloads and data in controlled phases, validate performance and security, and then optimise cost and operations.",
      },
      {
        question: "How do you control cloud costs?",
        answer:
          "Cost is treated as a design input from the assessment stage. We build cost estimates, budgets, tagging and ownership models, rightsizing routines and commitment strategies into the migration and operating model.",
      },
      {
        question: "What about security and compliance?",
        answer:
          "Security is designed into the landing zone through identity, network segmentation, encryption, logging, organisation policies and access controls. We align the control environment to your regulatory and sector obligations and evidence requirements.",
      },
      {
        question: "Which Google Cloud services do you work with?",
        answer:
          "Common services include Compute Engine, Google Kubernetes Engine, Cloud Run, Cloud Storage, Cloud SQL, AlloyDB, BigQuery, Database Migration Service, Migrate to Virtual Machines, Migration Center, VPC networking, Cloud IAM, and Cloud Logging and Monitoring.",
      },
    ],
    related: ["sap-s4hana-migration", "ai-solutions", "isms-compliance"],
    featured: true,
  },
  {
    slug: "aims-compliance",
    name: "AIMS Compliance Consulting & Audit Training",
    navLabel: "AIMS Compliance",
    eyebrow: "AI Governance",
    tagline: "Put credible governance around artificial intelligence — and be ready to prove it.",
    summary:
      "Comprehensive AIMS (Artificial Intelligence Management System) compliance consulting with expert audit training. We help organisations implement, maintain and audit against ISO/IEC 42001 while building internal capability.",
    description:
      "AIMS compliance consulting and audit training aligned with ISO/IEC 42001. We help organisations establish AI governance, assess risk and impact, prepare for certification and build the internal audit capability to sustain it.",
    image: aimsComplianceImage,
    imageAlt: "Consultants discussing AI governance and compliance requirements",
    icon: ShieldCheck,
    heroPoints: [
      "ISO/IEC 42001 implementation and certification support",
      "AI risk, impact and gap assessments",
      "Internal audit training and capability building",
    ],
    metaTitle: "ISO 42001 AIMS Compliance Consulting | Synergionix",
    metaDescription:
      "ISO/IEC 42001 AIMS consulting, gap analysis, AI risk and impact assessment, certification support and internal audit training from Synergionix.",
    challenge: {
      title: "AI Is Moving Faster Than the Controls Around It.",
      intro:
        "As organisations deploy AI in customer-facing and operational processes, boards, regulators and enterprise customers increasingly expect evidence that the technology is governed responsibly. An AI management system turns good intentions into repeatable controls, clear accountability and auditable records.",
      points: [
        "AI use cases proliferating without a consistent inventory, owner or approval path.",
        "Risk and impact assessments that are ad hoc or completed after deployment.",
        "Policies that do not translate into practical controls for data, models and third parties.",
        "Limited internal audit capability to challenge the system objectively.",
        "Customer and procurement teams asking for evidence of responsible AI governance.",
        "A need to prepare for ISO/IEC 42001 certification without disrupting delivery teams.",
      ],
    },
    capabilities: [
      {
        title: "ISO/IEC 42001 Implementation and Certification Support",
        description:
          "We help define the AI management system scope, management commitment, governance structure, objectives and certification roadmap.",
      },
      {
        title: "Gap Analysis and Compliance Assessment",
        description:
          "We assess your current AI policies, processes, controls and records against ISO/IEC 42001 requirements and prioritise the gaps that matter most.",
      },
      {
        title: "AI Impact and Risk Assessment",
        description:
          "We establish a practical method for assessing AI use cases, including intended use, affected stakeholders, bias, privacy, security, human oversight and third-party risk.",
      },
      {
        title: "Policy, Control and Documentation Development",
        description:
          "We help translate the standard into usable policies, procedures, registers, control evidence and a Statement of Applicability.",
      },
      {
        title: "Staff Training and Certification Programmes",
        description:
          "We build awareness and role-based competence across leadership, AI teams, risk, procurement and internal audit.",
      },
      {
        title: "Internal Audit Capability Building",
        description:
          "We train internal auditors and help establish an audit programme, checklists, sampling approach and reporting cadence.",
      },
      {
        title: "Continuous Monitoring Frameworks",
        description:
          "We define metrics, review cycles and evidence routines so the management system stays effective between audits.",
      },
    ],
    approach: {
      title: "From Gap Analysis to a Management System That Stays Effective",
      intro:
        "Our AIMS approach combines standards expertise with practical implementation experience, so compliance supports AI delivery rather than slowing it down.",
      phases: [
        {
          number: "01",
          title: "Initial Compliance Assessment and Gap Analysis",
          description:
            "Understand the AI landscape, current governance and the gap to ISO/IEC 42001 requirements.",
        },
        {
          number: "02",
          title: "Tailored Implementation Roadmap",
          description:
            "Prioritise actions, define ownership and sequence the work around your AI portfolio and certification objectives.",
        },
        {
          number: "03",
          title: "Policy and Procedure Development",
          description:
            "Develop the management-system documentation, registers and controls required for consistent operation.",
        },
        {
          number: "04",
          title: "Staff Training and Capability Building",
          description:
            "Equip leadership, AI teams and support functions with the knowledge to operate the system.",
        },
        {
          number: "05",
          title: "Implementation Support and Monitoring",
          description:
            "Support operation of the management system, internal audit and management review.",
        },
        {
          number: "06",
          title: "Ongoing Compliance Maintenance",
          description:
            "Help you maintain evidence, review changes and prepare for surveillance or recertification audits.",
        },
      ],
    },
    outcomes: [
      "Regulatory and standards compliance assurance",
      "Reduced compliance costs through a practical, risk-based approach",
      "Enhanced information security and responsible AI posture",
      "Improved audit readiness and evidence quality",
      "Streamlined AI governance processes",
      "Internal capability to audit and improve the management system",
    ],
    deliverables: [
      "Compliance assessment report",
      "Implementation roadmap",
      "Policy and procedure documentation",
      "AI risk and impact assessment methodology",
      "Statement of Applicability support",
      "Training materials and programmes",
      "Audit tools and templates",
      "Ongoing support framework",
    ],
    technologies: [
      "ISO/IEC 42001",
      "ISO/IEC 22989 (AI concepts and terminology)",
      "ISO/IEC 23894 (AI risk management)",
      "AI governance registers and controls",
      "Internal audit programmes",
    ],
    faqs: [
      {
        question: "What is ISO/IEC 42001?",
        answer:
          "ISO/IEC 42001 is the international standard for an Artificial Intelligence Management System (AIMS). It provides requirements for establishing, implementing, maintaining and continually improving how an organisation manages AI responsibly.",
      },
      {
        question: "Is ISO/IEC 42001 certification mandatory?",
        answer:
          "Certification is voluntary, but it is increasingly used by organisations to demonstrate responsible AI governance to customers, partners, regulators and boards. Some contractual and regulatory expectations may require equivalent evidence even where certification is not mandated.",
      },
      {
        question: "How long does AIMS implementation take?",
        answer:
          "It depends on the scope of AI use, the maturity of existing governance and the certification timeline. A focused implementation can be completed in months; larger, multi-entity programmes take longer. The gap assessment provides a realistic view.",
      },
      {
        question: "Do you provide audit training?",
        answer:
          "Yes. We provide role-based AIMS training, including internal auditor training, awareness sessions for leadership and practical workshops for AI, risk and procurement teams.",
      },
      {
        question: "Can you support certification audits?",
        answer:
          "We prepare your organisation and evidence for certification and surveillance audits, and can support you through audit findings and corrective actions. Certification decisions remain with the accredited certification body.",
      },
    ],
    related: ["ai-solutions", "ai-transformation", "isms-compliance"],
  },
  {
    slug: "isms-compliance",
    name: "ISMS Compliance Consulting & Audit Training",
    navLabel: "ISMS Compliance",
    eyebrow: "Information Security",
    tagline: "Build an information security management system that stands up to scrutiny.",
    summary:
      "Expert Information Security Management System consulting aligned with ISO/IEC 27001. We help organisations establish, implement, certify and continually improve security governance, risk management and internal audit capability.",
    description:
      "ISMS compliance consulting and audit training aligned with ISO/IEC 27001. From risk assessment and policy development to certification readiness and internal audit, we help you build security management that works in practice.",
    image: ismsComplianceImage,
    imageAlt: "Security operations team monitoring systems in a modern office",
    icon: Shield,
    heroPoints: [
      "ISO/IEC 27001 implementation and certification support",
      "Risk assessment, controls and policy development",
      "ISMS audit training and internal audit programmes",
    ],
    metaTitle: "ISO 27001 ISMS Compliance Consulting | Synergionix",
    metaDescription:
      "ISO/IEC 27001 ISMS consulting, risk assessment, security policy development, certification readiness and audit training from Synergionix.",
    challenge: {
      title: "Security Controls Are Not the Same as a Security Management System.",
      intro:
        "Enterprise customers, regulators and insurers increasingly expect evidence that information security is managed systematically. ISO/IEC 27001 provides the framework, but the value comes from making risk decisions, controls and ownership part of how the organisation operates.",
      points: [
        "Security policies that exist but are not consistently applied or evidenced.",
        "Risk assessments that are completed once and never revisited.",
        "Unclear ownership across cloud, supplier and on-premises environments.",
        "Audit findings that recur because root causes are not addressed.",
        "Growing customer due-diligence requirements and contractual obligations.",
        "Limited internal audit capacity to provide independent assurance.",
      ],
    },
    capabilities: [
      {
        title: "ISO/IEC 27001 Implementation and Certification",
        description:
          "We define the ISMS scope, context, leadership responsibilities, risk methodology and certification roadmap aligned to your operating environment.",
      },
      {
        title: "Risk Assessment and Management",
        description:
          "We establish a repeatable risk assessment and treatment process, maintain the risk register and connect treatment decisions to controls and owners.",
      },
      {
        title: "Security Policy Development",
        description:
          "We develop a policy framework and supporting procedures that reflect how your organisation actually works, including cloud and third-party arrangements.",
      },
      {
        title: "ISMS Audit Training Programmes",
        description:
          "We train internal auditors on ISO/IEC 27001, audit principles, evidence collection, interviewing, findings and reporting.",
      },
      {
        title: "Incident Response Planning",
        description:
          "We help define incident roles, escalation paths, response playbooks, communication and lessons-learned routines that integrate with the ISMS.",
      },
      {
        title: "Statement of Applicability and Evidence",
        description:
          "We help build a defensible Statement of Applicability and practical evidence routines for Annex A controls.",
      },
      {
        title: "Internal Audit and Continual Improvement",
        description:
          "We support audit programme design, management review, corrective action tracking and continual improvement.",
      },
    ],
    approach: {
      title: "A Practical Path to Certification and Sustained Assurance",
      intro:
        "Our ISMS consulting combines standards knowledge with hands-on implementation experience. We focus on controls that are proportionate, auditable and used by the business.",
      phases: [
        {
          number: "01",
          title: "Security Risk Assessment and Analysis",
          description:
            "Understand the information assets, threat landscape, obligations and current control environment.",
        },
        {
          number: "02",
          title: "ISMS Framework Design and Development",
          description:
            "Define scope, context, governance, risk methodology and the documentation architecture.",
        },
        {
          number: "03",
          title: "Security Controls Implementation",
          description:
            "Implement or improve controls, evidence and ownership across people, process and technology.",
        },
        {
          number: "04",
          title: "Staff Training and Awareness Programmes",
          description:
            "Build role-based awareness and competence so controls are understood and followed.",
        },
        {
          number: "05",
          title: "Internal Audit Preparation",
          description:
            "Train internal auditors, run readiness audits and support management review.",
        },
        {
          number: "06",
          title: "Certification Support and Maintenance",
          description:
            "Support certification audit activities, corrective actions and ongoing surveillance readiness.",
        },
      ],
    },
    outcomes: [
      "ISO/IEC 27001 certification readiness",
      "Enhanced information security posture",
      "Reduced security risks through prioritised treatment",
      "Improved stakeholder and customer confidence",
      "Clear evidence for due diligence and procurement",
      "Competitive advantage in enterprise and regulated markets",
    ],
    deliverables: [
      "Information security risk assessment",
      "ISMS documentation suite",
      "Security policies and procedures",
      "Risk register and treatment plan",
      "Statement of Applicability",
      "Training programmes and materials",
      "Audit checklists and templates",
      "Certification roadmap",
    ],
    technologies: [
      "ISO/IEC 27001",
      "ISO/IEC 27002 (security controls guidance)",
      "ISO/IEC 27005 (information security risk management)",
      "ISO/IEC 27017 and 27018 (cloud security guidance)",
      "Risk registers and control frameworks",
    ],
    faqs: [
      {
        question: "What is an ISMS?",
        answer:
          "An Information Security Management System is the set of policies, processes, roles and controls an organisation uses to manage information security risk and protect the confidentiality, integrity and availability of information.",
      },
      {
        question: "How long does ISO/IEC 27001 certification take?",
        answer:
          "It depends on the size and complexity of the organisation, the scope of the ISMS and the maturity of existing controls. A gap assessment and roadmap provide a realistic timeline. Certification is awarded by an accredited certification body after a successful audit.",
      },
      {
        question: "Can you help with cloud services and third-party risk?",
        answer:
          "Yes. Our approach addresses cloud environments and supplier relationships, including controls and evidence aligned with ISO/IEC 27017 and 27018 guidance where relevant.",
      },
      {
        question: "Do you provide ISO/IEC 27001 audit training?",
        answer:
          "Yes. We provide internal auditor training, awareness sessions and practical workshops tailored to your team's roles and the maturity of your ISMS.",
      },
      {
        question: "Do you support surveillance audits after certification?",
        answer:
          "Yes. We can help maintain evidence, prepare for surveillance audits, review changes and support corrective actions so the ISMS remains effective.",
      },
    ],
    related: ["aims-compliance", "google-cloud-migration", "ai-transformation"],
  },
  {
    slug: "ai-solutions",
    name: "AI & Agentic AI Solutions Implementation",
    navLabel: "AI & Agentic AI",
    eyebrow: "Applied AI",
    tagline: "Move from AI experimentation to systems that improve how the enterprise operates.",
    summary:
      "Custom AI and agentic AI solutions designed around specific business use cases. We implement intelligent systems that automate processes, support decisions and integrate with the systems your teams already use.",
    description:
      "AI and agentic AI solution implementation. We build and deploy custom AI systems, machine learning models, intelligent automation and AI-powered analytics platforms that address defined business problems.",
    image: aiSolutionsImage,
    imageAlt: "Team collaborating around a laptop in a modern technology workspace",
    icon: BrainCircuit,
    heroPoints: [
      "Custom AI and agentic AI system implementation",
      "Machine learning model development and deployment",
      "Process automation and AI-powered analytics",
    ],
    metaTitle: "AI & Agentic AI Solutions Implementation | Synergionix",
    metaDescription:
      "Custom AI and agentic AI solutions, machine learning deployment, intelligent process automation and AI analytics platforms from Synergionix.",
    challenge: {
      title: "Many AI Pilots. Few Operating Systems.",
      intro:
        "Generative AI and agentic systems can change the cost and speed of knowledge work. But disconnected pilots rarely reach production, and uncontrolled agents can create new operational and compliance risks. The goal is a small number of well-scoped systems that deliver measurable value and can be governed properly.",
      points: [
        "Use cases selected on enthusiasm rather than value, feasibility and data readiness.",
        "Prototypes that never integrate with core systems or business processes.",
        "Data quality, access and governance gaps that surface late in delivery.",
        "Agentic workflows without clear boundaries, human oversight or audit trails.",
        "Model performance and cost that are not monitored after launch.",
        "Security, privacy and AI governance requirements considered after architecture is fixed.",
      ],
    },
    capabilities: [
      {
        title: "Custom AI Solution Development",
        description:
          "We design and build AI systems around defined business use cases, from discovery and evaluation to production deployment.",
      },
      {
        title: "Agentic AI System Implementation",
        description:
          "We implement agentic workflows with explicit tools, permissions, guardrails, human checkpoints and observability so autonomy stays within controlled bounds.",
      },
      {
        title: "Machine Learning Model Building and Deployment",
        description:
          "We develop, evaluate and deploy machine learning models, and establish monitoring for performance, drift and cost.",
      },
      {
        title: "Process Automation Solutions",
        description:
          "We combine AI with workflow automation to remove manual effort from document-heavy, decision-intensive and service processes.",
      },
      {
        title: "AI-Powered Analytics Platforms",
        description:
          "We build analytics experiences that make AI-generated and operational insight accessible to the teams that need to act on it.",
      },
      {
        title: "LLM Integration, RAG and Fine-Tuning",
        description:
          "We integrate large language models with enterprise knowledge and systems using retrieval-augmented generation, evaluation and selective fine-tuning where it is justified.",
      },
    ],
    approach: {
      title: "From Use-Case Selection to Production Monitoring",
      intro:
        "Our AI delivery is deliberately grounded in business requirements, data reality and operational ownership. We favour smallest-viable systems that can prove value and scale safely.",
      phases: [
        {
          number: "01",
          title: "Business requirements analysis",
          description:
            "Define the problem, users, success measures, constraints and the process that will change.",
        },
        {
          number: "02",
          title: "AI Solution Design and Architecture",
          description:
            "Select the approach, data sources, models, integration points, guardrails and evaluation criteria.",
        },
        {
          number: "03",
          title: "Model Development and Training",
          description:
            "Build or configure the solution, assess quality, bias, security and cost, and validate with representative data.",
        },
        {
          number: "04",
          title: "System Integration and Deployment",
          description:
            "Integrate with business systems and workflows, establish human oversight and deploy into the production environment.",
        },
        {
          number: "05",
          title: "Performance Monitoring and Optimisation",
          description:
            "Monitor quality, adoption, drift, latency and cost, and iterate based on real usage.",
        },
        {
          number: "06",
          title: "Ongoing Maintenance and Support",
          description:
            "Provide support, model updates, incident response and continuous improvement.",
        },
      ],
    },
    outcomes: [
      "Automated decisions and workflows that reduce manual effort",
      "Improved operational efficiency in targeted processes",
      "Enhanced customer and employee experiences",
      "Data-driven insight available at the point of action",
      "A governed, observable AI operating model",
      "A platform for further AI use cases without starting from scratch",
    ],
    deliverables: [
      "AI solution architecture",
      "Use-case and feasibility assessment",
      "Custom AI models and algorithms",
      "Integration frameworks and APIs",
      "Evaluation and guardrail framework",
      "Performance dashboards and monitoring",
      "Training and documentation",
      "Support and maintenance plan",
    ],
    technologies: [
      "Large language models (LLMs)",
      "Retrieval-augmented generation (RAG)",
      "Agentic workflows and tool use",
      "Machine learning frameworks",
      "Vector databases",
      "Model evaluation and observability",
      "API and workflow integration",
    ],
    faqs: [
      {
        question: "What is agentic AI?",
        answer:
          "Agentic AI refers to systems that can plan and take actions using tools and data to complete a goal, with varying degrees of autonomy. In enterprise settings, effective agentic systems require bounded permissions, human checkpoints, observability and clear escalation paths.",
      },
      {
        question: "How do you choose which AI use cases to pursue?",
        answer:
          "We assess business value, data readiness, process fit, technical feasibility, risk and the ability to measure outcomes. We favour use cases with a clear owner and a realistic path to production.",
      },
      {
        question: "Can you integrate AI with our existing systems?",
        answer:
          "Yes. Integration with existing applications, data sources and workflows is a core part of the work. We design the integration and security model before building.",
      },
      {
        question: "How do you address security, privacy and responsible AI?",
        answer:
          "We build in access control, data handling, evaluation, human oversight, logging and review mechanisms from the start. Where required, the solution can be aligned with your AIMS and ISMS obligations.",
      },
      {
        question: "Do you support the solution after launch?",
        answer:
          "Yes. We provide monitoring, model and prompt updates, performance tuning, incident support and continuous improvement.",
      },
    ],
    related: ["ai-transformation", "aims-compliance", "google-cloud-migration"],
  },
  {
    slug: "ai-transformation",
    name: "AI Transformation Training & Consulting",
    navLabel: "AI Transformation",
    eyebrow: "AI Adoption",
    tagline: "Build the strategy, capability and change discipline to make AI work across the enterprise.",
    summary:
      "Strategic consulting, training and change support to guide organisations through AI adoption and digital transformation. We help leaders prioritise investments, build capability and turn AI ambition into an executable roadmap.",
    description:
      "AI transformation consulting and training. We help organisations assess AI readiness, define a transformation strategy, manage change and build the internal capability to adopt AI responsibly and at scale.",
    image: aiTransformationImage,
    imageAlt: "Colleagues reviewing digital transformation plans together",
    icon: TrendingUp,
    heroPoints: [
      "AI readiness assessment and transformation strategy",
      "Workforce training and change management",
      "ROI planning and adoption governance",
    ],
    metaTitle: "AI Transformation Consulting & Training | Synergionix",
    metaDescription:
      "AI transformation consulting, readiness assessment, adoption strategy, ROI planning, training and change management from Synergionix.",
    challenge: {
      title: "AI Ambition Is Outpacing Organisational Readiness.",
      intro:
        "Technology is rarely the limiting factor in AI adoption. The harder questions are which opportunities matter, who owns them, how work will change and what the organisation needs to learn. Without that clarity, investment fragments and adoption stalls.",
      points: [
        "AI strategies that are disconnected from business priorities and budgets.",
        "Leaders unclear on where to start or how to sequence investment.",
        "Workforce uncertainty and limited practical AI literacy.",
        "No shared method for valuing, prioritising or governing AI initiatives.",
        "Pilot results that are not translated into scaled operating change.",
        "Change management treated as communications rather than capability building.",
      ],
    },
    capabilities: [
      {
        title: "AI Readiness Assessment",
        description:
          "We assess strategy, data, technology, operating model, skills, risk and governance to identify what is ready and what must be built.",
      },
      {
        title: "Digital and AI Transformation Strategy",
        description:
          "We translate business priorities into a focused AI agenda with clear use cases, investment themes and success measures.",
      },
      {
        title: "Change Management Support",
        description:
          "We help leaders and teams understand the change, redesign affected roles and processes, and build adoption from the start.",
      },
      {
        title: "ROI Optimisation Planning",
        description:
          "We define value cases, baseline measures and benefits tracking so investment decisions are grounded in evidence.",
      },
      {
        title: "AI Technology Training and Integration Consulting",
        description:
          "We build practical capability through tailored training, workshops and advisory support for technology and business teams.",
      },
      {
        title: "Operating Model and Governance Design",
        description:
          "We help define decision rights, funding, risk oversight and the roles needed to scale AI beyond isolated pilots.",
      },
    ],
    approach: {
      title: "From Readiness to Scaled Adoption",
      intro:
        "We combine strategy, capability building and delivery discipline so AI adoption is owned by the business and sustained after the initial programme.",
      phases: [
        {
          number: "01",
          title: "Organisational AI Readiness Assessment",
          description:
            "Establish a candid view of strengths, gaps and constraints across the organisation.",
        },
        {
          number: "02",
          title: "Strategic Transformation Planning",
          description:
            "Agree priorities, use cases, investment themes and success measures with leadership.",
        },
        {
          number: "03",
          title: "Change Management and Training",
          description:
            "Build awareness, skills and role clarity, and plan how work will change.",
        },
        {
          number: "04",
          title: "Pilot Project Implementation",
          description:
            "Prove value through focused pilots with clear measures and learning objectives.",
        },
        {
          number: "05",
          title: "Scaling and Optimisation",
          description:
            "Scale what works, adjust what does not, and embed the operating model and governance.",
        },
        {
          number: "06",
          title: "Continuous improvement",
          description:
            "Track benefits, refresh the roadmap and build the capability to keep improving.",
        },
      ],
    },
    outcomes: [
      "A strategic AI adoption roadmap tied to business priorities",
      "Reduced implementation risk through clearer sequencing and governance",
      "Maximised return on AI investments through value tracking",
      "Enhanced organisational capability and confidence",
      "A future-ready operating model",
      "Stronger alignment between business, technology, risk and people teams",
    ],
    deliverables: [
      "AI readiness assessment report",
      "Transformation strategy document",
      "Prioritised AI use-case portfolio",
      "Implementation roadmap",
      "Change management plan",
      "Training programmes",
      "Benefits and success metrics framework",
      "Governance and operating model design",
    ],
    technologies: [
      "AI readiness frameworks",
      "Benefits realisation and ROI models",
      "Operating model design",
      "Change management methods",
      "Role-based AI literacy programmes",
    ],
    faqs: [
      {
        question: "How is AI transformation different from an AI pilot?",
        answer:
          "A pilot proves technical feasibility for a specific use case. Transformation changes how the organisation prioritises, funds, governs and operates AI across multiple processes, with the capability and operating model to sustain it.",
      },
      {
        question: "Do you train our teams?",
        answer:
          "Yes. We provide role-based training for executives, business teams, technology teams and risk functions, from AI literacy to practical implementation and governance.",
      },
      {
        question: "How do you measure ROI on AI?",
        answer:
          "We establish baselines and a value case for each priority use case, then track benefits such as time saved, cost avoided, revenue impact, quality improvement and risk reduction against agreed measures.",
      },
      {
        question: "Can this work alongside our compliance programme?",
        answer:
          "Yes. AI transformation and responsible AI governance reinforce each other. We can align the roadmap with AIMS and ISMS obligations so governance enables adoption rather than blocking it.",
      },
      {
        question: "Where should an organisation start?",
        answer:
          "A readiness assessment and focused use-case prioritisation are usually the best starting points. They give leadership a shared fact base and a short list of investments worth pursuing.",
      },
    ],
    related: ["ai-solutions", "aims-compliance", "sap-s4hana-migration"],
  },
];

const serviceOrder = [
  "ai-solutions",
  "ai-transformation",
  "isms-compliance",
  "aims-compliance",
  "sap-s4hana-migration",
  "google-cloud-migration",
] as const;

export const services: ServiceData[] = serviceOrder
  .map((slug) => serviceCatalog.find((service) => service.slug === slug))
  .filter((service): service is ServiceData => Boolean(service));

export const featuredServices = services.filter((service) => service.featured);

export function getService(slug: string | undefined): ServiceData | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: ServiceData): ServiceData[] {
  return service.related
    .map((slug) => getService(slug))
    .filter((item): item is ServiceData => Boolean(item));
}
