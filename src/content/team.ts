export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  email: string;
  focus: string[];
};

export const teamMembers: TeamMember[] = [
  {
    name: "S Raja Ramachandran",
    role: "CEO & Founder",
    bio: "Over 25 years of leadership in IT services, spearheading projects across the globe, with specialisation in ISMS/AIMS compliance strategy for global enterprises.",
    email: "rajaramachandran.s@synergionix.com",
    focus: ["IT services leadership", "ISMS / AIMS strategy", "Global programmes"],
  },
  {
    name: "Arvind R",
    role: "Head of AI Solutions",
    bio: "Architect of enterprise AI systems, with expertise in agentic workflows, LLM integrations, RAG, model fine-tuning and applied machine learning across a diverse range of business cases.",
    email: "arvind.r@synergionix.com",
    focus: ["Agentic workflows", "LLM integration", "Applied machine learning"],
  },
  {
    name: "Ramanathan Kumar",
    role: "Director of Compliance",
    bio: "Veteran in ISMS and information security implementation, with a focus on high-stakes regulatory environments across global organisations and a broad range of industries and domains.",
    email: "kumar.ramanathan@synergionix.com",
    focus: ["ISMS implementation", "Information security", "Regulatory environments"],
  },
  {
    name: "Nithya R",
    role: "Head of Transformation",
    bio: "Leads enterprise-scale digital modernisation and systems integration programmes across SaaS and cloud environments, with expertise in architecture and strategy.",
    email: "nithya.r@synergionix.com",
    focus: ["Digital modernisation", "Systems integration", "Cloud architecture"],
  },
];
