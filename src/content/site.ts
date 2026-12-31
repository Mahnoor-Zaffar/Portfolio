/** Typed content for the complete portfolio experience. */

export type NavLink = { label: string; href: string };
export type Stat = { value: string; label: string };
export type Capability = { code: string; title: string; description: string; outcomes: string[]; tags: string[] };
export type SkillGroup = { id: string; command: string; label: string; items: string[] };
export type CareerChapter = {
  phase: string;
  signal: string;
  period: string;
  title: string;
  role: string;
  organization: string;
  context: string;
  narrative: string;
  lesson: string;
  unlocked: string;
  evidence: string[];
  milestone?: string;
};
export type CaseStudy = {
  name: string;
  domain: string;
  tagline: string;
  role: string;
  scope: string;
  status: string;
  problem: string;
  constraints: string[];
  solution: string;
  architecture: { label: string; detail: string }[];
  decisions: { choice: string; why: string; tradeoff: string }[];
  evidence: { value: string; label: string }[];
  impact: string;
  tags: string[];
  href: string;
  linkLabel: string;
};
export type Article = { title: string; date: string; readTime: string; href: string; publishedAt?: string };
export type SocialLink = { label: string; href: string; handle: string };
export type FeaturedProject = {
  name: string;
  description: string;
  engineeringDetail: string;
  evidenceLabel: string;
  evidenceHref: string;
};
export type UpstreamContribution = {
  project: string;
  area: string;
  contribution: string;
  href: string;
};

export const profile = {
  firstName: "Mahnoor",
  lastName: "Zaffar",
  fullName: "Mahnoor Zaffar",
  role: "Backend & AI Engineer",
  shortRole: "Backend & AI Engineer",
  handle: "mz://ai-architect",
  email: "mahnoor.zaffar.dev@gmail.com",
  location: "Remote · Working worldwide",
  status: "Available for select AI initiatives",
  experience: "3+ years",
  resumeUrl: "/resume.pdf",
} as const;

