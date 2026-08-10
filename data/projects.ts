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
      "An AI-assisted financial decision-support platform that turns fragmented financial data into validated insights, CFO-ready commentary, and a clear investigation trail — without ever letting the AI touch the numbers themselves.",
    longDescription:
      "Finance Operations Intelligence consolidates fragmented financial data, computes every KPI and exception deterministically, and hands only the validated results to a grounded AI layer — which explains what changed, answers finance questions with a confidence level attached, and drafts the monthly management report.",
    tags: ["Finance", "AI", "Analytics", "Decision Intelligence"],
    featured: true,
    status: "in-progress",
    statusLabel: "Portfolio project — actively developed",
    capabilities: [
      {
        title: "Financial Pulse",
        description:
          "Revenue, EBITDA, margin and cash conversion indicators computed by a deterministic enrichment engine.",
      },
      {
        title: "Management Attention Queue",
        description: "A ranked queue of exceptions, each with an Evidence → Explanation → Investigate drawer.",
      },
      {
        title: "Working Capital Intelligence",
        description: "AR, AP, inventory, DSO, DPO and CCC tracked as a connected system.",
      },
      {
        title: "Grounded Finance Copilot",
        description: "Finance Q&A that returns a confidence level and flags when the evidence isn't sufficient.",
      },
    ],
    technologies: [
      "Next.js (App Router) + TypeScript",
      "Tailwind CSS v4",
      "Recharts",
      "Anthropic Claude API (server-side only)",
      "Deterministic enrichment engine",
      "Hand-written UI primitives",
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
        heading: "A four-stage workflow: Monitor, Understand, Investigate, Act.",
        intro:
          "The platform isn't a single dashboard — it's a real, navigable workflow, and every stage is backed by a deterministic engine underneath:",
        items: [
          "Monitor — a KPI pulse with inline sparklines, a ranked Management Attention queue, and a deterministic “What Changed?” narrative",
          "Understand: Working Capital — where cash is trapped across AR, AP, inventory and cash conversion cycle",
          "Understand: Profitability — how revenue, COGS and opex combine to move EBITDA, shown as a single bridge",
          "Investigate: Exceptions — a severity- and impact-ranked queue with an Evidence → Explanation → Investigate drawer on every item",
          "Investigate: Copilot — grounded natural-language Q&A that returns a structured answer, a confidence level, and an explicit flag when the evidence isn't sufficient",
          "Act: Reports — a generated monthly management report combining the deterministic engine's output with AI commentary",
          "A rebrandable client template — swap two files (client config and dataset) and every KPI, chart and AI fact pack retarget automatically",
        ],
      },
      architecture: {
        heading:
          "Financial computation and AI interpretation are deliberately separate — enforced in code, not just prompted for.",
        intro:
          "Every KPI, exception and financial-impact estimate is computed by a single deterministic enrichment engine. The AI layer never calculates — it's handed a closed “fact pack” of numbers the engine already validated, and is explicitly instructed never to invent, estimate or alter a value. The boundary between deterministic and AI-generated logic is documented inline in the code itself, not only in this description.",
        flow: [
          "Financial Data",
          "Deterministic Enrichment Engine",
          "Validated Fact Pack",
          "AI Interpretation (server-side only)",
          "CFO Commentary / Copilot / Reports",
        ],
        highlightRange: [3, 4],
        note: "If a number appears in commentary, a Copilot answer, or a report, the enrichment engine computed it first — and the AI provider's API key never reaches the browser.",
      },
      capabilities: [
        {
          title: "Financial Pulse",
          description:
            "Revenue, EBITDA, margin and cash conversion indicators with inline sparklines, computed by the deterministic engine and refreshed every period.",
        },
        {
          title: "Management Attention Queue",
          description:
            "A ranked queue of the movements and exceptions that actually need a decision this period, driven by a deterministic “What Changed?” narrative.",
        },
        {
          title: "Working Capital Intelligence",
          description: "AR, AP, inventory, DSO, DPO and CCC tracked as one connected system, not isolated ratios.",
        },
        {
          title: "Profitability Bridge",
          description: "A revenue → COGS → opex → EBITDA bridge that shows exactly what moved and by how much.",
        },
        {
          title: "Evidence-Backed Exceptions",
          description:
            "Every flagged exception carries its own Evidence → Explanation → Investigate drawer, ranked by severity and impact.",
        },
        {
          title: "Grounded Finance Copilot",
          description:
            "Natural-language finance Q&A that returns a confidence level and an explicit insufficient-evidence flag — instead of guessing when it doesn't know.",
        },
        {
          title: "Generated Management Reports",
          description:
            "A monthly report combining the deterministic engine's output with AI commentary, structured and ready for a CFO to review.",
        },
      ],
      aiApproach: {
        heading: "Grounded generation, enforced in code.",
        body: [
          "The AI layer only ever receives a closed fact pack — a JSON object of numbers the deterministic engine already computed and validated — and is explicitly instructed never to invent, estimate or alter a figure.",
          "The Copilot goes further than typical grounded Q&A: every answer returns a confidence level and an insufficient-evidence flag alongside the answer itself, surfaced directly in the UI instead of buried in prose.",
          "Both AI routes run as server-side handlers, so the API key never reaches the browser bundle — without one configured, the panels show a clear message instead of failing silently.",
        ],
      },
      evidenceModel: {
        heading: "Every flagged exception carries its own evidence trail.",
        intro: "Each item in the exception queue follows the same chain:",
        steps: ["What changed?", "Evidence", "Explanation", "Investigate"],
        note: "This mirrors the platform's actual Evidence → Explanation → Investigate drawer on the real Exceptions page — not a simplified stand-in for the pitch.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How data becomes a decision.",
          intro:
            "The conceptual pipeline the platform is architected around, from raw financial inputs to the pages a CFO actually uses. The current build runs this pipeline against a swappable reference dataset — see “Current build vs. architecture designed for extension” below for what's live today versus what's designed to connect.",
          sources: ["QuickBooks", "SAP", "NetSuite", "Xero", "Tally", "Sage", "CSV / Excel"],
          sourcesLabel: "Data sources / integration options",
          stages: [
            {
              label: "Ingestion",
              tone: "deterministic",
              items: ["Source adapters", "Import / API boundary", "Schema normalization"],
            },
            {
              label: "Data Quality",
              tone: "deterministic",
              items: ["Validation", "Type enforcement", "Duplicate detection", "Reconciliation", "Missing-value checks"],
            },
            {
              label: "Financial Data Model",
              tone: "deterministic",
              items: [
                "Revenue",
                "Costs",
                "Accounts receivable",
                "Accounts payable",
                "Cash & working capital",
                "Budget",
                "Business unit dimension",
                "Reporting periods",
              ],
            },
            {
              label: "Financial Intelligence",
              tone: "deterministic",
              items: ["KPI Engine", "Variance Engine", "Exception Detection", "Driver Analysis"],
            },
            {
              label: "Validated Financial Fact Pack",
              tone: "deterministic",
              items: ["KPIs", "Variances", "Drivers", "Exceptions", "Evidence"],
            },
            {
              label: "AI Interpretation",
              tone: "ai",
              items: ["CFO Commentary", "Finance Q&A / Copilot", "Management Report Generation"],
            },
          ],
          boundaryLabel: "Deterministic / validated layer → AI interpretation layer",
          businessApplication: ["Monitor", "Working Capital", "Profitability", "Exceptions", "Copilot", "Reports"],
          boundaryNote:
            "Financial calculations are deterministic. Only validated financial facts — KPIs, variances, drivers, exceptions and supporting evidence — cross into the AI interpretation layer.",
        },
        backend: {
          heading: "Backend & Intelligence Architecture",
          intro: "A layered view of how the platform is structured today, and where it's designed to extend for a real client deployment.",
          layers: [
            {
              name: "Presentation",
              current: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS v4", "shadcn/ui + Base UI primitives", "Recharts"],
            },
            {
              name: "Application / API",
              current: ["Server-side route handlers only", "GET /api/commentary — CFO commentary", "POST /api/ask-finance — grounded Finance Q&A"],
              note: "The only two AI-facing endpoints in the current build. Both call the Anthropic API directly from the server; the API key never reaches the browser bundle.",
            },
            {
              name: "Financial Intelligence Core",
              current: [
                "Deterministic enrichment engine (TypeScript)",
                "KPI, variance, exception and driver calculations",
                "Deterministic “What Changed?” narrative generation",
                "Fact-pack assembly",
              ],
              note: "Zero LLM involvement — every figure, and even the investigation-question templates shown per exception type, are fixed deterministic logic.",
            },
            {
              name: "AI Interpretation",
              current: [
                "CFO commentary drafting",
                "Finance Q&A / Copilot",
                "Structured JSON output contracts (answer, confidence, insufficient_evidence)",
              ],
              note: "Scoped to interpret the fact pack the Intelligence Core already produced — never given write access to it.",
            },
            {
              name: "Data / Source Boundary",
              current: ["Typed reference dataset (lib/data.ts) — synthetic FY2025-26 data"],
              extensible: ["Live connectors: QuickBooks, SAP, NetSuite, Xero, Tally, Sage", "CSV / Excel historical import", "Client-specific source mappings"],
              note: "The product already has a Connect page naming these six systems — each explicitly labeled “Coming soon.” Wiring a live feed is scoped per client engagement, not presented as working today.",
            },
          ],
        },
        dataModel: {
          heading: "Financial Data Model",
          note: "A conceptual model of how the platform reasons about financial data — not a claim about a production database schema. Today this shape lives as typed TypeScript collections (monthlyKpis, rawExceptions, drivers, revenueByBu, businessUnits, workingCapital, opexByCategory) rather than physical tables.",
          chain: [
            "Company",
            "BusinessUnit",
            "FinancialFact",
            "FinancialMetric",
            "Variance / Exception",
            "Driver",
            "FactPack",
            "AIInteraction / Report",
          ],
          dimensions: ["Account", "Period"],
          entities: [
            "Company",
            "BusinessUnit",
            "Account",
            "Period",
            "FinancialFact",
            "RevenueFact",
            "CostFact",
            "CashFlowFact",
            "BudgetFact",
            "FinancialMetric",
            "Variance",
            "Exception",
            "Driver",
            "FactPack",
            "AIInteraction",
            "Report",
          ],
        },
        dataToAi: {
          heading: "From Financial Data to AI Insight",
          steps: [
            "Raw Financial Data",
            "Normalize",
            "Validate",
            "Reconcile",
            "Financial Facts",
            "Deterministic Calculations",
            "KPI / Variance / Exception / Driver Engine",
            "Validated Fact Pack",
            "AI Interpretation",
            "Commentary / Q&A / Report",
          ],
          highlightRange: [8, 9],
          statement:
            "Deterministic financial logic is the source of numerical truth. AI operates as an interpretation layer over validated financial facts.",
        },
        trustBoundary: {
          heading: "AI Trust Boundary",
          flow: ["Validated Financial Facts", "Structured Fact Pack", "LLM", "Narrative / Explanation"],
          canDo: [
            "Explain trends",
            "Summarize validated metrics",
            "Identify relevant facts",
            "Answer questions using supplied facts, with a self-reported confidence level",
            "Generate CFO-facing commentary and management reports",
          ],
          cannotDo: [
            "Invent financial values",
            "Overwrite calculated KPIs",
            "Become the source of truth",
            "Bypass deterministic validation",
            "Reach the underlying dataset directly — only the assembled fact pack it's given",
          ],
        },
      },
      reusability: {
        heading: "Designed for Reuse",
        intro: "The architecture is intended to be reusable across clients, not rebuilt per engagement.",
        flow: ["Reusable Intelligence Core", "Client Configuration", "Client Data Sources", "Client Financial Model", "Client Dashboard / Reporting"],
        configurableAreas: [
          "Source schemas",
          "Financial dimensions",
          "KPI definitions",
          "Reporting periods",
          "Business units",
          "Currency",
          "Thresholds",
          "Branding",
          "AI instructions",
          "Reporting requirements",
        ],
        note: "Today, that reuse mechanism is deliberately simple: client identity and currency formatting live in one file, the entire dataset in another — the same two-file mechanism described in the Solution section above. The architecture is designed so client-specific data sources, mappings and business rules can be introduced without redesigning the core intelligence layer.",
      },
      architectureStatus: {
        heading: "Current build vs. architecture designed for extension",
        current: [
          "A real Next.js App Router application with 6 working pages: Monitor, Working Capital, Profitability, Exceptions, Copilot, Reports",
          "A deterministic enrichment engine computing every KPI, exception, driver and “What Changed?” narrative — zero LLM involvement",
          "A typed reference dataset (lib/data.ts) — synthetic FY2025-26 data, generated by an offline Python data pipeline",
          "Two server-side AI routes (commentary, ask-finance) calling the Anthropic API directly, scoped to a closed fact pack",
          "Structured Copilot output — answer, confidence, insufficient-evidence flag — enforced by parsing the model's JSON response",
          "A client re-skin mechanism: two files (client config, dataset) retarget the whole platform",
          "A Connect page naming six real accounting/ERP systems as intended integrations",
        ],
        extensible: [
          "Live connectors for QuickBooks, SAP, NetSuite, Xero, Tally and Sage — currently placeholders on the Connect page",
          "CSV / Excel historical import",
          "A production database (the current dataset is a static TypeScript export, not a live data store)",
          "Authentication / role-based access control",
          "Scheduled data-refresh pipelines",
          "Additional client-specific financial KPIs and thresholds",
        ],
      },
      technologies: [
        {
          category: "Frontend",
          items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS v4", "shadcn/ui + Base UI", "Recharts", "lucide-react"],
        },
        {
          category: "Data / Intelligence",
          items: [
            "Deterministic enrichment engine (TypeScript)",
            "Typed reference dataset",
            "Python / FastAPI (offline dataset-generation pipeline)",
          ],
        },
        {
          category: "AI",
          items: [
            "Anthropic Claude API (direct server-side calls, no SDK)",
            "Structured JSON output contracts",
            "Grounded fact-pack pattern",
          ],
        },
      ],
      outcome: {
        heading: "A capability demonstration, built to be forked per engagement.",
        body: [
          "Finance Operations Intelligence runs on a synthetic FY2025-26 reference dataset (“Apex Industrial Components”) built to exercise every KPI, exception type and AI pathway in the platform — it's presented as a capability demonstration, never as a real client result.",
          "It's deliberately built as a template: retargeting it for a new engagement means editing two files — client identity and currency formatting in one, the dataset itself in the other — and every page, chart and AI fact pack picks up the change automatically. A new engagement doesn't start from a blank canvas; it starts from a platform that already knows how to compute EBITDA, working capital and exception detection.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "Most “AI for finance” demos let a model touch the numbers directly, which makes the output fast but unreliable. This platform enforces the opposite discipline in the code itself: deterministic arithmetic computes every figure, the AI is contractually restricted to a closed fact pack, and even the Copilot has to say when it doesn't know.",
          "That discipline — compute, validate, then interpret, with the boundary enforced rather than just described — is the part of this build worth defending in front of a CFO, and the part that makes it safe to point at a new client's real numbers.",
        ],
      },
    },
    order: 1,
  },
  {
    slug: "intelligent-business-workflow-automation",
    title: "Intelligent Business Workflow Automation",
    category: "AI Workflow Automation",
    tagline: "AI + Document Intelligence + Controlled Automation",
    shortDescription:
      "A production-oriented AI workflow engine that reads business documents, resolves them against real business records, validates them deterministically, and either routes them automatically or escalates to a human — reference-implemented as autonomous invoice, quotation and vendor-onboarding intake.",
    longDescription:
      "Intelligent Business Workflow Automation transforms unstructured business documents into validated decisions and controlled actions. A vision-capable AI model classifies and extracts each document; everything after that — matching it to the right purchase order or vendor record, verifying it, deciding whether it's safe to process automatically — is deterministic code with no model in the loop. Ambiguous cases are never guessed at; they're escalated to a human with full evidence attached.",
    tags: ["AI Automation", "Document Intelligence", "Workflow Engine", "Procurement"],
    featured: false,
    status: "in-progress",
    statusLabel: "Portfolio project — real backend, actively developed",
    capabilities: [
      {
        title: "Document Intelligence",
        description:
          "A vision-capable AI model classifies and extracts structured fields from real invoices, quotations and vendor applications.",
      },
      {
        title: "Business Context Resolution",
        description:
          "Weighted, deterministic matching against open purchase requests, RFQs and vendor records — never a bare guess.",
      },
      {
        title: "Deterministic Verification",
        description:
          "Re-confirms the matched record, checks amount tolerance and vendor status before anything is allowed to proceed.",
      },
      {
        title: "Human-in-the-Loop Review",
        description:
          "Low-confidence classifications, weak matches and policy exceptions are escalated with full evidence, never forced through.",
      },
    ],
    technologies: [
      "FastAPI + PostgreSQL",
      "Anthropic Claude (vision classification & extraction)",
      "React + TypeScript",
      "Deterministic matching & verification engine",
    ],
    caseStudy: {
      heroSubtitle: "Understanding a document is easy. Deciding what happens next, safely, is the real problem.",
      problem: {
        heading: "Reading the document isn't the hard part. Deciding what should happen next is.",
        body: [
          "Finance and procurement teams receive invoices, quotations and vendor applications through document-heavy channels. Each one has to be interpreted, matched to the right purchase order, RFQ or vendor record, checked for risk and duplication, and routed to the right next step — before any of the actual finance or procurement work can start.",
          "The hard part was never reading the document. It's deciding, safely, what should happen next — and knowing when that decision shouldn't be made automatically at all.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Every document sitting in an inbox waiting to be triaged is a delay before the real work — paying a vendor, awarding a quote, onboarding a supplier — can even begin. And every document rushed through without proper matching or verification is a risk the business is carrying without knowing it.",
          "Intelligent Business Workflow Automation is built to close that gap without removing the safety checks a manual process would apply — automating the confident cases and escalating the rest, rather than forcing every document through the same shortcut.",
        ],
      },
      solution: {
        heading: "A ten-stage pipeline: understand, resolve, validate, decide, act or escalate.",
        intro:
          "The reference implementation is Autonomous Invoice Operations — the same pipeline also handles quotations and vendor applications end to end. Every stage below is a real, working function, not a mockup:",
        items: [
          "Ingest — a document arrives through the REST API or the public upload portal and is normalized into one intake record, hashed for duplicate detection",
          "Understand — a vision-capable AI model classifies the document (invoice / quotation / vendor application / contract) and extracts its structured fields, with a self-reported confidence level",
          "Resolve — deterministic, weighted matching finds the purchase request, RFQ or vendor record the document actually belongs to, with the full per-signal score breakdown always retained",
          "Validate — the matched record is re-confirmed as still open, the vendor's approval status is checked, and the amount is checked against a tolerance — never trusting the match blindly",
          "Decide — verified documents route into real, unmodified business functions: submitting an invoice for payment, recording a quote, or starting vendor onboarding checks",
          "Escalate — anything low-confidence, unmatched, out of tolerance or duplicate is held for human review with full evidence attached, never guessed through",
          "Resume & audit — a human resolution routes the same way a verified document would, and every stage transition is persisted as a queryable event, from intake to final routing",
        ],
      },
      architecture: {
        heading: "AI understands the document. Deterministic code decides what happens next.",
        intro:
          "The AI layer is confined to the front of the pipeline — reading and classifying the document. Matching, verification and routing are deterministic Python functions with no model in the loop, calling the same domain functions a staff member would call by hand.",
        flow: [
          "Document Received",
          "Classification (AI)",
          "Extraction (AI)",
          "Duplicate Check",
          "Business Context Matching",
          "Verification",
          "Decision & Routing",
        ],
        highlightRange: [1, 2],
        note: "Only the first two stages ever call a language model. Everything from duplicate detection onward is deterministic — the same code path whether the document arrived a minute ago or a year ago.",
      },
      capabilities: [
        {
          title: "Document Intelligence",
          description:
            "A vision-capable model reads real PDFs and images, classifying document type and extracting structured fields with a self-reported confidence level — not a calibrated statistical score, and explicitly labeled as such.",
        },
        {
          title: "Weighted Business Context Matching",
          description:
            "Invoices match against open purchase requests on PO number, vendor name, amount and date; quotations match against open RFQs and invited vendors — every match keeps its full per-signal score breakdown, never a bare guess.",
        },
        {
          title: "Deterministic Verification",
          description:
            "Re-confirms the matched record is still open, checks the vendor's approval status, and checks amount variance against a 2% tolerance before anything is allowed to proceed.",
        },
        {
          title: "Duplicate Detection",
          description: "Every submission is hashed; an exact duplicate is held for review rather than silently reprocessed.",
        },
        {
          title: "Bounded-Autonomy Decision",
          description:
            "A deterministic, fail-closed gate — not an LLM judgment call — decides whether a vendor application is safe to auto-approve, based on independently verifiable signals.",
        },
        {
          title: "Human-in-the-Loop Review",
          description:
            "Low confidence, an unmatched document, a policy exception or a duplicate all route to a human with full evidence — confirm-and-route or reject, never forced through.",
        },
        {
          title: "Continuous Processing & Audit",
          description:
            "A background loop claims and processes the queue on its own; failures retry up to 5 times before landing in a real, queryable failed state, and every stage transition is persisted as an event.",
        },
      ],
      aiApproach: {
        heading: "AI reads the document. It doesn't decide what happens to it.",
        body: [
          "The classifier and extractor are the only two places in the pipeline that call a language model, and both are deliberately narrow: identify what kind of document this is, and pull out its fields. Confidence is the model's own self-assessment, explicitly prompted for — not a calibrated statistical probability — and low confidence or an unrecognized document type always routes to a human rather than guessing.",
          "There's no bounding-box or source-page localization in this build — that needs a dedicated document-AI vendor like AWS Textract or Google Document AI, a deliberate future decision rather than something faked here.",
          "Everything downstream — matching, verification, deciding whether a vendor can be auto-approved — is deterministic code with no model in the loop.",
        ],
      },
      evidenceModel: {
        heading: "Every intake request carries its own event trail.",
        intro: "From the moment a document is received, each stage is persisted as an event:",
        steps: ["Received", "Classified", "Extracted", "Matched", "Verified", "Routed"],
        note: "A failure at any stage requeues the whole item — up to 5 retries — before it lands in a real, queryable 'failed' state, not a silent drop. A human resolution (confirm-and-route or reject) is recorded the same way.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How a document becomes a routed decision.",
          intro:
            "The conceptual pipeline behind the reference implementation — Autonomous Invoice Operations. Quotations and vendor applications run the identical pipeline; only the matching, verification and routing logic differ per document type.",
          sources: ["REST API", "Public Upload Portal"],
          stages: [
            {
              label: "Classification",
              tone: "ai",
              items: ["Document type classification", "Invoice / quotation / vendor application / contract / unknown"],
            },
            {
              label: "Extraction",
              tone: "ai",
              items: ["Structured fields", "Extraction confidence", "Source evidence"],
            },
            {
              label: "Duplicate Detection",
              tone: "deterministic",
              items: ["SHA-256 checksum against prior submissions"],
            },
            {
              label: "Business Context Resolution",
              tone: "deterministic",
              items: ["Vendor / PO / Record Matching", "Weighted matching", "Confidence floor: 60 / 100"],
            },
            {
              label: "Verification",
              tone: "deterministic",
              items: ["Record status", "Vendor status", "Amount tolerance", "Policy conditions"],
            },
            {
              label: "Decision & Routing",
              tone: "deterministic",
              items: ["Auto-process", "Human review", "Reject"],
              secondaryItems: ["submit_invoice", "record_update", "run_onboarding_checks"],
            },
          ],
          boundaryLabel: "AI / probabilistic layer → deterministic business control",
          businessApplication: ["Accounts Payable", "Sourcing", "Vendor Onboarding", "Human Review Queue"],
          boundaryNote:
            "AI interprets unstructured documents. Deterministic services control matching, validation, policy and business state.",
        },
        backend: {
          heading: "Backend Architecture",
          intro:
            "A layered view of the real, deployed service — separate repo, separate database and separate frontend from the rest of the platform.",
          layers: [
            {
              name: "Presentation",
              current: ["React", "TypeScript", "Vite"],
            },
            {
              name: "Application / API",
              current: ["FastAPI", "JWT auth (PyJWT + bcrypt)", "Rate limiting (slowapi)"],
              note: "REST endpoints for upload, status, and human resolution (confirm-and-route / reject).",
            },
            {
              name: "Workflow Orchestrator",
              current: [
                "Autonomous polling loop (asyncio)",
                "Retry with dead-letter state (max 5 attempts)",
                "Full pipeline re-run on retry, not partial resume",
              ],
              note: "One of five continuous background loops in the service; claims and processes queued intake requests on its own.",
            },
            {
              name: "Document Intelligence",
              current: ["Classification (Anthropic Claude, vision)", "Extraction (Anthropic Claude, vision)"],
            },
            {
              name: "Matching, Verification & Decision",
              current: ["Weighted deterministic matching engine", "Verification & tolerance checks", "Bounded-autonomy approval gate"],
              note: "Zero LLM involvement — fail-closed, deterministic logic throughout.",
            },
            {
              name: "Persistence & Audit",
              current: ["PostgreSQL", "Per-stage event log (received → classified → extracted → matched → verified → routed)"],
              extensible: ["Object storage for source documents (S3 client is wired, not yet the default)"],
            },
          ],
        },
        dataModel: {
          heading: "Document & Workflow Data Model",
          note: "A conceptual model of how the platform reasons about documents and workflow state — not a claim that every entity below is a separate physical table today. IntakeRequest, PurchaseOrder, RFQ, Vendor and Invoice are real tables; WorkflowEvent, ReviewCase and ActionExecution are expressed as status fields and an event log on IntakeRequest rather than fully separate entities yet.",
          chain: [
            "Organization",
            "Vendor / PurchaseOrder",
            "Document",
            "DocumentExtraction",
            "MatchCandidate",
            "ValidationResult",
            "WorkflowInstance",
            "AuditEvent",
          ],
          dimensions: ["DocumentType", "Organization"],
          entities: [
            "Organization",
            "Vendor",
            "PurchaseOrder",
            "PurchaseOrderLine",
            "Invoice",
            "InvoiceLine",
            "Document",
            "DocumentExtraction",
            "MatchCandidate",
            "ValidationResult",
            "PolicyEvaluation",
            "WorkflowInstance",
            "WorkflowEvent",
            "ReviewCase",
            "ActionExecution",
            "AuditEvent",
          ],
        },
        dataToAi: {
          heading: "AI / Intelligence Architecture",
          steps: [
            "Document",
            "AI: Classification + Extraction",
            "Structured Proposal + Evidence",
            "Deterministic Matching",
            "Verification & Policy",
            "Decision",
          ],
          highlightRange: [1, 1],
          statement: "AI is one part of the workflow. AI does not control the workflow.",
        },
        trustBoundary: {
          heading: "Controlled AI, Not Unrestricted Autonomy",
          flow: ["Document", "AI Classification & Extraction", "Structured Proposal", "Deterministic Validation & Decision"],
          canDo: [
            "Classify the document type, with a self-reported confidence level",
            "Extract structured fields from the document",
            "Propose — never confirm — a business record match",
            "Explain what it read and why it classified a document a certain way",
          ],
          cannotDo: [
            "Approve payments or vendors",
            "Bypass policy or the matching confidence floor",
            "Modify financial or vendor records without going through verification",
            "Directly execute a business action",
            "Override a deterministic validation or verification failure",
            "Change workflow state on its own",
          ],
        },
      },
      reusability: {
        heading: "Designed for Reuse",
        intro:
          "The reference implementation demonstrates one workflow — Autonomous Invoice Operations — but the underlying components are structured to be reusable across other document-heavy business processes, not rebuilt per workflow.",
        flow: ["Reusable Intake Components", "Client Policies", "Client Data", "Client Integrations", "Client Workflow"],
        configurableAreas: [
          "Document types",
          "Matching signals & weights",
          "Verification tolerances",
          "Approval gate conditions",
          "Routing destinations",
          "Review queue rules",
        ],
        note: "The same classification → extraction → matching → verification → routing shape already handles three different document types (invoice, quotation, vendor application) through type-specific logic at each stage — not three separate pipelines. Extending it to a new document-heavy workflow means adding that type's matching, verification and routing logic, not rebuilding the pipeline.",
      },
      architectureStatus: {
        heading: "Current build vs. architecture designed for extension",
        current: [
          "A real FastAPI + PostgreSQL backend running as its own isolated service — separate repo, database and frontend",
          "A vision-capable AI classifier and extractor (Anthropic Claude) covering invoice, quotation, vendor application and contract document types",
          "A deterministic, weighted matching engine for invoices (PO number, vendor, amount, date) and quotations (RFQ reference, invited vendor)",
          "Deterministic verification: record status re-confirmation, vendor approval check, 2% amount-tolerance check",
          "Routing into real, unmodified domain functions — invoice submission, quote recording, vendor onboarding checks",
          "A bounded-autonomy, fail-closed approval gate for vendor onboarding, based only on independently verifiable signals",
          "A continuous autonomous processing loop with retry (max 5) and a real dead-letter 'failed' state",
          "A human review/override endpoint (confirm-and-route or reject) that resumes the same routing path",
          "A persisted, queryable event log per intake request (received → classified → extracted → matched → verified → routed)",
        ],
        extensible: [
          "Contract intake — currently an honest, documented no-op (no receiving endpoint in the legal product yet)",
          "Bounding-box / source-page evidence localization (would require a document-AI vendor such as AWS Textract or Google Document AI)",
          "Live push/streaming of processing events to the UI (today: a persisted event log, polled — not a live event stream)",
          "Additional document types and matching strategies beyond invoice / quotation / vendor application",
          "Multi-tenant authentication and role-based access control",
          "Production object storage for source documents",
        ],
      },
      technologies: [
        {
          category: "Backend",
          items: ["FastAPI", "PostgreSQL", "Pydantic", "JWT auth (PyJWT + bcrypt)", "Rate limiting (slowapi)"],
        },
        {
          category: "AI",
          items: ["Anthropic Claude (vision classification & extraction)", "Structured JSON schema outputs"],
        },
        {
          category: "Frontend",
          items: ["React", "TypeScript", "Vite"],
        },
      ],
      outcome: {
        heading: "A real backend service, evaluated on categories, not invented numbers.",
        body: [
          "Intelligent Business Workflow Automation runs as its own deployed service with a real database, a real autonomous processing loop, and a real human review path — it's presented as a working reference implementation of one workflow (Autonomous Invoice Operations), not a finished product covering every document-heavy business process.",
          "No production deployment, live customer usage, or measured cost/time savings are claimed here. What can be said honestly: manual document triage is replaced with deterministic, evidence-backed matching and verification; ambiguous cases are consistently escalated rather than guessed through; and every decision — automatic or human — is captured in an auditable event trail.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "It would have been faster to let the AI model read the invoice and decide whether to pay it. That's also the version that would eventually approve the wrong vendor, or double-pay an invoice, with no way to know why until it already happened.",
          "This build takes the slower path on purpose: AI stays confined to reading and classifying; matching, verification and the approval gate are deterministic and fail closed; and anything the system isn't confident about goes to a human with the evidence already assembled. That's the part of this build worth defending — not that it automates the most, but that it knows exactly when not to.",
        ],
      },
    },
    order: 2,
  },
  {
    slug: "agentic-contract-lifecycle-management",
    title: "CounselOS AI",
    category: "Legal Tech / Agentic AI",
    tagline: "Intelligent Contract Lifecycle Management",
    shortDescription:
      "A multi-tenant, multi-agent contract lifecycle platform — thirteen specialized agents analyze contracts against your organization's playbook and precedent, generate grounded redlines, and take bounded autonomous action, with every consequential decision gated by human approval.",
    longDescription:
      "CounselOS AI coordinates a pipeline of specialized agents — triage, contract analysis, compliance, legal research, drafting, cross-document conflict detection and negotiation analysis — orchestrated by a Lead Counsel Orchestrator. Every suggestion is grounded in an organization-specific playbook and the organization's own negotiated precedent, questions are answered and cited through retrieval-augmented search, and nothing becomes contractual position without an explicit human decision.",
    tags: ["Legal Tech", "Agentic AI", "RAG", "Compliance"],
    featured: false,
    status: "in-progress",
    statusLabel: "Portfolio project — real backend, actively developed",
    capabilities: [
      {
        title: "Multi-Agent Contract Review",
        description: "A coordinated pipeline of specialized agents, orchestrated by a Lead Counsel Orchestrator — not a single generic prompt.",
      },
      {
        title: "Playbook Engine",
        description: "Organization-specific clause rules, resolved by contract type and jurisdiction through a precedence engine.",
      },
      {
        title: "AI Redlining",
        description: "Suggested clause replacements grounded in playbook rules and the organization's own negotiated precedent.",
      },
      {
        title: "Two-Stage Human Approval",
        description: "Every redline requires an explicit human decision; high-risk contracts require a second, different approving-counsel sign-off.",
      },
    ],
    technologies: [
      "FastAPI + PostgreSQL",
      "Groq (multi-agent LLM inference)",
      "React + TypeScript (Vite)",
      "Semantic search + RAG",
    ],
    caseStudy: {
      heroSubtitle:
        "Multi-agent legal AI that analyzes contracts, grounds decisions in your organization's playbook and precedent, and keeps consequential decisions under human control.",
      problem: {
        heading: "Contract review isn't a documents problem. It's a distributed-knowledge problem.",
        body: [
          "Legal teams repeat the same work on every contract: reviewing clauses, checking compliance, comparing against playbook standards, redlining, reviewing negotiation rounds, searching precedent, explaining risk to stakeholders, and monitoring the portfolio for what's expiring or falling out of policy.",
          "The deeper problem isn't the volume of documents — it's that organizational legal knowledge is scattered across contracts, playbooks, past negotiations, review decisions and regulatory requirements, with no single place that connects them.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Every contract reviewed from scratch, with no memory of how similar clauses were negotiated before, is time legal doesn't get back — and every playbook update that doesn't reach contracts already in flight is a compliance gap nobody notices until it's a problem.",
          "CounselOS AI turns contract review from a one-time document analysis task into a continuously improving contract intelligence workflow — one where the organization's own playbook and negotiation history actively ground every new review.",
        ],
      },
      solution: {
        heading: "A ten-stage lifecycle: analyze, ground, draft, approve, act, learn.",
        intro: "Every contract runs through the same coordinated pipeline — a real, working system, not a single prompt:",
        items: [
          "Intake — a contract enters the platform and establishes organization and matter context",
          "Triage — a fast first pass identifies contract language, jurisdiction and contract type",
          "Multi-agent analysis — specialized agents review commercial risk, compliance exposure and applicable precedent in parallel",
          "Playbook evaluation — clauses are checked against organization-specific, contract-type- and jurisdiction-aware playbook rules",
          "Redlining — suggested clause replacements are drafted, grounded in playbook rules and the organization's own negotiated precedent",
          "Human approval — every suggested redline requires an explicit approve / edit / reject decision; high-risk contracts require a second, different approving-counsel sign-off",
          "Negotiation — new contract versions are diffed against the prior round, with counterparty changes analyzed automatically",
          "Finalization & e-signature — approved contracts move to signature via OpenSign / Leegality",
          "Bounded automation — only reversible, low-risk or explicitly pre-approved actions happen without a human in the moment",
          "Portfolio intelligence & monitoring — the repository is continuously watched for expirations, playbook drift and regulatory change",
        ],
      },
      architecture: {
        heading: "Agents analyze and draft. The playbook governs. Humans decide.",
        intro:
          "Specialized agents produce analysis, risk findings and suggested redlines — grounded in the organization's own playbook and negotiated precedent. None of that becomes the organization's contractual position without an explicit human decision; deterministic code governs what's acceptable and what gets finalized.",
        flow: [
          "Contract Intake",
          "Multi-Agent Analysis",
          "Risk & Redline Generation",
          "Human Approval Gate",
          "Finalization",
          "Controlled Action",
        ],
        highlightRange: [1, 2],
        note: "The Drafting Agent's redlines and the Compliance Auditor's flags are both suggestions until a human approves, edits or rejects them — never an automatic change to contractual position.",
      },
      capabilities: [
        {
          title: "Multi-Agent Contract Review",
          description:
            "Triage, Contract Analyst, Compliance Auditor and Legal Researcher agents analyze a contract in a coordinated pipeline, orchestrated by a Lead Counsel Orchestrator.",
        },
        {
          title: "Playbook Engine",
          description:
            "Clause-type rules can vary by contract type and jurisdiction; a precedence engine resolves which single rule variant governs — 45+ contract-type and jurisdiction-specific rules across 6 contract types.",
        },
        {
          title: "AI Redlining",
          description:
            "Suggested clause replacements are grounded in playbook rules and the organization's own negotiated precedent, never invented from general legal knowledge alone.",
        },
        {
          title: "Negotiation Intelligence",
          description: "A Negotiation Analyst agent diffs each new contract version against the prior round and flags what the counterparty actually changed.",
        },
        {
          title: "Contract Repository RAG",
          description:
            "Ask Your Contracts answers natural-language questions from retrieved contract excerpts only, with source citations — and says so explicitly when the repository doesn't support an answer.",
        },
        {
          title: "Human Approval Gate",
          description:
            "No AI-suggested redline becomes contractual position without an explicit approve / edit / reject decision; high-risk contracts require a second, different approving-counsel sign-off.",
        },
        {
          title: "Bounded-Autonomy Negotiation Acceptance",
          description:
            "When a counterparty's redline already matches the organization's own pre-approved fallback language within tolerance, it's accepted automatically — everything else still goes to a human.",
        },
        {
          title: "Regulatory Change Watcher",
          description:
            "Weekly checks whether the specific statutes behind jurisdiction-specific playbook rules may have changed, flagging the rule as possibly stale for legal review — never rewriting it.",
        },
      ],
      aiApproach: {
        heading: "Retrieval is separated from generation — and nothing consequential is fully autonomous.",
        body: [
          "The Contract Q&A agent behind Ask Your Contracts is instructed to answer only from retrieved contract excerpts — the same matter-level-restricted semantic search used everywhere else in the repository — and to say so explicitly when the excerpts don't support an answer, rather than filling the gap from general legal knowledge.",
          "The same discipline governs every other agent: the Drafting Agent's redlines and the Compliance Auditor's findings are suggestions grounded in the playbook and precedent, not decisions. Every one of the four autonomous features — e-signature reminders, playbook re-audits, bounded negotiation acceptance, and the portfolio risk report — is scoped to actions that are either fully reversible or bounded by policy a human already pre-approved. Nowhere does the system autonomously send a redline to a counterparty, autonomously reject a clause, or autonomously rewrite a playbook rule.",
        ],
      },
      evidenceModel: {
        heading: "Every important decision leaves a trace.",
        intro: "From AI analysis to final contractual state, the chain is:",
        steps: ["AI Analysis", "Rule Used", "Redline", "Human Decision", "Final State"],
        note: "A SOC 2-style audit trail records every redline decision — not a certification claim, a logging discipline. Closed-loop learning logs every human decision against the exact playbook rule variant it came from, surfaced as an edit-rate insight for legal to review — never as an automatic rewrite of the playbook.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "Multi-Agent Contract Analysis Architecture",
          intro:
            "The coordinated pipeline behind every contract review — thirteen specialized agents, orchestrated by a Lead Counsel Orchestrator, grounded throughout by the organization's own playbook and precedent.",
          sources: ["Direct Upload", "Counterparty Negotiation Portal"],
          stages: [
            {
              label: "Triage",
              tone: "ai",
              items: ["Contract language", "Jurisdiction", "Contract type — fast first pass"],
            },
            {
              label: "Multi-Agent Analysis",
              tone: "ai",
              items: ["Contract Analyst", "Compliance Auditor", "Legal Researcher"],
            },
            {
              label: "Playbook Rule Resolution",
              tone: "deterministic",
              items: ["Contract-type + jurisdiction precedence engine", "45+ rules across 6 contract types"],
            },
            {
              label: "Drafting & Redlining",
              tone: "ai",
              items: ["Grounded in playbook rules", "Grounded in negotiated precedent"],
            },
            {
              label: "Negotiation Analysis",
              tone: "ai",
              items: ["Version diffing", "Cross-document conflict checks"],
            },
            {
              label: "Human Approval Gate",
              tone: "deterministic",
              items: ["Approve / edit / reject per clause", "Second sign-off above risk threshold"],
            },
            {
              label: "Finalization & Action",
              tone: "deterministic",
              items: ["E-signature", "Bounded autonomous actions", "Audit log"],
            },
          ],
          boundaryLabel: "AI analysis & drafting ↔ deterministic governance & action",
          businessApplication: ["Contract Repository", "Portfolio Dashboard", "Negotiation Portal", "Audit Trail"],
          boundaryNote:
            "Agents analyze and draft, grounded in the playbook and precedent. The playbook governs what's acceptable. Humans decide what becomes contractual position.",
        },
        backend: {
          heading: "Backend & Multi-Agent Architecture",
          intro: "A layered view of the real, deployed platform.",
          layers: [
            {
              name: "Presentation",
              current: ["React", "TypeScript", "Vite", "TanStack Query"],
            },
            {
              name: "Application / API",
              current: ["FastAPI", "JWT auth (PyJWT + bcrypt)", "MFA (pyotp)", "SSO / SAML (Authlib)", "Rate limiting (slowapi)"],
            },
            {
              name: "Orchestration",
              current: ["Lead Counsel Orchestrator", "13 specialized agents", "Two-stage human approval gate"],
              note: "The orchestrator assigns work to specialists and compiles the final executive briefing — agents don't call each other directly.",
            },
            {
              name: "Playbook & Compliance",
              current: ["Clause-type rule engine (contract-type + jurisdiction scoped)", "Precedence resolution engine"],
              note: "Deterministic — resolves exactly one rule variant per clause, per contract.",
            },
            {
              name: "Retrieval & Document Intelligence",
              current: ["Semantic + exact contract search", "OCR fallback for scanned contracts (pytesseract)", "PII scrubbing (Presidio + spaCy)"],
            },
            {
              name: "Persistence & Audit",
              current: ["PostgreSQL", "SOC 2-style audit trail per redline decision", "Org-scoped multi-tenant isolation"],
              extensible: ["Additional enterprise integrations", "Additional external AI model providers"],
            },
          ],
        },
        dataModel: {
          heading: "Contract Intelligence Data Model",
          note: "A conceptual model of how the platform reasons about contracts and workflow state — not a claim about the exact production schema.",
          chain: ["Organization", "Contract", "ContractClause", "Analysis", "RiskFinding / Redline", "ReviewDecision", "Approval", "AuditEvent"],
          dimensions: ["ContractType", "Jurisdiction"],
          entities: [
            "Organization",
            "User",
            "Role",
            "Contract",
            "ContractClause",
            "PlaybookRule",
            "Analysis",
            "RiskFinding",
            "Redline",
            "NegotiationThread",
            "NegotiationVersion",
            "PrecedentClause",
            "ReviewDecision",
            "Approval",
            "EsignRequest",
            "Alert",
            "PortfolioReport",
            "RegulatoryChangeFlag",
            "AuditEvent",
          ],
        },
        dataToAi: {
          heading: "Contract Intelligence with Grounded RAG",
          steps: ["User Question", "Access Control", "Semantic Retrieval", "Retrieved Clause Text", "Contract Q&A Agent", "Source-Cited Answer"],
          highlightRange: [4, 4],
          statement: "AI analyzes. The playbook governs. Humans decide. Agents act only within defined boundaries.",
        },
        trustBoundary: {
          heading: "Bounded Autonomy",
          flow: ["AI Analysis", "AI Suggestion", "Policy / Risk Check", "Human Decision", "Contractual State"],
          canDo: [
            "Analyze contract language and flag risk, grounded in the playbook and precedent",
            "Draft suggested redlines grounded in playbook rules and negotiated precedent",
            "Answer questions from retrieved contract excerpts, with source citations",
            "Accept counterparty language that already matches a pre-approved fallback within tolerance",
            "Send internal reminders and generate reports on a schedule",
          ],
          cannotDo: [
            "Send a redline to a counterparty without human approval",
            "Reject a clause on its own authority",
            "Rewrite a playbook rule — only propose one for human acceptance",
            "Bypass the two-stage approval gate on high-risk contracts",
            "Answer from outside retrieved excerpts without disclosing that the evidence is insufficient",
          ],
        },
      },
      reusability: {
        heading: "Designed Around the Client's Legal Operating Model",
        intro: "The platform is built to be configured around an organization's own legal operating model, not rebuilt per client.",
        flow: ["Core Platform", "Client Playbook", "Client Contract Types", "Client Jurisdictions", "Client Precedent", "Client Workflows"],
        configurableAreas: ["Playbook rules", "Contract types", "Jurisdictions", "Approval thresholds", "Roles & access policies", "Monitored statutes"],
        note: "Configuration, not unlimited customization: the platform can be tuned around an organization's playbook, contract types, jurisdictions, negotiated precedent and approval structure — extending it to a genuinely new legal process is still real engineering work, not a settings change.",
      },
      architectureStatus: {
        heading: "Current platform vs. architecture designed for extension",
        current: [
          "A real FastAPI + PostgreSQL, multi-tenant backend with RBAC (Contributor / Approving Counsel / Admin) and org-scoped data isolation",
          "13 specialized agents coordinated by a Lead Counsel Orchestrator — triage, contract analysis, compliance, legal research, drafting, cross-document conflict detection, negotiation analysis, playbook gap auditing, executive briefing, playbook gap proposing, contract Q&A, and regulatory change watching",
          "A playbook rules engine with 45+ contract-type- and jurisdiction-specific clauses across 6 contract types, resolved through a precedence engine",
          "A two-stage human approval gate, with a second, different approving-counsel sign-off required above a risk threshold",
          "Grounded RAG over the organization's own contract repository, with matter-level restricted visibility and source-cited answers",
          "Four bounded-autonomy agentic features (e-signature chase, playbook re-audit, negotiation acceptance, portfolio risk report) and five generative features (executive brief, precedent bank, playbook-gap proposer, Ask Your Contracts, regulatory watcher)",
          "A SOC 2-style audit trail on every redline decision, and closed-loop learning that logs human decisions against the exact playbook rule variant used",
          "E-signature integration (OpenSign / Leegality) and a token-based counterparty negotiation portal requiring no counterparty login",
        ],
        extensible: [
          "Additional enterprise integrations beyond the current e-signature providers",
          "Additional contract types and jurisdictions beyond the current 6 / India-plus-universal scope",
          "Additional external AI model providers",
          "Organization-specific workflow variants beyond the current approval structure",
        ],
      },
      technologies: [
        {
          category: "Backend",
          items: ["FastAPI", "PostgreSQL", "Pydantic", "JWT + bcrypt", "MFA (pyotp)", "SSO / SAML (Authlib)"],
        },
        {
          category: "AI",
          items: ["Groq (multi-agent LLM inference)", "Tavily (legal research & regulatory monitoring)", "Semantic search / embeddings"],
        },
        {
          category: "Document Intelligence",
          items: ["pypdf / python-docx / striprtf", "OCR fallback (pytesseract + pdf2image)", "PII scrubbing (Presidio + spaCy)"],
        },
        {
          category: "Frontend",
          items: ["React", "TypeScript", "Vite", "TanStack Query"],
        },
      ],
      outcome: {
        heading: "A real multi-agent platform, evaluated on categories, not invented numbers.",
        body: [
          "CounselOS AI runs as a real multi-tenant service with a working multi-agent pipeline, a playbook engine validated against 47 dedicated precedence/content tests plus the full regression suite, and a genuine two-stage human approval gate — it's presented as a working platform, not a finished product covering every legal workflow.",
          "No production deployment, live customer usage, or measured cost/time savings are claimed here. What can be said honestly: contract review moves from a blank-page task to one grounded in the organization's own playbook and negotiation history, ambiguous and high-risk decisions are consistently escalated to a human, and every autonomous action is reversible, policy-bounded, or both.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "It would have been simpler to ship a chatbot that answers questions about an uploaded contract. That's also the version that invents a legal position with no way to check where it came from.",
          "This build takes the slower path on purpose: specialized agents analyze and draft, grounded in a playbook and precedent that are themselves deterministic and auditable; nothing becomes contractual position without a human decision; and even the four autonomous features are scoped to actions that are reversible or already pre-approved. AI analyzes. The playbook governs. Humans decide. That ordering is the part of this build worth defending to a general counsel.",
        ],
      },
    },
    order: 3,
  },
  {
    slug: "fiscalogix-ai",
    title: "Fiscalogix AI",
    category: "Supply Chain AI / Decision Intelligence",
    tagline: "Global Trade Financial Intelligence & Decision Engine",
    shortDescription:
      "A financial decision-intelligence engine that connects operational events in global trade — a shipment delay, a port congestion signal — to their financial exposure, probability-weighted risk, and a recommended business action.",
    longDescription:
      "Fiscalogix converts heterogeneous enterprise trade data into a normalized model, indexes spatial and temporal risk, propagates that uncertainty into expected financial exposure through Monte Carlo simulation, layers in hidden inventory costs and customs/compliance constraints, and compares alternative actions to recommend one — with deterministic engines doing every calculation and AI confined to interpretation and mapping.",
    tags: ["Decision Intelligence", "Supply Chain AI", "Financial Modeling", "Probabilistic Systems"],
    featured: false,
    status: "in-progress",
    statusLabel: "Portfolio project — hardened core engines, in development",
    capabilities: [
      {
        title: "AIFieldMapper",
        description: "Semantic, heuristic and Bayesian mapping of heterogeneous ERP fields into a single canonical trade data model.",
      },
      {
        title: "Universal EFI Engine",
        description: "A 10,000-simulation Monte Carlo model converting arrival-time uncertainty into expected financial exposure.",
      },
      {
        title: "Spatial & Temporal Risk",
        description: "H3-indexed spatial risk state and Beta-distribution temporal risk, updated as shipments move.",
      },
      {
        title: "Decision Engine",
        description: "Compares the financial exposure of alternative actions — reroute, expedite, hold, normal — and recommends one.",
      },
    ],
    technologies: [
      "Python (FastAPI + Celery)",
      "PostgreSQL + pgvector",
      "Monte Carlo simulation (NumPy)",
      "H3 spatial indexing",
    ],
    caseStudy: {
      heroSubtitle: "Connecting operational uncertainty to financial exposure, risk, and a recommended decision.",
      problem: {
        heading: "Operational systems track events. They don't tell you what those events cost.",
        body: [
          "Traditional supply-chain systems can tell an organization where a shipment is, when it's expected, what inventory exists, and what transactions occurred. What they don't connect is the financial consequence: a shipment delay locks up inventory, which increases holding cost and opportunity cost, which may trigger demurrage or late penalties, which eventually reaches the customer — and none of that chain is visible in the same workflow.",
          "The question that actually matters to the business isn't “where is the shipment” — it's “what will this event cost us, how likely is that, and what should we do about it.”",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Financial exposure that isn't visible until a report is generated weeks later is exposure the business already absorbed before anyone could act on it. Connecting operational data, risk, time and financial consequence into one decision layer means the cost of an event is known while there's still a decision left to make about it.",
        ],
      },
      solution: {
        heading: "From heterogeneous trade data to a recommended action.",
        intro: "Nine core intelligence engines, each independently documented and algorithmically specified, form one pipeline:",
        items: [
          "AIFieldMapper — semantic embeddings, ERP heuristics and Bayesian disambiguation normalize incoming enterprise data into one canonical trade model",
          "RiskRadar (H3 spatial grid) — shipment position is indexed against a global spatial risk map for constant-time risk lookups",
          "H3 Matrix — hierarchical bit-shifting aggregates spatial risk from individual cells up to a rendered heatmap",
          "Temporal Risk Timeline — Monte Carlo simulations of arrival time are binned into a Beta probability distribution, updated as the shipment moves",
          "Universal EFI Engine — 10,000 vectorized simulations convert that time uncertainty into an expected financial exposure figure",
          "Inventory & Opportunity Cost — the hidden cost of capital tied up in transit is calculated and added to the exposure",
          "Customs & Tax — HS classification and duty calculation evaluate the trade-economics impact of the shipment",
          "Licenses & Permits — a rule engine checks compliance conditions as a hard constraint on what's actually possible",
          "Document Intelligence — two LLMs extract contract fields independently, cross-checked against each other and against the EFI engine's own numbers",
        ],
      },
      architecture: {
        heading: "AI interprets. Deterministic engines calculate the financial consequence.",
        intro:
          "AI is confined to two things: mapping unfamiliar data into the canonical model, and extracting fields from documents. Every financial number — the exposure, the simulation, the opportunity cost, the duty — is calculated by deterministic and statistical engines, never generated by a language model.",
        flow: [
          "Trade Data Ingestion",
          "AIFieldMapper",
          "Spatial & Temporal Risk",
          "Financial Simulation (EFI)",
          "Decision Comparison",
          "Recommended Action",
        ],
        highlightRange: [1, 1],
        note: "AIFieldMapper is the only stage where a language model touches the pipeline before the recommendation is produced. Everything from risk indexing onward is deterministic or statistical computation.",
      },
      capabilities: [
        {
          title: "AIFieldMapper",
          description:
            "Semantic embeddings, exact/ERP-abbreviation heuristics and Bayesian disambiguation combine to map unfamiliar enterprise fields into the Fiscalogix canonical model — not just column-name matching.",
        },
        {
          title: "Spatial Risk (RiskRadar / H3)",
          description:
            "Shipment positions are indexed into H3 hexagonal cells against a global risk hash map, so a risk check is a constant-time lookup rather than a distance calculation against every hazard on earth.",
        },
        {
          title: "H3 Matrix Visualization",
          description:
            "Hierarchical bit-shifting aggregates risk from individual cells up to a rendered heatmap without recalculating geometry at each zoom level.",
        },
        {
          title: "Temporal Risk Timeline",
          description:
            "Arrival-time uncertainty is modeled as a Beta probability distribution, updated with a recursive Bayesian-style adjustment as the shipment's actual speed diverges from its average.",
        },
        {
          title: "Universal EFI Engine",
          description:
            "10,000 vectorized Monte Carlo simulations convert arrival-time uncertainty into a single expected financial exposure figure across revenue, cost, demurrage, fines, holding and opportunity cost.",
        },
        {
          title: "Inventory & Opportunity Cost",
          description:
            "Daily opportunity cost, physical holding cost and valuation decay are integrated over time in transit and added to the exposure calculation.",
        },
        {
          title: "Customs & Tax",
          description: "Fuzzy HS classification and duty calculation evaluate the trade-economics impact of a shipment, including point-of-entry sensitivity.",
        },
        {
          title: "Licenses & Permits",
          description: "A Boolean rule engine evaluates permit requirements and tracks expiration with a renewal buffer — a hard compliance constraint, not a suggestion.",
        },
        {
          title: "Document Intelligence",
          description:
            "GPT-4o and Claude run independently on the same document; agreement becomes a consensus score, and every extracted number is cross-checked against the EFI engine's own calculation.",
        },
      ],
      aiApproach: {
        heading: "AI helps interpret uncertainty. Deterministic engines calculate financial consequences.",
        body: [
          "AIFieldMapper uses a language model to generate semantic embeddings for unfamiliar column headers — but the actual field assignment is decided by cosine-similarity scoring, exact-match/ERP heuristics, and a Bayesian check against the data values themselves, not by asking a model to guess.",
          "Document Intelligence runs two independent models (GPT-4o and Claude) and treats agreement between them as a consensus signal — then verifies the extracted numbers by running them back through the deterministic EFI engine and flagging anomalies with a Z-score check against historical norms.",
          "Everywhere else — the EFI simulation, opportunity cost, duty calculation, permit rules — is vectorized numerical computation or rule evaluation. No financial figure on this platform is generated by a language model.",
        ],
      },
      evidenceModel: {
        heading: "Uncertain inputs produce wider uncertainty, not false precision.",
        intro: "A fidelity mechanism links input quality directly to output confidence:",
        steps: ["Input Fidelity", "EFI Model", "Confidence Interval", "Wider Uncertainty if Fidelity Is Low"],
        note: "When the fidelity score of the underlying data is low, the confidence interval around the EFI figure is stochastically expanded rather than left artificially tight — a deliberate design choice against false precision.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "Master Architecture: Trade Data to Recommended Action",
          intro: "The full pipeline connecting heterogeneous trade data sources to a recommended business action.",
          sources: ["ERP", "AIS", "Weather", "Port Congestion"],
          stages: [
            {
              label: "AIFieldMapper",
              tone: "ai",
              items: ["Semantic embeddings", "ERP heuristics", "Bayesian disambiguation"],
            },
            {
              label: "Normalized Trade Model",
              tone: "deterministic",
              items: ["Canonical Fiscalogix data model"],
            },
            {
              label: "Spatial & Temporal Risk",
              tone: "deterministic",
              items: ["H3 risk indexing", "Beta distribution arrival modeling"],
            },
            {
              label: "Universal EFI Engine",
              tone: "deterministic",
              items: ["10,000-simulation Monte Carlo", "Expected financial exposure"],
            },
            {
              label: "Hidden Cost & Compliance",
              tone: "deterministic",
              items: ["Opportunity & holding cost", "Customs / tax", "Licenses / permits"],
            },
            {
              label: "Decision Engine",
              tone: "deterministic",
              items: ["Scenario comparison", "Recommended action"],
            },
          ],
          boundaryLabel: "AI field mapping → deterministic simulation & decision",
          businessApplication: ["Trade Decision Control Center", "Financial Exposure Dashboard", "Compliance Constraints", "Audit Trail"],
          boundaryNote:
            "Only AIFieldMapper touches a language model. Risk indexing, financial simulation and the decision itself are deterministic and statistical computation.",
        },
        backend: {
          heading: "Backend Architecture",
          intro: "A layered view of the documented, hardened core.",
          layers: [
            {
              name: "Presentation",
              current: ["Trade Decision Control Center (dashboard)", "WebGL H3 risk visualization"],
            },
            {
              name: "Application / API",
              current: ["FastAPI", "Rate limiting (slowapi)", "JWT auth (python-jose + passlib)"],
            },
            {
              name: "Core Intelligence Engines",
              current: [
                "AIFieldMapper",
                "RiskRadar / H3",
                "Temporal Risk Timeline",
                "Universal EFI Engine",
                "Inventory & Opportunity Cost",
                "Customs & Tax",
                "Licenses & Permits",
                "Document Intelligence",
              ],
              note: "The documented 'hardened heart' of the platform — nine engines, each independently specified end to end.",
            },
            {
              name: "Compute",
              current: [
                "NumPy vectorized Monte Carlo",
                "PyTorch (CPU) + scikit-learn + XGBoost + SHAP",
                "OR-Tools / PuLP optimization solvers",
                "Prophet forecasting",
                "Celery + Redis background jobs",
              ],
            },
            {
              name: "Persistence",
              current: ["PostgreSQL + pgvector", "Redis"],
              extensible: ["Global live data event mesh (Phase 9 blueprint)", "Production-scale streaming ingestion"],
              note: "The Phase 9 data platform is a documented blueprint for production-scale ingestion, not something currently running.",
            },
          ],
        },
        dataModel: {
          heading: "Trade Financial Intelligence Data Model",
          note: "A conceptual model of how the platform reasons about shipments and financial exposure — not a claim about the exact production schema.",
          chain: ["Organization", "Shipment", "RiskState", "FinancialScenario", "EFIResult", "FinancialExposure", "Decision"],
          dimensions: ["H3Cell", "Port"],
          entities: [
            "Organization",
            "Shipment",
            "ShipmentEvent",
            "Vessel",
            "Port",
            "H3Cell",
            "WeatherEvent",
            "RiskState",
            "FinancialScenario",
            "FinancialExposure",
            "EFIResult",
            "InventoryPosition",
            "OpportunityCost",
            "HoldingCost",
            "CustomsAssessment",
            "HSClassification",
            "Permit",
            "ComplianceRule",
            "Document",
            "DocumentExtraction",
            "Decision",
            "Recommendation",
            "AuditEvent",
          ],
        },
        dataToAi: {
          heading: "From Operational Event to Financial Consequence",
          steps: ["Shipment Delay", "ETA Uncertainty", "Beta Probability Distribution", "10,000 Financial Simulations", "Expected Financial Exposure (EFI)", "Decision"],
          statement: "AI helps interpret uncertainty. Deterministic engines calculate financial consequences.",
        },
        trustBoundary: {
          heading: "Fidelity-Aware Financial Modeling",
          flow: ["Operational Event", "Risk Model", "Financial Simulation", "Decision Engine", "Recommended Action"],
          canDo: [
            "Map unfamiliar enterprise data into the canonical trade model using semantic, heuristic and Bayesian methods",
            "Extract structured fields from trade documents, cross-checked between two independent models",
            "Flag extracted values that don't match the EFI engine's own calculation",
          ],
          cannotDo: [
            "Calculate the EFI or any other financial figure",
            "Override a deterministic risk, duty or permit calculation",
            "Report false precision when input fidelity is low — the confidence interval widens instead",
            "Invent the platform's exposure or decision numbers",
          ],
        },
      },
      reusability: {
        heading: "Designed for Heterogeneous Enterprise Data",
        intro: "AIFieldMapper is the reason the same intelligence engines can sit behind different clients' ERP and logistics data without being rebuilt.",
        flow: ["Client ERP + Logistics + Financial Data", "AIFieldMapper", "Fiscalogix Canonical Model", "Core Intelligence Engines"],
        configurableAreas: ["Field mappings", "Risk weighting", "Financial variables (demurrage, penalty rates)", "HS / duty tables", "Permit rules", "Monitored trade lanes"],
        note: "This demonstrates the system is designed to absorb different enterprise schemas, not that integration is universal or plug-and-play — a new client's data still has to actually map onto the canonical model.",
      },
      architectureStatus: {
        heading: "What is hardened vs. what comes next",
        current: [
          "AIFieldMapper — semantic, heuristic and Bayesian field mapping, documented and algorithmically specified",
          "RiskRadar / H3 spatial risk indexing and the H3 Matrix hierarchical visualization",
          "Temporal Risk Timeline — Monte Carlo-derived Beta distribution with recursive Bayesian-style updates",
          "Universal EFI Engine — 10,000-simulation vectorized Monte Carlo financial exposure model",
          "Inventory & Opportunity Cost, Customs & Tax, and Licenses & Permits engines",
          "Document Intelligence — dual-model (GPT-4o + Claude) consensus extraction with EFI-based verification",
        ],
        extensible: [
          "A global live data event mesh (Phase 9 blueprint) — not yet running at production scale",
          "Broader real-time data ingestion beyond the current pipeline",
          "Federated, data-sovereign infrastructure across regions",
          "Graph-based systemic risk intelligence (GNN)",
          "Additional enterprise integrations",
        ],
      },
      technologies: [
        {
          category: "Core Compute",
          items: ["Python", "FastAPI", "NumPy (vectorized Monte Carlo)", "SciPy"],
        },
        {
          category: "Machine Learning",
          items: ["PyTorch", "scikit-learn", "XGBoost + SHAP", "sentence-transformers", "Prophet"],
        },
        {
          category: "Optimization & Spatial",
          items: ["OR-Tools / PuLP", "H3 spatial indexing", "WebGL rendering"],
        },
        {
          category: "AI / Document Intelligence",
          items: ["Anthropic Claude", "GPT-4o (dual-model consensus)"],
        },
        {
          category: "Data & Infrastructure",
          items: ["PostgreSQL + pgvector", "Redis + Celery", "Neo4j (graph, extensible)"],
        },
      ],
      outcome: {
        heading: "Nine hardened engines, evaluated on architecture, not unverified performance claims.",
        body: [
          "Fiscalogix's nine Core Intelligence Engines are documented and algorithmically specified end to end, from field mapping through financial simulation to decision comparison — this is presented as a hardened architecture, not a production deployment at global scale. The Phase 9 live data event mesh is a blueprint for production-scale ingestion, not something currently running.",
          "No production deployment, live customer usage, or independently verified performance comparisons are claimed here. What can be said honestly: the platform's core engines connect operational uncertainty to financial exposure through a documented, deterministic-computation pipeline, with AI confined to interpretation and mapping rather than financial arithmetic.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "It would have been simpler to let a language model estimate financial exposure directly from a shipment description. That number would be fast, plausible-sounding, and wrong in ways nobody could check.",
          "This build takes the slower path on purpose: AI maps data and extracts documents; every financial figure — the simulation, the opportunity cost, the duty, the exposure — comes from deterministic and statistical engines that can be inspected, tested and defended. AI helps interpret uncertainty. Deterministic engines calculate financial consequences. That ordering is the part of this build worth defending to a CFO or a supply-chain executive.",
        ],
      },
    },
    order: 4,
  },
  {
    slug: "counselos-procurement-cloud",
    title: "CounselOS Procurement Cloud",
    category: "Enterprise Procurement / Procure-to-Pay",
    tagline: "Enterprise Procurement & Procure-to-Pay Platform",
    shortDescription:
      "An end-to-end procurement platform connecting vendor onboarding, compliance, sourcing, approvals, budget control, goods receipt and invoice matching through one governed workflow — 21 shipped features, four bounded autonomous loops, and a hard rule that no irreversible financial action happens without a human click.",
    longDescription:
      "CounselOS Procurement Cloud covers the full procure-to-pay lifecycle: vendor onboarding and continuous risk re-screening, RFQ sourcing with MEAT-methodology tender comparison, multi-step approval routing, budget encumbrance, goods receipt, tolerance-based 3-way invoice matching, and Tally-shaped accounting export — with AI confined to document extraction, category suggestion and a read-only procurement assistant, and every state-changing financial action gated behind an explicit human decision.",
    tags: ["Procurement", "Procure-to-Pay", "Vendor Risk", "Enterprise Workflow"],
    featured: false,
    status: "in-progress",
    statusLabel: "Portfolio project — 21 features shipped, in production use",
    capabilities: [
      {
        title: "Vendor Onboarding & Continuous Risk",
        description: "Auto-approval when sanctions and litigation checks are both clear and verified; weekly re-screening keeps risk current after onboarding, not just at intake.",
      },
      {
        title: "MEAT Tender Comparison",
        description: "Quotes scored on a configurable weighted blend of price, lead time, reliability and risk — always shown with the full factor breakdown, award still a human decision.",
      },
      {
        title: "Approval, Budget & 3-Way Match",
        description: "Purchases route through role-based approval, encumber department budget automatically, and invoices are matched against PO and receipt within tolerance.",
      },
      {
        title: "Bounded Autonomous Loops",
        description: "Four unattended background loops flag, re-screen and escalate — none can approve a purchase, award an RFQ, or mark an invoice paid.",
      },
    ],
    technologies: [
      "FastAPI + PostgreSQL",
      "React + TypeScript (Vite)",
      "Groq (primary) + Anthropic (fallback + vision)",
      "PostgreSQL SKIP LOCKED (no message broker)",
    ],
    caseStudy: {
      heroSubtitle: "Vendor intelligence, sourcing, approvals, budget control and invoice processing in one governed procurement workflow.",
      problem: {
        heading: "Procurement fragments across systems. The controls shouldn't.",
        body: [
          "Procurement teams manage vendor onboarding, compliance checks, RFQs, quote comparison, purchase approvals, budgets, goods receipt, invoices and accounting across disconnected systems and manual processes — with no single place enforcing the policy that's supposed to govern all of it.",
          "Automation is only useful here if the controls around spend, vendor trust and financial actions stay explicit. A system that quietly auto-approves a purchase or a vendor is worse than the manual process it replaced.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Every disconnected handoff — a vendor approved in one system, budget tracked in a spreadsheet, invoices reconciled by hand — is a place where policy silently stops applying. Connecting the full lifecycle in one workflow means the controls travel with the data instead of depending on someone remembering to apply them.",
        ],
      },
      solution: {
        heading: "One governed lifecycle: vendor, sourcing, approval, budget, receipt, invoice, accounting.",
        intro: "21 features, shipped and in production use — classified honestly by how they behave, not just what they touch:",
        items: [
          "Vendor onboarding auto-approval — sanctions and litigation checks both clear and verified triggers auto-approval; anything else routes to a human with the full evidence trail",
          "Continuous vendor risk re-check — an unattended weekly loop re-screens every approved vendor and can autonomously deactivate a vendor's catalog listings on a flag flip",
          "RFQ sourcing with MEAT tender comparison — quotes scored on a configurable weighted blend of price, lead time, reliability and risk, always with the full factor breakdown",
          "Approval routing with escalation — purchases above a threshold route through a role-based sign-off chain; a background loop flags anything stuck past 48 hours",
          "Budget & encumbrance control — every purchase reserves against its department's budget and releases the hold automatically if rejected",
          "Goods receipt & 3-way invoice matching — invoices are matched against the PO and receipt within tolerance, with mismatches routed to a human exception queue",
          "AI invoice extraction & category suggestion — an LLM vision model pre-fills invoice fields and suggests a spend category; a human confirms every value before it saves",
          "Procurement Knowledge Assistant — answers natural-language questions from the same read-only functions the rest of the app uses, and can draft a purchase for confirmation but never creates one itself",
          "Accounting export — one-click Tally-shaped CSV export of purchase and payment vouchers",
        ],
      },
      architecture: {
        heading: "Automation can flag, verify and gate. Financial state changes stay human.",
        intro:
          "AI is confined to invoice extraction, category suggestion and a read-only assistant. Vendor onboarding, tender scoring, approval routing, budget encumbrance and 3-way matching are deterministic rule evaluation — and background loops can flag or deactivate, but never approve, award or mark paid.",
        flow: [
          "Vendor & Purchase Intake",
          "AI-Assisted Extraction & Suggestions",
          "Deterministic Rules, Scoring & Budget Checks",
          "Background Loops (Flag / Escalate)",
          "Human Decision",
          "Financial State Change",
        ],
        highlightRange: [1, 1],
        note: "Every state-changing financial action — approving a purchase, awarding an RFQ, marking an invoice paid — still requires an explicit human click.",
      },
      capabilities: [
        {
          title: "Vendor Onboarding Auto-Approval",
          description:
            "Auto-approved when sanctions and litigation checks are both clear and verified; anything else routes to a human with the full evidence trail — MSME status is disclosed as informational, never silently trusted as verified.",
        },
        {
          title: "Continuous Vendor Risk Re-Check",
          description: "An unattended weekly loop re-screens every approved vendor for sanctions and litigation changes, autonomously deactivating catalog listings on a flag flip.",
        },
        {
          title: "Vendor Health Monitoring",
          description: "Runs daily; flags repeated purchase rejections or 90+ days of inactivity for human review — deliberately never a bare performance score.",
        },
        {
          title: "MEAT Tender Comparison",
          description: "Quotes scored on a configurable weighted blend of price, lead time, reliability and risk, always shown with the full factor breakdown; award still requires a manual click.",
        },
        {
          title: "Approval Routing & Escalation",
          description: "Purchases above a threshold route through a role-based sign-off chain; an hourly loop flags anything stuck past 48 hours on its current step.",
        },
        {
          title: "Budget & Encumbrance Control",
          description: "Every purchase reserves against its department's fiscal-period budget and releases the hold automatically if rejected.",
        },
        {
          title: "3-Way Invoice Matching",
          description: "Invoices are matched against the purchase order and goods receipt within tolerance; mismatches route to a human exception queue.",
        },
        {
          title: "AI Invoice Extraction",
          description: "An LLM vision model pre-fills invoice number, amount, currency, dates and a vendor-name guess — the human reviews and confirms every field before it saves.",
        },
        {
          title: "Procurement Knowledge Assistant",
          description: "Answers questions from the same read-only functions the rest of the app uses, scoped to the asking user's organization and role; can draft a purchase for confirmation but never creates one itself.",
        },
      ],
      aiApproach: {
        heading: "AI drafts and suggests. It never creates a financial record on its own.",
        body: [
          "AI touches exactly three places: invoice data extraction (an LLM vision model pre-fills fields a human must confirm before saving), category suggestion (a dismissible chip, never forced), and the Procurement Knowledge Assistant (which calls the same read-only functions as the rest of the app and can draft a purchase for confirmation but never creates one itself).",
          "Everywhere else — vendor auto-approval, tender scoring, approval routing, budget encumbrance, invoice matching — is deterministic rule evaluation. LLM provider plumbing (Groq primary, Anthropic fallback) is shared infrastructure underneath those three features, not a general-purpose layer the rest of the system depends on.",
        ],
      },
      evidenceModel: {
        heading: "Never a bare score.",
        intro: "Two places this shows up directly:",
        steps: ["Signal (sanctions / litigation / MSME)", "Status", "Source", "Evidence", "Decision"],
        note: "Vendor health is a flag, not a number, to avoid an unearned performance score. Tender comparison scores always ship with their full factor-by-factor breakdown alongside the total — never a bare number a buyer has to trust blindly.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "End-to-End Procurement Lifecycle",
          intro: "From vendor submission to accounting export, one governed workflow.",
          sources: ["Staff Entry", "Vendor Self-Service Portal", "Punchout (cXML, unit-tested only)"],
          stages: [
            {
              label: "Vendor Onboarding & Compliance",
              tone: "deterministic",
              items: ["Sanctions & litigation check", "MSME / GSTIN format validation", "Auto-approval gate"],
            },
            {
              label: "Sourcing / RFQ",
              tone: "deterministic",
              items: ["Invited vendors", "Quotes", "MEAT tender comparison"],
            },
            {
              label: "AI-Assisted Intake",
              tone: "ai",
              items: ["Invoice extraction", "Category suggestion"],
            },
            {
              label: "Approval & Budget",
              tone: "deterministic",
              items: ["Role-based sign-off chain", "Budget encumbrance"],
            },
            {
              label: "Receipt & 3-Way Match",
              tone: "deterministic",
              items: ["Goods receipt", "PO + receipt + invoice tolerance match"],
            },
            {
              label: "Accounting Export",
              tone: "deterministic",
              items: ["Tally-shaped CSV"],
            },
          ],
          boundaryLabel: "Deterministic lifecycle ↔ AI-assisted intake",
          businessApplication: ["Procurement Control Center", "Vendor Timeline", "Alerts Panel", "Analytics & Scheduled Reports"],
          boundaryNote: "AI sits narrowly inside intake — extraction and category suggestion. Onboarding, sourcing, approval, budget, matching and export are deterministic rule evaluation.",
        },
        backend: {
          heading: "Backend Architecture",
          intro: "One FastAPI service, module-organized by domain, backed by a single Postgres database.",
          layers: [
            {
              name: "Presentation",
              current: ["React", "TypeScript", "Vite (single-page, tab-based navigation)"],
            },
            {
              name: "Vendor Lifecycle & Risk",
              current: ["onboarding.py", "entity_resolution.py", "timeline.py", "vendor_recheck.py (loop)", "vendor_health.py (loop)"],
            },
            {
              name: "Sourcing & Procure-to-Pay",
              current: ["catalog.py", "sourcing.py", "tender_scoring.py", "punchout.py", "approval_routing.py", "budgets.py", "invoice_matching.py", "erp_export.py"],
            },
            {
              name: "AI / LLM Layer",
              current: ["llm_provider.py (Groq primary, Anthropic fallback)", "category_classification.py", "invoice_extraction.py", "procurement_assistant.py"],
            },
            {
              name: "Alerts, Reporting & Access",
              current: ["approval_escalation.py (loop)", "analytics.py", "reporting.py (loop)", "auth.py", "recaptcha.py"],
            },
            {
              name: "Persistence & Deployment",
              current: [
                "PostgreSQL, multi-tenant by organization_id",
                "Docker, single shared EC2 host",
                "Own docker-compose, own Postgres container, independent deploy cycle",
              ],
              extensible: ["Second EC2 instance (open, deferred scaling decision)", "Live punchout supplier endpoint", "Certified Tally / ERP integration"],
            },
          ],
        },
        dataModel: {
          heading: "Conceptual Data Model",
          note: "A conceptual model of how the platform reasons about vendors, purchases and financial state — not a claim about the exact production schema.",
          chain: ["Organization", "Vendor", "Purchase", "ApprovalRequest / Budget", "GoodsReceipt", "Invoice", "AuditEvent"],
          dimensions: ["Department", "FiscalPeriod"],
          entities: [
            "Organization",
            "User",
            "Vendor",
            "VendorApplication",
            "VendorAlert",
            "VendorTimeline",
            "CatalogItem",
            "Purchase",
            "PurchaseOrder",
            "RFQ",
            "Quote",
            "ApprovalRequest",
            "ApprovalRule",
            "Budget",
            "GoodsReceipt",
            "Invoice",
            "IntakeRequest",
            "Document",
            "ScheduledReport",
            "PunchoutSupplier",
          ],
        },
        dataToAi: {
          heading: "Bounded Autonomy",
          steps: ["Automation", "Flag / Verify / Escalate", "Human Decision", "Financial State Change"],
          statement: "Automation may flag, verify and gate. Financial state changes remain human-controlled.",
        },
        trustBoundary: {
          heading: "What Automation Can and Cannot Do",
          flow: ["Trigger", "Policy / Guardrail", "Action", "Audit Log"],
          canDo: [
            "Auto-approve a vendor when every required signal is independently clear and verified",
            "Re-screen approved vendors weekly and deactivate catalog listings on a risk flag",
            "Flag vendor health issues and stalled approvals for human review",
            "Score tenders on a weighted, auditable blend of price, lead time, reliability and risk",
            "Draft invoice fields and a purchase for human confirmation",
          ],
          cannotDo: [
            "Approve a purchase",
            "Award an RFQ",
            "Mark an invoice paid",
            "Silently trust an unverifiable signal — MSME status is disclosed as informational, never treated as verified",
            "Create a purchase from the Procurement Assistant without a human confirming it",
          ],
        },
      },
      reusability: {
        heading: "Designed as a Reusable Enterprise Workflow Foundation",
        intro: "The same lifecycle can be configured and extended for different organizations' procurement policy, not rebuilt per client.",
        flow: ["Client Requirements", "Domain Configuration", "Vendor / Approval / Budget Rules", "Procurement Workflow", "Deployment"],
        configurableAreas: ["Approval hierarchies & thresholds", "Department budget structures", "Vendor onboarding requirements", "Tender scoring weights", "Accounting export format", "Scheduled report cadence"],
        note: "Configuration, not zero-development customization: adapting the platform to a genuinely different approval hierarchy or department structure is still real engineering work, matching the same discipline used across this portfolio.",
      },
      architectureStatus: {
        heading: "Built today vs. deliberately not claimed",
        current: [
          "21 features shipped and in production use, classified honestly as Agentic, Generative or Assistive by how they actually behave",
          "Vendor onboarding auto-approval, weekly risk re-check and daily health monitoring — three of four autonomous loops, gated behind a single ENABLE_AUTONOMOUS_LOOPS flag (off by default)",
          "MEAT-methodology tender comparison with full factor breakdown; approval routing with hourly escalation monitoring",
          "Budget & encumbrance control, goods receipt and tolerance-based 3-way invoice matching",
          "AI invoice extraction, category suggestion, and a read-only Procurement Knowledge Assistant that can draft but never create a purchase",
          "A narrow, fail-open, one-way integration with the sister Legal Cloud product for vendor risk-tier lookup",
          "Independent deployment: separate repo, database and deploy cycle from Legal Cloud, on its own port on a shared EC2 host",
        ],
        extensible: [
          "Live GSTIN / Udyam verification — currently format validation only, not a live government API",
          "Live ERP-synchronized budgets — currently admin-entered totals",
          "A live punchout supplier endpoint — cXML support is unit-tested only, never exercised against a real supplier",
          "A certified Tally / ERP integration — the current export is a CSV convenience, not a certified integration surface",
          "Tavily web-search — plumbing exists in the codebase but isn't wired to any shipped feature",
          "A second EC2 instance — scaling beyond the current shared host is an open, deferred decision",
        ],
      },
      technologies: [
        {
          category: "Backend",
          items: ["FastAPI", "PostgreSQL (organization_id multi-tenancy)", "JWT auth (per-token revocation)"],
        },
        {
          category: "AI",
          items: ["Groq (primary)", "Anthropic Claude (fallback + invoice vision)"],
        },
        {
          category: "Frontend",
          items: ["React", "TypeScript", "Vite"],
        },
        {
          category: "Infrastructure",
          items: ["Docker", "AWS EC2", "AWS SES", "Google reCAPTCHA", "PostgreSQL SKIP LOCKED (no message broker)"],
        },
      ],
      outcome: {
        heading: "21 shipped features, evaluated on what's actually wired, not a roadmap.",
        body: [
          "Procurement Cloud runs as its own isolated, independently deployed service with a real Postgres database, four bounded autonomous loops, and 21 features already in production use — classified honestly by how each one actually behaves, not by what would sound most impressive.",
          "No production scale beyond a single shared EC2 host is claimed, and several capabilities are explicitly disclosed as not yet live: punchout is unit-tested only, the Tally export is a CSV convenience rather than a certified integration, and MSME/GSTIN checks are format validation, not live government verification.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "It would have been simpler to let the system auto-approve more — more vendors, more purchases, more of the workflow with no one in the loop. That's also the version that quietly costs a business real money the first time it's wrong.",
          "This build takes the disciplined path instead: automation flags, verifies and gates; four background loops keep risk and approvals current without anyone remembering to check; and every actual financial state change — approving a purchase, awarding an RFQ, marking an invoice paid — still requires a human click. That boundary, held consistently across 21 features, is the part of this build worth defending.",
        ],
      },
    },
    order: 5,
  },
];
