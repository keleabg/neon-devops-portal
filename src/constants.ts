// ============================================================
// Alex Voss - DevOps Engineer Portfolio - Brand Constants
// All user-editable copy lives here. No em-dashes anywhere.
// ============================================================

// --- Brand ---
export const BRAND = {
  name: "Alex Voss",
  tagline: "Infrastructure as craft.",
  role: "Senior DevOps & SRE Engineer",
  location: "Berlin, Germany",
  email: "alex@vossops.dev",
  resumeUrl: "#",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
} as const;

// --- Navigation ---
export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

// --- Hero ---
export const HERO = {
  eyebrow: "Senior DevOps & SRE",
  headlineLine1: "I build infrastructure",
  headlineLine2: "that stays up.",
  subtext:
    "12 years of keeping production systems alive at scale. Kubernetes, multi-cloud, observability pipelines, and zero-downtime migrations for teams that cannot afford a bad deploy.",
  ctaPrimary: "View my work",
  ctaSecondary: "Get in touch",
} as const;

// --- Terminal mock CLI strings (DevOps commands) ---
export const TERMINAL_COMMANDS = [
  { prompt: "$", cmd: "kubectl get nodes --show-labels", output: "3 nodes ready | cluster: prod-eu-west-1 | v1.29.4" },
  {
    prompt: "$",
    cmd: "terraform plan -out=tfplan",
    output: "Plan: 12 to add, 3 to change, 0 to destroy. Ready.",
  },
  { prompt: "$", cmd: "gh workflow run deploy.yml --ref main", output: "Workflow triggered. Run ID: 8472910" },
  {
    prompt: "$",
    cmd: "aws cloudwatch get-metric-statistics --namespace AWS/EC2",
    output: "CPUUtilization avg: 23.7% | 142 instances healthy",
  },
] as const;

// --- About ---
export const ABOUT = {
  headline: "Architecting resilience.",
  body: "I design and operate the invisible layer that keeps your product online when everything else is on fire. From migrating legacy monoliths to EKS to building GitOps pipelines that ship 40 times a day, I treat infrastructure like product engineering: tested, reviewed, continuously delivered.",
  highlight:
    "Currently open to senior platform engineering roles and fractional SRE consulting for Series A+ startups.",
} as const;

// --- Stats ---
export const STATS = [
  { value: "99.97%", label: "Uptime SLA maintained" },
  { value: "12+", label: "Years in production" },
  { value: "340+", label: "Deployments automated" },
  { value: "18", label: "Clients served" },
] as const;

// --- Tech Stack ---
export const TECH_STACK = [
  { name: "Kubernetes", category: "Orchestration" },
  { name: "Docker", category: "Containerization" },
  { name: "AWS", category: "Cloud" },
  { name: "Terraform", category: "IaC" },
  { name: "GitHub Actions", category: "CI/CD" },
  { name: "Prometheus", category: "Observability" },
  { name: "ArgoCD", category: "GitOps" },
  { name: "Helm", category: "Packaging" },
] as const;

// --- Featured Projects ---
export const PROJECTS = [
  {
    title: "Fintech Platform Migration",
    category: "Cloud Migration",
    timeline: "2024",
    description:
      "Lifted a 120-microservice platform from on-premise to AWS EKS with zero customer-facing downtime. Designed multi-AZ topology, IRSA-based security, and automated canary deployments.",
    tags: ["EKS", "Terraform", "ArgoCD", "Linkerd"],
    metrics: "120 services | 0 downtime | 40% cost reduction",
  },
  {
    title: "Observability Pipeline",
    category: "Platform Engineering",
    timeline: "2023",
    description:
      "Built a centralized observability stack processing 2.4M metrics per second across 8 Kubernetes clusters. Unified logging, tracing, and alerting with Prometheus, Grafana, and OpenTelemetry.",
    tags: ["Prometheus", "Grafana", "OpenTelemetry", "Thanos"],
    metrics: "2.4M metrics/sec | 8 clusters | MTTR reduced 72%",
  },
  {
    title: "GitOps Delivery Pipeline",
    category: "DevOps Automation",
    timeline: "2022",
    description:
      "Designed a GitOps-based delivery pipeline for a 60-engineer organization. Introduced ArgoCD, automated rollback workflows, and pre-commit infrastructure validation.",
    tags: ["ArgoCD", "GitHub Actions", "Helm", "OPA"],
    metrics: "60 engineers | 40 deploys/day | 0 failed rollouts",
  },
] as const;

// --- Testimonials ---
export const TESTIMONIALS = [
  {
    quote:
      "Alex rebuilt our entire deployment pipeline in three months. We went from one deploy per week to shipping on every merge to main. The team has never been more productive.",
    name: "Marie Kohler",
    role: "CTO, Finstack GmbH",
  },
  {
    quote:
      "When our database cluster failed at 3 AM during product launch, Alex was the one who diagnosed it, fixed it, and wrote the postmortem before anyone else woke up. Absolute pro.",
    name: "Dmitri Volkov",
    role: "VP Engineering, Payload Systems",
  },
  {
    quote:
      "We hired Alex for a 6-week SRE audit and ended up keeping him on retainer for two years. He does not just fix things; he teaches your team how to never break them again.",
    name: "Sarah Okonkwo",
    role: "Head of Platform, Orbital Health",
  },
  {
    quote:
      "The migration plan Alex delivered was so thorough our board signed off in one meeting. Executed flawlessly with zero customer impact. I recommend him without reservation.",
    name: "James Hartley",
    role: "CEO, ClearLedger",
  },
] as const;

// --- Contact form ---
export const CONTACT = {
  headline: "Open a secure channel.",
  subtext: "Leave a message and I will get back within 24 hours. No recruiters, no sales pitches.",
  cta: "Send message",
} as const;

// --- Footer ---
export const FOOTER = {
  copy: `Built by Alex Voss. All rights reserved.`,
} as const;
