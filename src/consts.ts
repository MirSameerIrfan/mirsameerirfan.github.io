export const SITE = {
  name: "Mir Sameer Irfan",
  role: "AI Engineer",
  location: "St. Catharines, ON",
  contact: "https://www.linkedin.com/in/mirsameerirfan/",
  resume: "/Mir-Sameer-Irfan-Resume.pdf",
  description:
    "Mir Sameer Irfan is an AI engineer in Ontario who builds AI tools with Python, connects agents through MCP and tests retrieval-augmented generation (RAG) systems.",
};

export const NAV = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/skills/", label: "Skills", icon: "code" },
  { href: "/experience/", label: "Experience", icon: "briefcase" },
  { href: "/work/", label: "Projects", icon: "folder" },
  { href: "/blog/", label: "Writing", icon: "pen" },
] as const;

export const SOCIALS = [
  { href: "https://github.com/MirSameerIrfan", label: "GitHub" },
  { href: SITE.contact, label: "LinkedIn" },
];

// Items are always visible on both pages. Details expand on the Skills page.
export const SKILLS = [
  {
    id: "languages",
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "Bash"],
    example: "At Accenture, my Python scripts run health checks on every new ticket. I also wrote a Python test suite that scores my support bot’s answers.",
    link: { label: "Read my Python code on GitHub", href: "https://github.com/MirSameerIrfan/support-rag-eval/blob/main/eval/run_eval.py" },
    details: [
      { label: "Python libraries", tools: ["pandas", "NumPy", "Beautiful Soup"] },
    ],
  },
  {
    id: "platforms",
    group: "AI platforms & models",
    items: ["OpenAI Platform", "Anthropic Platform", "Amazon Bedrock", "Azure AI Foundry", "Claude", "Gemini"],
    example: "I used Gemini to grade a support bot’s answers, then compared its scores with my own to see which mistakes it missed.",
    link: { label: "How I checked the grader", href: "/work/support-rag-eval/#can-i-trust-the-automatic-grading" },
    details: [
      { label: "Model operations", tools: ["Model registries", "Model deployment"] },
    ],
  },
  {
    id: "automation",
    group: "Agents & automation",
    items: ["MCP", "Copilot Studio", "n8n", "Multi-agent systems", "Prompt engineering", "AI guardrails"],
    example: "I built a triage agent that sorts new tickets and an MCP tool that lets agents search past incidents and troubleshooting guides.",
    link: { label: "My work at Accenture", href: "/experience/" },
    details: [
      { label: "Agent workflows", tools: ["LLM agents", "Ticket triage", "Incident investigation"] },
      { label: "Integrations", tools: ["Webhooks", "Postman", "JSON", "XML"] },
      { label: "Support tools", tools: ["Salesforce", "Zendesk", "Jira", "Linear", "ServiceNow", "Notion", "Incident management", "Runbooks"] },
    ],
  },
  {
    id: "evaluation",
    group: "Search & evaluation",
    items: ["RAG", "Vector databases", "Google Cloud Discovery Engine", "LLM evaluations", "MLflow", "pytest"],
    example: "I built a support bot that searches help articles before it answers. My tests check which articles it finds and when it should say “I don’t know.”",
    link: { label: "How I tested the bot’s answers", href: "/work/support-rag-eval/" },
    details: [
      { label: "Answer quality", tools: ["Citation tracking", "Human evaluation"] },
      { label: "Data analysis", tools: ["Databricks", "Power BI", "Tableau", "Excel VBA"] },
    ],
  },
  {
    id: "development",
    group: "Full-stack systems",
    items: ["React", "Node.js", "Spring Boot", "PostgreSQL", "REST", "GraphQL", "gRPC"],
    example: "I build web interfaces and the APIs behind them. For MoneyScope, I put credit cards, loans and recurring bills on one calendar.",
    link: { label: "How I fixed a date bug in MoneyScope", href: "/work/moneyscope/" },
    details: [
      { label: "Web development", tools: ["TanStack Start", "Tailwind CSS", "Stripe", "Git"] },
      { label: "Databases", tools: ["Prisma", "Supabase", "MySQL", "MongoDB", "SQL Server", "T-SQL"] },
      { label: "Testing & debugging", tools: ["Vitest", "Chrome DevTools", "FullStory", "Sentry"] },
    ],
  },
  {
    id: "cloud",
    group: "Cloud & DevOps",
    items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "CI/CD", "GitHub Actions"],
    example: "At Accenture, I investigate failures in AI services running on Kubernetes. I trace gRPC requests and check PostgreSQL to find where a request failed.",
    link: { label: "My work in production support", href: "/experience/" },
    details: [
      { label: "Cloud services", tools: ["Azure Functions", "Key Vault", "EC2", "S3", "IAM", "CloudWatch", "Azure DevOps"] },
      { label: "Monitoring", tools: ["Grafana", "Datadog", "ELK Stack", "Dynatrace"] },
      { label: "Systems", tools: ["Linux", "Windows Server", "VMware", "KVM"] },
      { label: "Networking", tools: ["DNS", "TCP/IP", "SSL/TLS", "SSH", "Tailscale", "VPN", "FortiGate", "Nginx", "Apache"] },
      { label: "Identity & access", tools: ["SSO", "SAML", "OpenID Connect", "OAuth", "MFA", "SCIM", "RBAC", "Access approvals"] },
      { label: "Directory services", tools: ["Microsoft Entra ID", "Okta", "Active Directory"] },
    ],
  },
] as const;

