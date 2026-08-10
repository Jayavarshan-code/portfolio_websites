import type { Project } from "@/types/project";

/**
 * Every project shown across the site lives here. To add a new project:
 * append an object to this array with a unique `slug`. If it includes a
 * `caseStudy` block, a full case-study page is generated automatically at
 * /work/[slug] — no routing or component changes required.
 */
export const projects: Project[] = [
  {
    slug: "finance-operations-intelligence",
    title: "Finance Operations Intelligence",
    category: "Finance Intelligence",
    tagline: "AI-assisted financial decision intelligence",
    shortDescription:
      "A finance intelligence platform that consolidates fragmented financial data, validates it, and uses grounded AI to explain what changed and where to investigate.",
    longDescription:
      "A finance intelligence platform that consolidates fragmented financial data, identifies significant performance movements, traces them back to validated financial evidence, and uses grounded AI to explain what changed and where management should investigate.",
    tags: ["Finance", "AI", "Analytics", "Decision Intelligence"],
    featured: true,
    status: "in-progress",
    statusLabel: "Portfolio project — actively developed",
    capabilities: [
      {
        title: "Financial Pulse",
        description:
          "Revenue, EBITDA, margin and cash conversion indicators calculated by the deterministic engine.",
      },
      {
        title: "Working Capital Intelligence",
        description: "AR, AP, inventory, DSO, DPO and CCC tracked as a connected system.",
      },
      {
        title: "Finance Copilot",
        description: "Natural-language finance questions answered from validated facts.",
      },
      {
        title: "CFO Commentary",
        description: "AI-generated management interpretation grounded in validated facts.",
      },
    ],
    technologies: [
      "Deterministic financial computation engine",
      "Multi-source data ingestion and normalization",
      "Data quality validation layer",
      "Evidence-linked fact store",
      "Grounded AI interpretation layer",
      "Structured report generation",
    ],
    caseStudy: {
      heroSubtitle: "Turning fragmented financial data into validated decisions.",
      problem: {
        heading: "Consolidating financial data still consumes days, not minutes.",
        body: [
          "Finance teams often spend significant time consolidating data from ERP exports, spreadsheets, banking files and operational systems before management can understand what actually changed.",
          "By the time the numbers are consolidated, the underlying movements — the actual drivers behind a margin shift or a working capital swing — are difficult to trace back to evidence.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "The gap between raw financial data and a decision management can act on is where the real cost sits — not in the numbers themselves, but in the time spent reconciling, formatting and re-explaining them every reporting cycle.",
          "Finance Operations Intelligence is built to shorten the distance between raw financial data, validated financial intelligence, management understanding and investigation.",
        ],
      },
      solution: {
        heading: "A validated finance layer with an AI interpretation layer on top.",
        intro: "The platform is designed as a set of connected engines, not a single black box:",
        items: [
          "Multi-source finance data ingestion from ERP exports, spreadsheets and banking files",
          "Data quality checks that flag incomplete, inconsistent or out-of-range records before they reach analysis",
          "Entity normalization across accounts, cost centers and reporting periods",
          "Deterministic KPI calculations for revenue, margin, EBITDA and cash metrics",
          "Working capital analytics covering AR, AP, inventory and cash conversion",
          "Budget variance analysis against plan and prior period",
          "Exception detection for movements that fall outside expected ranges",
          "Evidence-backed driver analysis that links a movement to its supporting records",
          "A Finance Fact Pack — the validated layer the AI is allowed to read from",
          "Grounded CFO commentary generated from the Fact Pack",
          "Finance Q&A for natural-language questions answered from validated facts",
          "Management report generation structured from the same validated layer",
        ],
      },
      architecture: {
        heading: "Financial computation and AI interpretation are deliberately separate.",
        intro:
          "This separation is the core architectural decision behind the platform. Deterministic engines calculate and validate every financial fact. The AI never calculates EBITDA, margin, working capital or any other metric — it only interprets numbers that have already been computed and validated.",
        flow: [
          "Financial Data",
          "Data Quality",
          "Deterministic Finance Engine",
          "Validated Finance Facts",
          "AI Interpretation",
          "CFO Commentary / Q&A / Reports",
        ],
        note: "If a number appears in a commentary or answer, it was computed by the deterministic engine first — never generated by the language model.",
      },
      capabilities: [
        {
          title: "Financial Pulse",
          description:
            "Revenue, EBITDA, margin and cash conversion indicators, calculated by the deterministic engine and refreshed each period.",
        },
        {
          title: "Performance Intelligence",
          description:
            "Period-over-period movement and trend analysis that surfaces what changed before anyone has to ask.",
        },
        {
          title: "Working Capital Intelligence",
          description:
            "AR, AP, inventory, DSO, DPO and CCC tracked as a connected system rather than isolated ratios.",
        },
        {
          title: "Management Exceptions",
          description: "Issues and movements that fall outside expected ranges, flagged for management attention.",
        },
        {
          title: "Finance Copilot",
          description:
            "Natural-language finance questions answered from the validated Fact Pack, not from free-form generation.",
        },
        {
          title: "CFO Commentary",
          description:
            "AI-generated management interpretation grounded in validated facts, framed the way a CFO would present it to a board.",
        },
        {
          title: "Management Reports",
          description: "Structured monthly reporting generated directly from the validated financial layer.",
        },
      ],
      aiApproach: {
        heading: "Grounded generation, not open-ended narration.",
        body: [
          "The AI layer only sees output from the deterministic engine — the Finance Fact Pack — and is scoped to interpret, explain and answer questions using those validated facts.",
          "This keeps the language model doing what it's good at — explaining, summarizing and answering — while keeping it out of the one place it shouldn't be: calculating financial metrics.",
        ],
      },
      evidenceModel: {
        heading: "Every insight can be traced back to evidence.",
        intro: "The platform is built around a simple chain of reasoning:",
        steps: [
          "What happened?",
          "Why did it happen?",
          "What evidence supports this?",
          "What should management investigate?",
        ],
        note: "Insights are expressed as a validated movement with supporting evidence and an investigation direction — not as a claimed cause. Where the evidence doesn't establish why something happened, the system points to where to look rather than asserting an explanation it can't support.",
      },
      technologies: [
        "Deterministic financial computation engine",
        "Multi-source data ingestion and normalization",
        "Data quality validation layer",
        "Evidence-linked fact store",
        "Grounded AI interpretation layer",
        "Structured report generation",
      ],
      outcome: {
        heading: "Where this stands today",
        body: [
          "Finance Operations Intelligence is a personal portfolio build, not a system deployed at a company. It exists to demonstrate an architecture — separating deterministic financial computation from AI interpretation — that finance teams need as they adopt AI.",
          "The focus has been on getting the validation and evidence model right before layering on generation, rather than the reverse.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "Most ‘AI for finance’ demos let a language model touch the numbers directly, which makes the output fast but unreliable. This project takes the slower path: build the deterministic layer first, validate it, and only then let AI interpret what has already been proven.",
          "That ordering — compute, validate, then interpret — is the part of this build worth defending in front of a CFO.",
        ],
      },
    },
    order: 1,
  },
  {
    slug: "agentic-contract-lifecycle-management",
    title: "Agentic Contract Lifecycle Management",
    category: "Legal Tech / Agentic AI",
    tagline: "Autonomous contract lifecycle operations",
    shortDescription:
      "An end-to-end agentic contract lifecycle platform with autonomous triage, risk analysis, compliance review and obligation monitoring.",
    longDescription:
      "An end-to-end agentic contract lifecycle platform with autonomous contract triage, risk analysis, compliance review, legal research, redlining, cross-document conflict detection, negotiation analysis, obligation monitoring and regulatory watching.",
    tags: ["Legal Tech", "Agentic AI", "Automation", "Compliance"],
    featured: false,
    status: "in-progress",
    statusLabel: "Portfolio project — in development",
    capabilities: [
      {
        title: "Contract Triage",
        description: "Autonomous intake and classification of incoming contracts and amendments.",
      },
      {
        title: "Risk & Compliance Review",
        description: "Agents flag clauses that create risk or fall outside compliance policy.",
      },
      {
        title: "Redlining & Negotiation",
        description: "Cross-document conflict detection and negotiation analysis support redlining decisions.",
      },
      {
        title: "Obligation Monitoring",
        description: "Ongoing tracking of contractual obligations and the regulatory changes that affect them.",
      },
    ],
    technologies: [
      "Agentic orchestration",
      "Document intelligence",
      "Retrieval-grounded legal research",
      "Compliance rules engine",
      "Obligation monitoring",
    ],
    order: 2,
  },
];