export const nav: NavLink[] = [
  { label: "Work", href: "#featured-work" },
  { label: "Evolution", href: "#evolution" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Systems", href: "#systems" },
  { label: "Leadership", href: "#leadership" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Backend & AI Engineer // Production AI Systems",
  headline: "I build real-time AI systems that recover from failures and can be measured.",
  tagline:
    "From secure Python foundations to agentic workflows and RAG platforms, I turn ambitious AI ideas into reliable systems that teams can operate, trust, and scale.",
  primaryAction: "View case studies",
  secondaryAction: "Discuss a project",
  projectLinks: [
    { label: "CuePilot", href: "#case-cuepilot" },
    { label: "Tayari.ai", href: "#case-tayari-ai" },
  ],
  system: [
    { label: "architecture", value: "production ready" },
    { label: "specialism", value: "RAG · agents · automation" },
    { label: "delivery", value: "strategy → shipped system" },
    { label: "leadership", value: "technical execution" },
  ],
} as const;

export const featuredWork = {
  heading: "Featured engineering work",
  description:
    "Two evidence-first systems that show how I design real-time AI for recovery, measurement, and complete product delivery. Each summary opens into a detailed architecture record.",
  items: [
    {
      name: "CuePilot",
      description: "A real-time desktop copilot that streams grounded answers over a single WebSocket, with hybrid BM25 and pgvector retrieval.",
      engineeringDetail: "A typed, ordered WebSocket protocol preserves text through backpressure, cancellation, reconnects, and partial provider failure.",
      evidenceLabel: "View benchmark results",
      evidenceHref: "https://github.com/Mahnoor-Zaffar/CuePilot-Real-Time-Hybrid-Autonomous-Assistant/blob/main/docs/METRICS.semantic.md",
    },
    {
      name: "Tayari.ai",
      description: "An AI mock interview platform for software engineers, with live voice sessions, coding, system design and behavioral rounds, and structured feedback.",
      engineeringDetail: "A replayable WebSocket state machine restores interview context after reconnects and persists sessions across service restarts.",
      evidenceLabel: "View source",
      evidenceHref: "https://github.com/Mahnoor-Zaffar/Tayari.ai",
    },
  ] satisfies FeaturedProject[],
} as const;

export const upstreamWork = {
  heading: "Merged upstream work",
  description:
    "35 merged pull requests across 13 public repositories I don't own, counted from GitHub search on 31 December 2026. These three show the strongest systems, integration, and performance work.",
  items: [
    {
      project: "Temporal Rust SDK",
      area: "Distributed systems · observability",
      contribution: "Corrected worker heartbeat metrics for buffered and custom metrics backends.",
      href: "https://github.com/temporalio/sdk-rust/pull/1593",
    },
    {
      project: "VidXP",
      area: "Video intelligence · performance engineering",
      contribution: "Added a reproducible video-indexing benchmark that can flag performance regressions.",
      href: "https://github.com/grayhatdevelopers/vidxp/pull/128",
    },
    {
      project: "OWASP legacy2mcp",
      area: "Enterprise integration · Java RMI · MCP security",
      contribution: "Exposed allowlisted Java RMI methods as typed MCP tools with write gating, deserialization filtering, and host and port restrictions.",
      href: "https://github.com/OWASP/legacy2mcp/pull/488",
    },
  ] satisfies UpstreamContribution[],
  record: {
    label: "View full contribution record",
    href: "https://github.com/Mahnoor-Zaffar/oss-contributions",
  },
} as const;

export const stats: Stat[] = [
  { value: "3+", label: "Years building production systems" },
  { value: "4", label: "Engineering chapters, one clear trajectory" },
  { value: "4", label: "Flagship systems examined in depth" },
  { value: "24/7", label: "Reliability mindset, from design to release" },
];

export const career = {
  heading: "The evolution",
  description:
    "I did not arrive in AI through prompts alone. I built toward it, layer by layer, beginning with dependable backends, expanding into complete product delivery, and then designing systems that can retrieve knowledge, use tools, learn from feedback, and remain accountable to people.",
  thesis:
    "Each chapter added a capability I still use today. Backend engineering taught me to protect reliability. Full stack ownership connected technical decisions to the user journey. AI engineering added retrieval, agents, evaluation, and human review. Leadership turned those lessons into architecture and delivery systems that teams can operate at scale.",
  chapters: [
    {
      phase: "01",
      signal: "Build the foundation",
      period: "Jul 2023 — Dec 2023",
      title: "Backend foundations",
      role: "Independent Python Engineer",
      organization: "Remote client work",
      context: "The reliability layer",
      narrative:
        "I started where durable products start: beneath the interface. Building APIs, authentication, data models, and operational services taught me that clever features mean little when the foundation is difficult to trust.",
      lesson: "Reliability comes before intelligence.",
      unlocked: "A backend foundation strong enough to support more ambitious products.",
      evidence: [
        "Built secure Python APIs and authentication services.",
        "Designed PostgreSQL schemas around real operational workflows.",
        "Learned to treat validation, observability, and maintainability as product features.",
      ],
    },
    {
      phase: "02",
      signal: "Own the journey",
      period: "2024 — 2025",
      title: "Full stack delivery",
      role: "Independent Product Engineer",
      organization: "Remote client engagements",
      context: "From service to complete product",
      narrative:
        "Backend ownership expanded into the interface and delivery layer. I began shipping the entire journey, connecting Python services to focused React and TypeScript experiences and seeing how architecture choices shape real user behaviour.",
      lesson: "A system is only complete when the whole experience works.",
      unlocked: "Product thinking across the interface, API, data, and release path.",
      evidence: [
        "Delivered responsive product interfaces and API integrations.",
        "Improved performance and conversion focused user journeys.",
        "Built maintainable solutions that reduced operating overhead.",
      ],
    },
    {
      phase: "03",
      signal: "Add intelligence",
      period: "2025 — Oct 2026",
      title: "AI systems engineering",
      role: "AI Automation Engineer",
      organization: "Independent engineering · VORTEX TECH",
      context: "Intelligence becomes infrastructure",
      narrative:
        "The product layer became intelligent. I moved beyond isolated model calls into retrieval, agents, evaluation, automation, and human review, while deepening the machine learning fundamentals underneath them. The question changed from whether AI could answer to whether the complete system could be trusted to act.",
      lesson: "Useful AI needs context, controls, and feedback loops.",
      unlocked: "Production RAG, agentic workflows, model evaluation, and governed automation.",
      evidence: [
        "Built RAG pipelines that made business knowledge searchable and dependable.",
        "Integrated OpenAI and Anthropic models with validation, monitoring, and cost controls.",
        "Developed and evaluated predictive models during a focused machine learning apprenticeship.",
      ],
      milestone: "VORTEX TECH · Machine Learning Engineer apprenticeship · Sep 2026 — Oct 2026",
    },
    {
      phase: "04",
      signal: "Scale the decisions",
      period: "Sep 2026 — Present",
      title: "AI leadership",
      role: "Head of Execution · Senior AI Engineer",
      organization: "NetOps Technology",
      context: "Architecture meets execution",
      narrative:
        "Today I own end-to-end technical execution across client delivery, translating requirements into roadmaps and coordinating engineering, quality, and product work through release.",
      lesson: "Architecture includes how teams decide, deliver, and recover.",
      unlocked: "AI solution architecture and execution leadership across the full delivery cycle.",
      evidence: [
        "Own project delivery and technical execution across engineering, quality, and product teams.",
        "Introduced repeatable scoping, engineering handoff, quality, and release workflows.",
        "Partner with executive leadership to translate client requirements into technical roadmaps.",
      ],
      milestone: "Los Angeles, United States · Remote · Full time",
    },
  ] satisfies CareerChapter[],
} as const;

export const capabilities = {
  heading: "AI systems I architect",
  description:
    "The work is not a model call wrapped in a demo. It is the complete system around intelligence: context, tools, controls, evaluation, and reliable delivery.",
  items: [
    { code: "SYS.01", title: "RAG & knowledge systems", description: "Grounded AI experiences that transform scattered business data into useful, traceable answers.", outcomes: ["Retrieval architecture", "Vector search", "Evaluation loops"], tags: ["RAG", "LlamaIndex", "LangChain", "Vector DBs"] },
    { code: "SYS.02", title: "Agents & automation", description: "Tool using workflows that remove repetitive work while keeping people in control of consequential decisions.", outcomes: ["Tool calling", "Persistent workflows", "Human approval gates"], tags: ["AI Agents", "Python", "Orchestration", "Automation"] },
    { code: "SYS.03", title: "Model integration & control", description: "Production model layers with structured output, failure handling, monitoring, and cost conscious routing.", outcomes: ["Validation", "Observability", "Cost controls"], tags: ["OpenAI", "Anthropic", "Evaluation", "Guardrails"] },
    { code: "SYS.04", title: "Secure AI platforms", description: "FastAPI and PostgreSQL foundations that make intelligent products safe, maintainable, and ready to grow.", outcomes: ["API architecture", "Data design", "Production delivery"], tags: ["FastAPI", "PostgreSQL", "Docker", "CI/CD"] },
  ] satisfies Capability[],
} as const;

export const projects: { heading: string; description: string; items: CaseStudy[]; more: { label: string; href: string } } = {
  heading: "Selected system case studies",
  description:
    "Four systems, examined beyond the feature list: the constraint, the architecture, the evidence, and the operational value created.",
  items: [
    {
      name: "Tayari.ai",
      domain: "Interview intelligence",
      tagline: "Context-aware technical interview practice, built as a resilient product rather than a scripted chatbot.",
      role: "Product architect · AI engineer",
      scope: "End-to-end platform architecture",
      status: "Production-grade build",
      problem: "Generic mock interviews ignore the candidate's resume, target role, and learning history. The result is practice without continuity and feedback too vague to guide the next attempt.",
      constraints: [
        "Candidate context must shape every interview round.",
        "Voice, coding, and evaluation must share resumable session state.",
        "Untrusted code must stay isolated from application services.",
      ],
      solution: "I designed a real-time voice platform that grounds interviews in resume and job-description context, streams coding, system-design, and behavioral rounds over WebSockets, and runs structured evaluation after each session.",
      architecture: [
        { label: "Context intake", detail: "Resume and job description parsing" },
        { label: "Interview runtime", detail: "WebSocket session state machine" },
        { label: "Evaluation plane", detail: "Structured multi-dimension scoring" },
        { label: "Learning loop", detail: "Reports and progress history" },
      ],
      decisions: [
        { choice: "Modular monolith first", why: "Keep feature boundaries explicit without paying the operational cost of early microservices.", tradeoff: "Extraction stays possible, but deployment remains intentionally unified." },
        { choice: "Replayable session state", why: "Let candidates recover from a dropped socket without losing interview context.", tradeoff: "Adds persistence and transition rules to the real-time path." },
        { choice: "Sandboxed code execution", why: "Evaluate candidate code without trusting it inside the application runtime.", tradeoff: "Requires strict resource limits and an isolated execution queue." },
      ],
      evidence: [
        { value: "610", label: "Backend test functions in CI scope" },
        { value: "99", label: "Frontend test cases" },
        { value: "8", label: "Playwright auth tests" },
      ],
      impact: "Candidates get a repeatable practice loop: realistic conversation, evidence-based scoring, and progress history that turns each interview into context for the next one.",
      tags: ["FastAPI", "Next.js", "WebSockets", "PostgreSQL", "Redis"],
      href: "https://github.com/Mahnoor-Zaffar/Tayari.ai#screenshots",
      linkLabel: "See screenshots",
    },
    {
      name: "CuePilot",
      domain: "Real-time AI infrastructure",
      tagline: "A desktop copilot engineered around the failures that appear between retrieval, transport, and the interface.",
      role: "Systems architect · AI infrastructure engineer",
      scope: "Desktop, gateway, retrieval, and observability",
      status: "Benchmarked reference system",
      problem: "Real-time assistants fail outside the happy path: slow clients lose tokens, sockets die mid-answer, retrieval services degrade, and retries can duplicate text or cost.",
      constraints: [
        "A slow client must never corrupt or silently lose answer text.",
        "Cancellation must stop upstream generation and cost.",
        "Retrieval and state services must degrade without taking the assistant down.",
      ],
      solution: "I built an Electron and React client over a FastAPI gateway with ordered WebSocket frames, hybrid BM25 and pgvector retrieval, Redis-backed session state, cancellation, backpressure control, and OpenTelemetry traces.",
      architecture: [
        { label: "Desktop edge", detail: "Electron and React interaction layer" },
        { label: "Streaming gateway", detail: "Ordered, typed WebSocket protocol" },
        { label: "Retrieval fabric", detail: "BM25 and pgvector fused with RRF" },
        { label: "Operations plane", detail: "Redis state and OpenTelemetry traces" },
      ],
      decisions: [
        { choice: "One ordered socket", why: "Keep text, tool calls, cancellation, and terminal states in one observable protocol.", tradeoff: "The gateway owns strict frame ordering and backpressure." },
        { choice: "Hybrid retrieval", why: "Recover semantic matches without giving up exact identifier search.", tradeoff: "Fusion quality must be measured instead of assumed." },
        { choice: "Graceful degradation", why: "Keep the core assistant usable when Redis, Postgres, or a hosted model is unavailable.", tradeoff: "Fallback stores need the same interfaces and clear degraded-state reporting." },
      ],
      evidence: [
        { value: "~1.1ms", label: "p95 gateway overhead, mock provider" },
        { value: "88%", label: "Hybrid recall@5, 100 queries (BM25 alone: 87%)" },
        { value: "−49.7%", label: "Benchmark: frames, no text loss" },
      ],
      impact: "The assistant remains inspectable and useful through infrastructure loss, can run without an API key, and makes latency, sources, and degraded states visible instead of hiding them.",
      tags: ["Electron", "FastAPI", "pgvector", "Redis", "OpenTelemetry"],
      href: "https://github.com/Mahnoor-Zaffar/CuePilot-Real-Time-Hybrid-Autonomous-Assistant#try-it-without-cloning",
      linkLabel: "Try it",
    },
    {
      name: "ContainerOps AI",
      domain: "Agentic infrastructure",
      tagline: "A production-minded container stack operated by an AI agent through Docker MCP, with permission tiers and a propose, approve, act and verify workflow.",
      role: "AI infrastructure architect",
      scope: "Agent governance, containers, and recovery",
      status: "Operational reference stack",
      problem: "Container demos often stop at deployment, while infrastructure agents are given tools without enough distinction between observation, recovery, and destructive change.",
      constraints: [
        "Diagnosis must not imply permission to change infrastructure.",
        "Persistent data must survive container replacement and failure.",
        "Every automated action needs an audit trail and a verification step.",
      ],
      solution: "I created a hardened FastAPI and PostgreSQL stack operated through Docker MCP. Permission tiers and an observe → reason → propose → approve → act → verify protocol govern diagnosis, restart, backup, restore, and recovery workflows.",
      architecture: [
        { label: "Observe", detail: "Health, state, and log inspection" },
        { label: "Reason + propose", detail: "Bounded diagnosis and remediation plan" },
        { label: "Approve + act", detail: "Permission-tiered Docker MCP tools" },
        { label: "Verify", detail: "Recovery checks and structured action logs" },
      ],
      decisions: [
        { choice: "Three permission tiers", why: "Separate read, write, and destructive authority before a tool reaches Docker.", tradeoff: "More explicit approvals in exchange for safer automation." },
        { choice: "Health-aware orchestration", why: "A running process is not the same as a healthy service.", tradeoff: "Startup and recovery depend on meaningful health contracts." },
        { choice: "Compose over Kubernetes", why: "Demonstrate production concerns without adding orchestration the workload does not need.", tradeoff: "Designed for a focused stack, not multi-cluster scheduling." },
      ],
      evidence: [
        { value: "8", label: "Operational workflows" },
        { value: "3", label: "Tool permission tiers" },
        { value: "5", label: "CI quality gates" },
      ],
      impact: "It turns AI operations into an auditable control system: useful for incident response, constrained by least privilege, and backed by recovery procedures when automation is wrong.",
      tags: ["Docker MCP", "FastAPI", "PostgreSQL", "Trivy", "GitHub Actions"],
      href: "https://github.com/Mahnoor-Zaffar/ContainerOps-AI/blob/main/DEMO.md",
      linkLabel: "Read the demo script",
    },
    {
      name: "LinkedKraft",
      domain: "Multilingual AI product",
      tagline: "A LinkedIn writing system designed around native voice, language-specific conventions, and account-safe publishing.",
      role: "Product architecture · multilingual AI and publishing safeguards",
      scope: "Voice modelling, safety, and publishing",
      status: "Live product",
      problem: "English-first writing tools translate into other languages but rarely sound native. One-time voice cloning also drifts because it never learns from the posts that actually perform.",
      constraints: [
        "Every language needs native hooks, rhythm, and formatting conventions.",
        "A voice model must improve from real performance without becoming generic.",
        "Publishing must avoid scraping, credential sharing, and engagement bots.",
      ],
      solution: "I owned the architecture decisions for separate voice models per language, RTL-native Arabic, performance-informed retraining, on-device reach checks, scheduling, and publishing through LinkedIn's official API.",
      architecture: [
        { label: "Voice intake", detail: "Private writing samples and language context" },
        { label: "Voice DNA", detail: "Language-specific style model" },
        { label: "Draft + risk", detail: "Generation and on-device reach checks" },
        { label: "Publish + learn", detail: "Official API and performance signals" },
      ],
      decisions: [
        { choice: "One voice model per language", why: "Treat multilingual writing as native composition rather than translation.", tradeoff: "More model and evaluation paths to maintain." },
        { choice: "Performance-informed retraining", why: "Learn from posts that resonate instead of freezing a voice from three samples.", tradeoff: "Improvement is slower, but drift becomes measurable." },
        { choice: "Official API only", why: "Protect accounts from scraping and unofficial engagement automation.", tradeoff: "Product behavior stays inside LinkedIn's supported publishing surface." },
      ],
      evidence: [
        { value: "30", label: "Supported languages" },
        { value: "RTL", label: "Native Arabic path" },
        { value: "API", label: "Official publishing path" },
      ],
      impact: "Multilingual professionals can publish in a voice that fits their language and audience without scraping, engagement bots, or handing an automation tool their LinkedIn password.",
      tags: ["Voice models", "Multilingual AI", "RTL", "OAuth", "Product architecture"],
      href: "https://www.linkedkraft.com/",
      linkLabel: "Visit the product",
    },
  ],
  more: { label: "Open the full GitHub archive", href: "https://github.com/Mahnoor-Zaffar" },
};

export const writing = {
  heading: "Field notes",
  description: "Short engineering notes on the failure modes between a working demo and a system people can trust.",
  publication: "Crazy Engineers",
  href: "https://mahnoorzaffar.hashnode.dev/",
  items: [
    { title: "Scaling Databases: Index First, Replicate Later, Shard Last", date: "Dec 4, 2026", readTime: "7 min", href: "https://mahnoorzaffar.hashnode.dev/scaling-databases-index-first-replicate-later-shard-last" },
    { title: "Why `200 OK` and `Running`: 4 Silent Failures Before Production", date: "Dec 3, 2026", readTime: "6 min", href: "https://mahnoorzaffar.hashnode.dev/why-200-ok-and-running-4-silent-failures-before-production" },
    { title: "Your Python API Works Locally. Will It Survive Production?", date: "Dec 1, 2026", readTime: "6 min", href: "https://mahnoorzaffar.hashnode.dev/your-python-api-works-locally-will-it-survive-production" },
  ] satisfies Article[],
} as const;

export const leadership = {
  heading: "Execution is part of the architecture",
  description: "Senior engineering is not only choosing the right system. It is creating the clarity, controls, and delivery rhythm that let a team ship it well.",
  principles: [
    { number: "01", title: "Translate the signal", text: "Turn executive and client goals into technical decisions, milestones, and explicit tradeoffs." },
    { number: "02", title: "Design the delivery system", text: "Create repeatable engineering and quality workflows that resist scope drift and late surprises." },
    { number: "03", title: "Protect production", text: "Build validation, review, monitoring, and release discipline into the plan rather than adding them at the end." },
    { number: "04", title: "Keep humans in control", text: "Use automation to increase leverage while preserving clear approval points for high impact actions." },
  ],
  quote: "The strongest AI system is the one a real team can understand, operate, and improve.",
} as const;

export const skills = {
  heading: "Technical stack",
  description: "A senior AI practice built on strong backend, data, and delivery foundations.",
  groups: [
    { id: "ai", command: "inspect --layer intelligence", label: "AI Architecture", items: ["RAG", "AI Agents", "LangChain", "LlamaIndex", "Vector Databases", "OpenAI API", "Anthropic API", "Model Evaluation", "Prompt Engineering", "Human Review"] },
    { id: "backend", command: "inspect --layer services", label: "Backend Systems", items: ["Python", "FastAPI", "Django", "Flask", "REST APIs", "GraphQL", "WebSockets", "Celery", "Authentication"] },
    { id: "data", command: "inspect --layer data", label: "Data & ML", items: ["PostgreSQL", "SQL", "Redis", "MongoDB", "Machine Learning", "Predictive Modeling", "Data Science", "SQLAlchemy"] },
    { id: "delivery", command: "inspect --layer delivery", label: "Infrastructure", items: ["Docker", "AWS", "GitHub Actions", "CI/CD", "Linux", "Nginx", "MLOps", "Vercel"] },
    { id: "product", command: "inspect --layer interface", label: "Product Delivery", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Shopify", "Accessibility", "Performance"] },
  ] satisfies SkillGroup[],
} as const;

export const contact = {
  heading: "Bring me the hard AI problem",
  message: "If you are building an AI product, modernizing a workflow, or turning scattered knowledge into an operating system, let us map the architecture.",
  closing: "Transmission channel monitored. Thoughtful messages get thoughtful replies.",
} as const;

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Mahnoor-Zaffar", handle: "Mahnoor-Zaffar" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mahnoor-zaffar/", handle: "mahnoor-zaffar" },
  { label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
];