export const EXPERIENCE = [
  {
    years: "2026–now",
    period: "Jan 2026 — Present",
    role: "Enterprise AI Support Engineer",
    company: "Accenture",
    place: "St. Catharines, ON",
    summary: "I rolled out a triage agent and a custom MCP tool to the whole team. The troubleshooting guides I wrote cut repeat escalations by",
    highlight: "about 40%",
    points: [
      "I built a multi-agent system that investigates incidents. Agents use my MCP tool to search past cases and procedures in parallel, then suggest fixes for an engineer to review.",
      "I built a retrieval agent that finds the relevant troubleshooting guide for a case. I also added checks for sensitive data and inappropriate AI responses.",
      "My Python scripts check system health and verify data on every new ticket.",
      "I investigate failures in AI inference services running in Docker on Kubernetes. I trace gRPC requests, read application code and query PostgreSQL to isolate the cause.",
      "I resolve most API, SSO, SCIM and access control issues directly. I use Grafana and Datadog to document recurring bugs for the engineering team.",
    ],
  },
  {
    years: "2024–25",
    period: "Sep 2024 — Dec 2025",
    role: "IT Support Specialist",
    company: "SSCI IT Services",
    place: "Mississauga, ON",
    summary: "I led the response to two major outages and maintained",
    highlight: "95%+ customer satisfaction",
    points: [
      "I handled more than 80 tickets a week in Zendesk, supporting Docker applications and Linux servers.",
      "I diagnosed DNS, Apache, Nginx and permissions issues, and documented the fixes in a shared troubleshooting library.",
      "During outages, I coordinated the response, kept clients updated and wrote post-incident reports. Both incidents ended with no lost accounts.",
    ],
  },
  {
    years: "2022–23",
    period: "Jun 2022 — Apr 2023",
    role: "Customer Experience Quality Operations Associate",
    company: "Amazon Development Center",
    place: "Remote",
    summary: "I tracked recurring failures across customer experience platforms and recommended changes to escalation workflows",
    points: [],
  },
  {
    years: "2019–22",
    period: "Sep 2019 — Jun 2022",
    role: "Front End Developer",
    company: "Claro Software Solutions",
    place: "Hyderabad, India",
    summary: "I built React interfaces and Spring Boot APIs. Testing and debugging helped cut post-release bugs by",
    highlight: "20%",
    points: [
      "I built reusable React and TypeScript components for client projects and took Java APIs from specification through deployment.",
      "I integrated Stripe payments and traced authentication errors, failed transactions and missing webhooks in production.",
    ],
  },
];

export const EDUCATION = [
  {
    period: "2023 — 2024",
    title: "Post Graduate Diploma, Information Technology Business Analysis",
    school: "Conestoga College, Kitchener, ON",
  },
  {
    period: "2015 — 2019",
    title: "Bachelor of Engineering, Computer Science",
    school: "Osmania University, Hyderabad, India",
  },
];
