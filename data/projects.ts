import type { Project } from "@/types/project";

/**
 * Every project shown across the site lives here. To add a new project:
 * append an object to this array with a unique `slug`. If it includes a
 * `caseStudy` block, a full case-study page is generated automatically at
 * /work/[slug] — no routing or component changes required.
 */
export const projects: Project[] = [
  {
    slug: "sec-risk-diff",
    workType: "product",
    title: "SEC Risk Diff",
    category: "Financial NLP",
    tagline: "What changed in a company's 10-K risk factors — every claim backed by a verified quote",
    shortDescription:
      "Compares the Item 1A risk factors of a company's two latest 10-K filings, labels every risk new, removed, modified or unchanged, and lets a local LLM explain only what changed — with code checking that every quote exists verbatim in the filing. 106 companies, 212 filings, 5,773 risks.",
    longDescription:
      "SEC Risk Diff downloads 10-K filings from SEC EDGAR, finds Item 1A, splits it into individual risks using the filing's own styling, and aligns each risk with last year's version by code. Only the risks that changed go to a local language model, together with the exact sentences that were added and deleted; every quote the model returns is checked character by character against the filing before it counts.",
    tags: ["SEC Filings", "RAG", "Verified Quotes", "Local LLM"],
    featured: false,
    latest: true,
    status: "in-progress",
    statusLabel: "Open source · evaluated",
    githubUrl: "https://github.com/Jayavarshan-code/sec-risk-diff",
    capabilities: [
      {
        title: "Risk Segmentation",
        description: "Splits Item 1A into individual risks and categories from the filing's own HTML styling, with exact character offsets.",
      },
      {
        title: "Year-over-Year Alignment",
        description: "Pairs every risk with last year's version by code and labels it new, removed, modified or unchanged.",
      },
      {
        title: "Verified Quotes",
        description: "A quote counts only if the same words, in the same order and case, are found inside the risk it is attributed to.",
      },
      {
        title: "Grounded Q&A and Agent",
        description: "Questions over the filings through Postgres + pgvector retrieval, a multi-turn chat and a LangGraph agent — each quote re-checked.",
      },
    ],
    technologies: [
      "Python",
      "PostgreSQL 16 + pgvector",
      "Ollama (qwen3, nomic-embed-text)",
      "LangGraph",
      "SEC EDGAR",
    ],
    caseStudy: {
      heroSubtitle: "Reading what a company added to its risk factors this year — with every quote proven to be in the filing.",
      problem: {
        heading: "Risk factors change every year. Finding what actually changed takes hours.",
        body: [
          "A 10-K's Item 1A runs to dozens of risks and tens of thousands of words, and most of it is carried over from last year with small edits. An analyst who wants to know what is new — a new risk about AI, a dropped supplier dependency, a sentence added to the litigation risk — has to read both years side by side.",
          "A language model asked to “summarise what changed” makes this faster but not safer: it can quote sentences that are not in the filing, call a reworded risk new, or miss a single added sentence inside a long risk. In a filing review, an invented quote is worse than no answer.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Changes to risk factors are where companies disclose new exposures first — regulation, supply chains, cybersecurity, AI. They matter to analysts, auditors and compliance teams, and every one of those readers needs to check the claim against the filing before relying on it.",
          "SEC Risk Diff is built so that the check is already done: the structure and the comparison are computed by code, the model only explains, and a quote that is not in the filing is flagged instead of shown as evidence.",
        ],
      },
      solution: {
        heading: "Twelve stages, from EDGAR to a verified year-over-year report.",
        intro: "Every stage is working code, run on 212 real filings — not a mockup:",
        items: [
          "Acquire — a polite EDGAR client (identified User-Agent, rate-limited, retried) downloads the two latest 10-Ks of each company",
          "Store — raw bytes kept untouched with their SHA-256 and source URL, and a lineage record for every parse and segmentation",
          "Parse & validate — HTML becomes canonical text, Item 1A is located, and a quality gate flags encoding damage, truncation and segmentation oddities",
          "Segment — Item 1A is split into individual risks and categories from the filing's own styling; a risk heading is recognised by its form (a full sentence), not by one style",
          "Align — each risk is paired with last year's by TF-IDF similarity and labelled new, removed, modified or unchanged, by code",
          "Analyse — only changed risks go to a local LLM, with the exact added and deleted sentences found by code",
          "Verify — every quote is checked verbatim against the cited risk, with an exact character span; unverified findings are kept but flagged",
          "Retrieve & ask — chunks and embeddings in Postgres + pgvector power search, a multi-turn chat and a LangGraph agent that re-checks every quote",
        ],
      },
      architecture: {
        heading: "Code does everything it can do exactly. The model only explains what changed.",
        intro:
          "Downloading, parsing, segmentation, alignment and quote verification are deterministic code. The language model is called only for changed risks, only to explain them, and its output passes through the verifier before it counts as evidence.",
        flow: [
          "EDGAR 10-K Filings",
          "Parse & Segment Item 1A",
          "Year-over-Year Alignment",
          "Changed Risks Only",
          "LLM Explanation",
          "Quote Verifier",
          "Verified Report",
        ],
        highlightRange: [4, 4],
        note: "The verifier sits after the model, not before: a finding is “verified” only if every quote it uses was found word for word in the filing.",
      },
      capabilitiesHeading: "What it does",
      reusabilityEyebrow: "Extensibility",
      capabilities: [
        {
          title: "Risk Segmentation",
          description:
            "The same style means different things in different filings (bold is a risk at Microsoft, a category at Apple), so segmentation keys on form: a risk heading is a full sentence, a category is a short label. Every line of Item 1A is accounted for exactly once.",
        },
        {
          title: "Year-over-Year Alignment",
          description:
            "Risks are paired one-to-one by TF-IDF similarity above a 0.35 cutoff; a pair is unchanged when the text is at least 98.5% identical, otherwise modified. Unpaired risks are new or removed.",
        },
        {
          title: "Quote Verification",
          description:
            "Same words, same order, same case, inside the risk the quote is attributed to. Whitespace, curly quotes and dash styles are ignored; paraphrase and ellipses are not. Every verified quote carries an exact character span.",
        },
        {
          title: "Quality Flags",
          description:
            "Encoding damage, missing Item 1A, very large risks, short topic-label headings and other oddities are flagged per filing, so a doubtful parse is visible rather than silently trusted.",
        },
        {
          title: "Grounded Retrieval",
          description:
            "9,824 chunks with embeddings in Postgres + pgvector (HNSW), searchable by vector, keyword or both, with filters by company and filing.",
        },
        {
          title: "Chat and Agent",
          description:
            "A multi-turn chat keeps its history in Postgres, and a LangGraph agent routes, retrieves, verifies and repairs; a quote found in another retrieved passage is re-attributed, not dropped.",
        },
        {
          title: "Lineage and Reports",
          description:
            "Every filing, parse, segmentation and index run is recorded with hashes, and analysis reports are stored alongside them, so any finding can be traced back to the exact bytes it came from.",
        },
      ],
      aiApproach: {
        heading: "Local models, temperature zero, and a verifier the model cannot talk past.",
        body: [
          "All models run locally through Ollama — qwen3 for analysis and nomic-embed-text for embeddings — on a free Colab GPU, with temperature 0, so answers stay factual and runs are repeatable. No paid API is used.",
          "The model receives only the risks that changed, together with the exact inserted and deleted passages found by code, so it explains a real difference instead of looking for one. Each finding records which model produced it and is marked verified, partial, unverified or error from its quotes.",
          "There is deliberately no mock model in the product. The tests script their own fakes, including fakes that lie, to prove the verifier catches them.",
        ],
      },
      evidenceModel: {
        heading: "Every claim traces back to the bytes it came from.",
        intro: "The chain behind each finding:",
        steps: ["Raw filing (SHA-256)", "Item 1A risk", "Aligned pair", "LLM finding", "Verified quote + offsets"],
        note: "A real quote used to support a wrong conclusion is not caught by the verifier — it proves the words are in the filing, not that the reasoning is right. That limit is stated rather than hidden.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How a filing becomes a verified comparison.",
          intro: "The pipeline as it runs today on 106 companies, from EDGAR to the report and the question-answering layer.",
          sources: ["SEC EDGAR (10-K)", "Annual-report exhibits (Wells Fargo, U.S. Bancorp)"],
          stages: [
            {
              label: "Acquire & Store",
              tone: "deterministic",
              items: ["Identified, rate-limited EDGAR client", "Raw bytes + SHA-256", "Lineage manifest"],
            },
            {
              label: "Parse & Validate",
              tone: "deterministic",
              items: ["Canonical text with styles", "Item 1A location", "Quality gate"],
            },
            {
              label: "Segment & Align",
              tone: "deterministic",
              items: ["Risks, categories, offsets", "TF-IDF pairing", "New / removed / modified / unchanged"],
            },
            {
              label: "Explain Changes",
              tone: "ai",
              items: ["Local LLM (qwen3)", "Changed risks only", "Added and deleted sentences supplied"],
            },
            {
              label: "Verify",
              tone: "deterministic",
              items: ["Verbatim quote check", "Exact character spans", "Verified / partial / unverified"],
            },
          ],
          boundaryLabel: "Deterministic structure → AI explanation → deterministic verification",
          businessApplication: ["Year-over-Year Report", "Semantic Search", "Chat", "LangGraph Agent"],
          boundaryNote: "The model sits between two layers of code: it only sees what code found changed, and nothing it says counts until code has found its quotes in the filing.",
        },
        backend: {
          heading: "Backend Architecture",
          intro: "A layered view of the real, working system.",
          layers: [
            {
              name: "Interface",
              current: ["Command line (fetch, align, analyze, report, ask, chat, agent)", "Markdown / JSON reports"],
            },
            {
              name: "Ingestion & Parsing",
              current: ["EDGAR client with retries and paging", "HTML → canonical text", "Item 1A locator and cross-reference ends", "Quality flags"],
            },
            {
              name: "Comparison Core",
              current: ["Style- and form-based risk segmentation", "TF-IDF alignment", "Verbatim quote verifier"],
              note: "Zero model involvement — deterministic and covered by 642 offline tests.",
            },
            {
              name: "AI Layer",
              current: ["Ollama: qwen3 (analysis), nomic-embed-text (embeddings)", "LangGraph agent", "Temperature 0"],
            },
            {
              name: "Persistence",
              current: ["PostgreSQL 16 + pgvector (Docker)", "Companies, filings, risks, chunks, embeddings", "Alignments, findings, evidence, chat history, lineage"],
              extensible: ["10-Q and 8-K filings", "Following Item 1A pointers into every exhibit type"],
              note: "CHECK constraints enforce that verified evidence carries offsets.",
            },
          ],
        },
        dataModel: {
          heading: "Filing & Risk Data Model",
          note: "the main tables in the Postgres store, simplified.",
          chain: ["Company", "Filing", "Risk", "Alignment", "Finding", "Evidence (quote + offsets)"],
          dimensions: ["Fiscal year", "Category"],
          entities: [
            "Company",
            "Filing",
            "Risk",
            "Chunk",
            "Embedding",
            "AnalysisRun",
            "Alignment",
            "Finding",
            "Evidence",
            "Conversation",
            "Message",
            "Lineage record",
            "Stored report",
          ],
        },
        dataToAi: {
          heading: "From raw filing to verified finding",
          steps: ["Raw 10-K", "Item 1A", "Individual Risks", "Aligned Pairs", "Changed Sentences", "LLM Finding", "Verified Quote"],
          highlightRange: [5, 5],
          statement: "The model explains differences that code has already found — and code checks every word it quotes.",
        },
        trustBoundary: {
          heading: "What the model can and cannot do",
          flow: ["Changed Risk + Diff", "LLM", "Proposed Finding", "Quote Verifier", "Report"],
          canDo: [
            "Explain what a changed risk now says, in plain words",
            "Quote passages from the filing to support its explanation",
            "Answer questions from retrieved passages",
          ],
          cannotDo: [
            "Decide which risks are new, removed or modified — code does",
            "See risks that did not change",
            "Get a quote accepted that is not verbatim in the filing",
            "Mark its own finding as verified",
          ],
        },
      },
      reusability: {
        heading: "Built to extend to more filings and more companies",
        intro: "The pipeline already runs unchanged across 106 companies with very different filing styles.",
        flow: ["EDGAR Ingestion", "Parser & Segmenter", "Alignment", "Verifier", "Reports & Q&A"],
        configurableAreas: ["Company universe", "Similarity thresholds", "Quality-flag thresholds", "Embedding recipe", "Model choice", "Search mode"],
        note: "Every parser fix was tested on old code first and checked against a full re-parse snapshot, so a fix for one company could not quietly change another's results. New filing types such as 10-Qs would be real engineering work, not a setting.",
      },
      architectureStatus: {
        heading: "What is built and measured vs. what is next",
        current: [
          "106 companies, 212 filings (the two latest 10-Ks of each), 5,773 risks — every filing's Item 1A found",
          "Alignment scored against hand-labelled keys for 4 companies (91 pairs): Apple pairing 28/28, unchanged-vs-modified 25/27",
          "Analysis with qwen3:4b — Apple: 21/21 analyses and 61/61 quotes verified, 13 of 15 key changes found; Microsoft: 17/17 and 47/47, 11 of 13",
          "9,824 chunks, all embedded, in Postgres + pgvector; chat, ask and a LangGraph agent with quote re-checking",
          "642 offline tests; the model is faked in tests, including fakes that lie",
        ],
        extensible: [
          "More hand-labelled alignment keys (today one labeller, 4 companies)",
          "A plain-text segmentation mode for filings without styling (Intel stays flagged)",
          "10-Q, 20-F and 8-K filings",
          "Following Item 1A references into every exhibit type",
          "An answer set written by someone other than the author",
        ],
      },
      technologies: [
        {
          category: "Data & Storage",
          items: ["Python", "SEC EDGAR", "PostgreSQL 16 + pgvector (HNSW)", "Docker"],
        },
        {
          category: "AI",
          items: ["Ollama", "qwen3:4b / qwen3:8b", "nomic-embed-text", "LangGraph", "Colab T4 GPU"],
        },
        {
          category: "Methods",
          items: ["Style- and form-based segmentation", "TF-IDF alignment", "Verbatim quote verification", "Hybrid vector + keyword search"],
        },
        {
          category: "Quality",
          items: ["pytest (642 tests, offline)", "Regression snapshots", "Hand-labelled answer keys"],
        },
      ],
      outcome: {
        heading: "A working comparison pipeline, measured where it can be and honest where it cannot.",
        body: [
          "SEC Risk Diff runs on 212 real filings for 106 companies. Where hand-labelled answers exist, the numbers are measured: alignment pairing 28 of 28 on Apple, 25 of 27 unchanged-vs-modified calls, and every quote in the Apple and Microsoft analyses verified. Everything else is checked by counts that look sensible and is described that way.",
          "No production use or user numbers are claimed. The labels were written by one person, the alignment cannot match a risk reworded beyond recognition, and the verifier proves words are present, not that a conclusion is right.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "The quick version of this tool sends both filings to a model and asks what changed. It produces fluent answers with quotes that look real — and some of them are not in the filing.",
          "This build puts the model between two layers of code: code decides what changed, the model explains it, and code proves every quote is there before it is shown. That ordering is what makes the output something an analyst can check rather than something they have to trust.",
        ],
      },
    },
    order: 1,
  },
  {
    slug: "fin-table-rag",
    workType: "product",
    title: "Fin Table RAG",
    category: "Financial RAG",
    tagline: "Exact figures from SEC filings, with the row they came from — 99.1% on a clean test",
    shortDescription:
      "Table-aware RAG over inline XBRL: the model only plans the question and sometimes picks a line item, while code reads the exact dollars, computes changes and margins, and verifies every cited fact. 99.1% (785 of 792) on questions for 45 companies never used in tuning; plain text-chunk RAG scored 12%.",
    longDescription:
      "Fin Table RAG answers numeric questions about 10-K filings — revenue, net income, assets, year-over-year changes, margins — using only local models. Plain RAG fails on financial tables: it loses “in millions”, picks the wrong year's column and does the arithmetic wrong. Modern 10-Ks tag every number in their statements (inline XBRL), so code can read each figure exactly; a verifier re-reads every cited fact before an answer is allowed out, and the system refuses when it is not sure.",
    tags: ["RAG", "Inline XBRL", "Evaluation", "Local LLM"],
    featured: false,
    latest: true,
    status: "in-progress",
    statusLabel: "Open source · re-checkable results",
    githubUrl: "https://github.com/Jayavarshan-code/fin-table-rag",
    capabilities: [
      {
        title: "Exact Figures from XBRL",
        description: "Every tagged number is stored with its period, unit, scale and the table row it sits in — no reading numbers from text.",
      },
      {
        title: "Code Does the Arithmetic",
        description: "Changes and margins are computed in code from dollar values, so unit and subtraction errors cannot occur.",
      },
      {
        title: "Verifier and Refusals",
        description: "Cited facts are re-read and numbers recomputed; anything that fails becomes a refusal with a reason.",
      },
      {
        title: "Measured Against Baselines",
        description: "Plain RAG and a stronger hybrid-search RAG were run on the same questions, with 95% confidence ranges.",
      },
    ],
    technologies: [
      "Python",
      "Inline XBRL parser",
      "PostgreSQL + pgvector",
      "Ollama (qwen3:8b, nomic-embed-text)",
      "Colab T4 GPU",
    ],
    caseStudy: {
      heroSubtitle: "Financial questions answered with the exact figure and the row it came from — and a refusal when the evidence is not there.",
      problem: {
        heading: "Plain RAG reads financial tables as text — and gets the numbers wrong.",
        body: [
          "A 10-K's statements are tables of numbers printed “in millions”, with several years side by side. Text-chunk RAG flattens them into text, so a model answers 61,160 for $61,160,000,000, reads the wrong year's column, does the subtraction wrong, or never retrieves the right table at all.",
          "Measured on 811 held-out questions for 48 companies, plain RAG with the same local model was right 12% of the time. 225 answers had the right digits and the wrong unit, and 257 answerable questions were wrongly refused because the right table was not among the retrieved chunks.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "In finance a wrong number is expensive and a refusal is cheap. A system that is fluent but wrong one time in eight cannot be used for analysis, audit or reporting, however good the prose looks.",
          "Fin Table RAG shows that the fix is architectural, not a better prompt: a stronger baseline with hybrid search, more chunks and a scale note in front of every chunk scored 10% against 11% for plain RAG on the same questions. The multiplication and the arithmetic have to move into code.",
        ],
      },
      solution: {
        heading: "Seven steps from question to verified answer.",
        intro: "The model plans and sometimes chooses; code does everything else:",
        items: [
          "Plan — the model returns the kind of question (lookup, change, ratio), the line items in standard words and the period; wording rules in code override its guesses",
          "Company and dates — found by code from the full company name, so an unknown company or a date with no figure is refused",
          "Candidates — every company-wide dollar figure ranked by how well the XBRL concept and row labels cover the line item, with balance-sheet and flow filters",
          "Choice — if exactly one candidate has an identical row label, code takes it; otherwise the model picks, and is asked again with the options reversed — if the two picks differ, the system refuses",
          "Sanity — the parent company's figure is preferred, and impossible answers (equity above assets, net income above revenue) are refused",
          "Compute — dollars come from the fact store with scale and sign applied; changes and margins are computed in code",
          "Verify — cited facts are re-read from the store and the numbers recomputed; anything that fails becomes a refusal, and other figures with the same label are shown, not hidden",
        ],
      },
      architecture: {
        heading: "The model plans. Code finds, reads, computes and verifies.",
        intro:
          "Only two steps involve the model: understanding the question, and choosing between candidate line items when code cannot decide. Every number in an answer comes from the filing's own tags through code.",
        flow: [
          "Question",
          "Plan (LLM)",
          "Company, Dates & Candidates",
          "Choice (code, or LLM with order check)",
          "Exact Dollars & Arithmetic",
          "Verifier",
          "Answer or Refusal",
        ],
        highlightRange: [1, 1],
        note: "When the model is asked to choose, it is asked twice with the options in reverse order. Two different picks mean a refusal — a cheap way to catch a guess.",
      },
      capabilitiesHeading: "What it does",
      reusabilityEyebrow: "Extensibility",
      capabilities: [
        {
          title: "Exact Figures from XBRL",
          description:
            "An inline-XBRL parser stores every tagged number with its concept, period, unit, scale, dimensions and the table and row label it appears in — 1.29 million facts across 522 filings for 105 companies.",
        },
        {
          title: "Code Does the Arithmetic",
          description:
            "Values come out of the store already in dollars, with scale and sign applied, and changes and margins are computed in code — so the unit and subtraction errors of text RAG cannot occur.",
        },
        {
          title: "Order-Reversal Consistency Check",
          description:
            "When the model chooses between line items it answers twice with the options reversed; if the picks differ, the system refuses rather than trusting either one.",
        },
        {
          title: "Verifier",
          description:
            "Re-reads every cited fact (exists, company-wide, dollars, right period, same value) and recomputes the numbers. In a stress test it rejected 728 of 728 corrupted answers and accepted all 182 correct ones.",
        },
        {
          title: "Refusals with Reasons",
          description:
            "Unknown companies, periods with no figure, impossible values and inconsistent picks are refused and the reason is given — all 77 unanswerable questions in the clean test were refused.",
        },
        {
          title: "Re-checkable Results",
          description:
            "The 792 clean-test questions, their exact answers and the system's answers are committed; one command re-scores them with no GPU and no database.",
        },
        {
          title: "Baselines and GPU Benchmark",
          description:
            "Plain RAG and a stronger BM25 + vector baseline run on the same questions; a benchmark script measures the model server's prefill, decode and parallel throughput.",
        },
      ],
      aiApproach: {
        heading: "A small local model, used only where language is needed.",
        body: [
          "Everything runs on qwen3:8b and nomic-embed-text through Ollama on a free Colab T4 GPU, at temperature 0 — no paid API. On that GPU the server reads prompts at about 1,170 tokens per second and writes about 35 tokens per second, one request at a time, which is why the design keeps model calls to a minimum.",
          "The model's planner output is treated as a suggestion: regular expressions on the wording decide things like “latest” versus “prior” year, and the planner's own flags are ignored where code can do better. In finance, a confident wrong number is the failure to avoid, so the consistency check stays on even though it raises refusals.",
        ],
      },
      evidenceModel: {
        heading: "Every answer cites the fact, the row and the table.",
        intro: "The chain behind each answer:",
        steps: ["XBRL fact", "Table row & title", "Dollar value", "Computed answer", "Verifier pass"],
        note: "The verifier checks that an answer matches its cited facts; it cannot tell that the cited line item is the wrong one. All 7 clean-test misses were exactly that — a wrong line item, such as BlackRock's contract revenue instead of net revenue.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How a question becomes a verified figure.",
          intro: "The table-aware pipeline end to end, from the filing's tags to the answer.",
          sources: ["SEC EDGAR 10-K (inline XBRL)"],
          stages: [
            {
              label: "Fact Store",
              tone: "deterministic",
              items: ["Inline-XBRL parser", "Facts with period, unit, scale, row, table", "One row per distinct figure"],
            },
            {
              label: "Plan",
              tone: "ai",
              items: ["Kind: lookup / change / ratio", "Line items in standard words", "Period"],
            },
            {
              label: "Resolve & Rank",
              tone: "deterministic",
              items: ["Company and dates by code", "Wording rules", "Candidate line items ranked"],
            },
            {
              label: "Choose",
              tone: "ai",
              items: ["Code if one exact label", "Else model pick, asked twice in reverse order"],
            },
            {
              label: "Compute & Verify",
              tone: "deterministic",
              items: ["Dollars, change, margin in code", "Sanity checks", "Cited facts re-read"],
            },
          ],
          boundaryLabel: "AI suggests → code decides and computes",
          businessApplication: ["Answer with cited row", "Refusal with reason", "Evaluation reports"],
          boundaryNote: "The model appears twice, and both times it proposes rather than decides: code resolves the company, the period and the figure, and the verifier has the last word.",
        },
        backend: {
          heading: "Backend Architecture",
          intro: "A layered view of the working system.",
          layers: [
            {
              name: "Interface",
              current: ["Command-line demo and comparison", "Resumable evaluation runs"],
            },
            {
              name: "Table-Aware Pipeline",
              current: ["Planner", "Candidate ranking", "Consistency check", "Calculator", "Verifier"],
            },
            {
              name: "Fact Store",
              current: ["Inline-XBRL parser", "facts and unique_facts tables", "Postgres or SQLite with the same schema"],
              note: "Unit tests run on SQLite; candidate figures for all 105 companies were identical on both stores.",
            },
            {
              name: "Baselines & Measurement",
              current: ["Plain text-chunk RAG (pgvector)", "Stronger BM25 + vector RAG", "Wilson 95% ranges", "GPU benchmark"],
            },
            {
              name: "Model Serving",
              current: ["Ollama on Colab T4", "qwen3:8b, nomic-embed-text", "Embedding cache in Postgres"],
              extensible: ["Larger chat models on the same questions", "Parallel request slots on the server"],
            },
          ],
        },
        dataModel: {
          heading: "Fact Store Data Model",
          note: "the main tables in the Postgres store, simplified.",
          chain: ["Filing", "Fact", "Unique figure", "Candidate", "Answer", "Verifier result"],
          dimensions: ["Period", "Unit & scale"],
          entities: [
            "Filing",
            "Fact",
            "UniqueFact",
            "Concept",
            "Period",
            "Dimensions",
            "TableRow",
            "TableTitle",
            "EmbeddingCache",
            "TextChunk",
            "EvalRun",
            "EvalRow",
          ],
        },
        dataToAi: {
          heading: "From tagged number to answer",
          steps: ["Inline XBRL Tag", "Fact (dollars)", "Ranked Candidates", "Model Choice (if needed)", "Computed Answer", "Verified Answer"],
          highlightRange: [3, 3],
          statement: "Numbers come from the filing's tags through code. The model never writes a number into an answer.",
        },
        trustBoundary: {
          heading: "What the model can and cannot do",
          flow: ["Question", "Model Plan", "Code Candidates", "Model Choice", "Code Compute & Verify"],
          canDo: [
            "Say what kind of question it is and which line items it means",
            "Choose between candidate line items when code cannot decide",
            "Say that none of the candidates fits",
          ],
          cannotDo: [
            "Read or write a number in the answer",
            "Do arithmetic or unit conversion",
            "Override a refusal from the verifier or the sanity checks",
            "Answer when its two choices disagree",
          ],
        },
      },
      reusability: {
        heading: "Designed to generalise, and tested on companies it never saw",
        intro: "The same pipeline answers for any company whose statements are tagged — the clean test used 45 companies never looked at during development.",
        flow: ["Any 10-K with inline XBRL", "Fact Store", "Table-Aware Pipeline", "Verifier", "Answer"],
        configurableAreas: ["Company set", "Question kinds", "Wording rules", "Consistency check on or off", "Model choice", "Scoring tolerance"],
        note: "A set stops being clean the moment anything is tuned on it, so the results are reported in three kinds — tuned, tuned after looking, and clean — and only the clean one is used as the headline.",
      },
      architectureStatus: {
        heading: "What is measured vs. what is next",
        current: [
          "Clean test, 45 companies never used for tuning: 99.1% (785 of 792; 95% range 98–100%), 0 unit errors, 0 answerable questions wrongly refused, median 2.2 seconds",
          "Plain text-chunk RAG on 811 held-out questions: 12% (95% range 10–14%)",
          "Stronger baseline (BM25 + vector, scale notes) on 121 sampled questions: 10%, against 11% plain and 96% table-aware on the same questions (table-aware tuned on them)",
          "Hand-worded questions: 91% (32 of 35)",
          "1.29 million facts from 522 filings — five fiscal years for 105 companies — in Postgres",
        ],
        extensible: [
          "Per-share, segment and breakdown questions",
          "Multi-company comparisons",
          "A question set written by someone else (the generated questions share one template)",
          "Embedding the 312 newly loaded filings for the text baseline",
          "The baseline run on the clean test, for a clean head-to-head",
        ],
      },
      technologies: [
        {
          category: "Data & Storage",
          items: ["Python", "Inline XBRL", "PostgreSQL + pgvector (HNSW)", "SQLite (tests)", "Docker"],
        },
        {
          category: "AI",
          items: ["Ollama", "qwen3:8b", "nomic-embed-text", "Colab T4 GPU"],
        },
        {
          category: "Retrieval & Evaluation",
          items: ["BM25 + vector reciprocal rank fusion", "Wilson confidence intervals", "Order-reversal consistency check", "GPU benchmark (prefill, decode, parallel)"],
        },
      ],
      outcome: {
        heading: "A measured result that anyone can re-score.",
        body: [
          "On questions for 45 companies never used during development, the system answered 785 of 792 correctly, refused all 77 unanswerable questions and made no unit errors. The answers and the scoring rules are committed, and one command re-scores them without a GPU or a database.",
          "The limits are stated with the result: only tagged, company-wide dollar figures; one figure, change or margin per question; questions generated from one template, so the 91% on hand-worded questions is the more cautious guide to messier wording.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "The common way to build financial Q&A is to retrieve text and let a model read the number. That is fast to build and, measured here, right about one time in ten.",
          "This build moves the parts a model is bad at — units, column choice, arithmetic — into code, keeps the model for the parts that need language, and measures the difference honestly on questions it never saw. A better prompt did not close the gap; a different division of labour did.",
        ],
      },
    },
    order: 2,
  },
  {
    slug: "filing-analyst",
    workType: "product",
    title: "Filing Analyst",
    category: "Financial AI",
    tagline: "What changed in the risks, next to what happened to the numbers",
    shortDescription:
      "Joins SEC Risk Diff and Fin Table RAG for 105 companies: a code-only filing brief puts risk-factor changes next to reported figures, and a rules-based router sends each question to the risk data, the figures pipeline, both, or a refusal. Router: 97.8% on held-out questions.",
    longDescription:
      "Filing Analyst answers questions about one company and one year by combining two systems without changing either. Risk questions are answered by code with verbatim quotes and character offsets; figure questions go to the table-aware pipeline; combined questions get both answers side by side, with an explicit note that a risk and a figure are separate evidence, not cause and effect.",
    tags: ["Question Routing", "SEC Filings", "Grounded Answers", "Evaluation"],
    featured: false,
    latest: true,
    status: "in-progress",
    statusLabel: "Open source · combines both",
    githubUrl: "https://github.com/Jayavarshan-code/filing-analyst",
    capabilities: [
      {
        title: "Filing Brief (No Model)",
        description: "New, removed, modified and unchanged risks next to six headline figures, each with its source — the same output every time.",
      },
      {
        title: "Rules-Based Router",
        description: "Names the company, then routes to risks, figures, both or a refusal — 97.8% on the held-out test half.",
      },
      {
        title: "Risk Answers by Code",
        description: "Topic, change and exclusion questions answered with verbatim quotes windowed around the topic word.",
      },
      {
        title: "Honest Refusals",
        description: "Two-company, cross-company and multi-year-range questions are refused with a reason instead of half-answered.",
      },
    ],
    technologies: ["Python", "PostgreSQL", "SEC Risk Diff", "Fin Table RAG", "Rules-based router"],
    caseStudy: {
      heroSubtitle: "One company, one year: what changed in its risk factors, next to what happened to its reported figures.",
      problem: {
        heading: "Risks and numbers live in the same filing, but in different tools.",
        body: [
          "A 10-K says what a company now worries about in its risk factors and what actually happened in its statements. An analyst usually reads them separately — one tool for text, another for numbers — and joins them in their head.",
          "A single chatbot over both is tempting but risky: it blends a risk and a figure into a story (“revenue fell because of the new tariff risk”) that the filing never states, and it answers questions it cannot really support.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Putting the two kinds of evidence side by side saves real reading time, but only if each piece stays traceable and the system does not invent the link between them.",
          "Filing Analyst keeps each answer on the path that can prove it: code for the risk text, the verified table pipeline for the figures, and a refusal for questions neither can answer honestly.",
        ],
      },
      solution: {
        heading: "A brief that needs no model, and a router that knows when to refuse.",
        intro: "Both parts run on the same 105 companies, joined by their SEC identifier:",
        items: [
          "Filing brief — counts of new, removed, modified and unchanged risks, each new risk with a quote and its character range, the most-changed risks with the sentences added",
          "Headline figures — revenue, operating income, net income, cash from operations, total assets and total liabilities for the same two years, each with the fact ids behind it",
          "Router — names the company, then decides from word lists whether the question is about risks, figures, both or neither",
          "Risk answers — by code: which risks are new, removed or modified, or which mention a topic, each with a verbatim quote and offsets",
          "Figure answers — sent to the table-aware pipeline, which reads, computes and verifies the figure or refuses",
          "Combined answers — both side by side, with a note that they are separate evidence",
          "Refusals — for unknown companies, two-company comparisons, cross-company questions and multi-year ranges, each with the reason",
        ],
      },
      architecture: {
        heading: "Route first, then answer on the path that can prove it.",
        intro:
          "The router and the risk answers are pure code. The only model involvement is inside the figures pipeline, where the model plans and sometimes chooses a line item, and code does the rest.",
        flow: ["Question", "Company Resolution", "Rules-Based Router", "Risk Data (code)", "Figures Pipeline", "Side-by-Side Answer"],
        highlightRange: [4, 4],
        note: "A risk-only question never calls a model, so it needs no GPU and gives the same answer every time.",
      },
      capabilitiesHeading: "What it does",
      reusabilityEyebrow: "Extensibility",
      capabilities: [
        {
          title: "Filing Brief (No Model)",
          description:
            "Run on all 105 companies: 101 give a full brief. IBM, U.S. Bancorp and Wells Fargo keep their statements in an exhibit with no tagged data, and Progressive has none of the headline items — for those four the brief shows the risk side and says no figures matched.",
        },
        {
          title: "Rules-Based Router",
          description:
            "Word lists for risks, figures, changes and filler, plus company resolution by name and ticker. Scored on 170 labelled questions split into dev and test halves: 97.8% (89 of 91) on the held-out half.",
        },
        {
          title: "Topic and Change Questions",
          description:
            "“Does Tesla mention tariffs?” finds the risks that mention the topic and says whether each is new; quotes are windowed around the topic word so the evidence shows it.",
        },
        {
          title: "Exclusions",
          description: "“Regulation but not antitrust” keeps the first topic and drops risks about the second.",
        },
        {
          title: "Refusals with Reasons",
          description:
            "Two named companies, cross-company questions and multi-year ranges are refused with a reason, because the data holds one company's two latest filings at a time.",
        },
        {
          title: "Reworded-Risk Fallback",
          description: "When a “what's new” question finds no new risk, the answer shows the most reworded risks instead of an empty reply.",
        },
        {
          title: "Questions and Results in Postgres",
          description: "The labelled question set and stored result files are loaded into their own schema, so evaluations can be queried and compared.",
        },
      ],
      aiApproach: {
        heading: "A router made of word lists, on purpose.",
        body: [
          "The router uses no model. Its job is to send a question to the place that can prove the answer, and a list of words is predictable, fast and testable — a question phrased without any of them is refused rather than guessed.",
          "The router was tuned on the dev half of the question set only; the test half was scored once and its misses were not used for tuning. The same author wrote the router and most questions, so the vocabularies are correlated — a set written by someone else is the fairer next test, and the write-up says so.",
        ],
      },
      evidenceModel: {
        heading: "Two kinds of evidence, never merged into one story.",
        intro: "For a combined question the answer keeps them apart:",
        steps: ["Risk change + verbatim quote", "Figure + XBRL fact id", "Shown side by side", "No causal claim"],
        note: "An audit of 85 real risk questions found 0 quotes missing from the filings; answers with topic problems fell from 25 to 3 after the fixes described above.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How a question reaches the right evidence.",
          intro: "The routing and answering flow over the two underlying projects.",
          sources: ["SEC Risk Diff (risk text)", "Fin Table RAG (tagged figures)"],
          stages: [
            {
              label: "Resolve",
              tone: "deterministic",
              items: ["Company by name or ticker", "Two-company and cross-company checks"],
            },
            {
              label: "Route",
              tone: "deterministic",
              items: ["Risk words", "Figure words", "Change and topic words", "Time-range check"],
            },
            {
              label: "Risk Answer",
              tone: "deterministic",
              items: ["New / removed / modified", "Topic match with exclusions", "Verbatim quote + offsets"],
            },
            {
              label: "Figure Answer",
              tone: "ai",
              items: ["Table-aware pipeline", "Model plans, code computes and verifies"],
            },
          ],
          boundaryLabel: "Code routes and answers risks → figures pipeline with a model planner",
          businessApplication: ["Filing Brief", "ask command", "Router evaluation"],
          boundaryNote: "Everything up to the figures pipeline is code. The figures pipeline uses a model only to plan and choose, inside its own verified design.",
        },
        backend: {
          heading: "Backend Architecture",
          intro: "A thin layer over two existing systems, changing neither.",
          layers: [
            {
              name: "Interface",
              current: ["brief, ask, eval-router and store commands"],
            },
            {
              name: "Routing",
              current: ["Company resolution", "Word lists and regex rules", "Exclusion and refusal rules"],
              note: "57 tests on made-up data; no database or model needed.",
            },
            {
              name: "Risk Path",
              current: ["Reads SEC Risk Diff's Postgres store", "Quote windowing", "Reworded-risk fallback"],
            },
            {
              name: "Figures Path",
              current: ["Calls Fin Table RAG's pipeline", "Fiscal years matched within ten days"],
              extensible: ["End-to-end run of the combined path against the model"],
            },
            {
              name: "Persistence",
              current: ["Labelled questions and results in their own Postgres schema"],
            },
          ],
        },
        dataModel: {
          heading: "Joined Data Model",
          note: "how the two projects' data is joined, simplified.",
          chain: ["Company (CIK)", "Filing pair", "Risk changes", "Headline figures", "Brief / Answer"],
          dimensions: ["Fiscal year", "Question kind"],
          entities: ["Company", "Filing", "Risk", "Alignment", "Fact", "Route", "Answer", "EvalQuestion", "StoredResult"],
        },
        dataToAi: {
          heading: "From question to grounded answer",
          steps: ["Question", "Company", "Route", "Risk Evidence (code)", "Figure Evidence (pipeline)", "Side-by-Side Answer"],
          highlightRange: [4, 4],
          statement: "Each answer stays on the path that can prove it — and the system says so when no path can.",
        },
        trustBoundary: {
          heading: "What the system can and cannot do",
          flow: ["Question", "Router", "Evidence Path", "Answer or Refusal"],
          canDo: [
            "Answer what risks are new, removed or modified, with verbatim quotes",
            "Find risks that mention a topic, with exclusions",
            "Give a reported figure with its source fact, through the verified pipeline",
            "Show risk and figure evidence side by side",
          ],
          cannotDo: [
            "Claim that a risk caused a result",
            "Compare two companies in one answer",
            "Answer about years beyond the two latest filings",
            "Understand a topic by meaning — topic search is word matching",
          ],
        },
      },
      reusability: {
        heading: "A pattern for combining verified systems",
        intro: "Filing Analyst adds a routing layer over two systems that each prove their own answers, instead of merging them into one model.",
        flow: ["Verified System A", "Verified System B", "Router", "Side-by-Side Answer"],
        configurableAreas: ["Word lists", "Company resolution", "Refusal rules", "Brief contents", "Figures shown"],
        note: "Adding a third source — say, earnings-call text — would mean a new path with its own evidence, not a change to the existing two.",
      },
      architectureStatus: {
        heading: "What is built and measured vs. what is next",
        current: [
          "Code-only filing brief for 105 companies; 101 with full figures",
          "Rules-based router: 97.8% (89 of 91; 95% range 92.3–99.4%) on the held-out test half, from 89.0% before broadening",
          "Risk answers by code with verbatim quotes, topic windows, exclusions and refusals",
          "Audit of 85 real risk questions: 0 quotes missing from the filings",
          "57 tests; questions and results stored in Postgres",
        ],
        extensible: [
          "End-to-end run of the combined risk-and-figure path against the model",
          "A question set written by someone other than the router's author",
          "Meaning-based topic search using the existing embeddings",
          "More than the two latest filings per company",
        ],
      },
      technologies: [
        {
          category: "Core",
          items: ["Python", "Rules-based router", "PostgreSQL"],
        },
        {
          category: "Built On",
          items: ["SEC Risk Diff", "Fin Table RAG", "Ollama qwen3:8b (figures path only)"],
        },
        {
          category: "Evaluation",
          items: ["Dev / test split by hash", "Wilson confidence intervals", "pytest (57 tests)"],
        },
      ],
      outcome: {
        heading: "A combined assistant that knows its limits.",
        body: [
          "Filing Analyst gives a deterministic brief for 101 of 105 companies and routes questions with 97.8% accuracy on held-out questions. Risk answers need no model and no GPU, and every quote in an audit of 85 real questions was found in the filing.",
          "Routing accuracy is not answer accuracy, the router's author also wrote most test questions, and the combined path's figure side has not yet been run end to end against the model. Those limits are stated in the project, not left for a reader to find.",
        ],
      },
      reflection: {
        heading: "What this project is really about",
        body: [
          "The easy way to combine two systems is to put one model on top of both. It answers everything, including questions the data cannot support, and it is very good at inventing a link between a risk and a number.",
          "This build keeps the systems separate and adds the smallest possible layer: a router that sends each question to the path that can prove it, and refuses when none can. The interesting engineering was not making it answer more — it was making it decline in the right places.",
        ],
      },
    },
    order: 3,
  },
  {
    slug: "finance-operations-intelligence",
    workType: "product",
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
    order: 4,
  },
  {
    slug: "intelligent-business-workflow-automation",
    workType: "workflow",
    title: "Intelligent Document Processing",
    category: "Workflow",
    tagline: "AI + Document Intelligence + Controlled Automation",
    shortDescription:
      "A production-oriented AI workflow engine that reads business documents, resolves them against real business records, validates them deterministically, and either routes them automatically or escalates to a human — reference-implemented as autonomous invoice, quotation and vendor-onboarding intake.",
    longDescription:
      "Intelligent Document Processing transforms unstructured business documents into validated decisions and controlled actions. A vision-capable AI model classifies and extracts each document; everything after that — matching it to the right purchase order or vendor record, verifying it, deciding whether it's safe to process automatically — is deterministic code with no model in the loop. Ambiguous cases are never guessed at; they're escalated to a human with full evidence attached.",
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
          "Intelligent Document Processing is built to close that gap without removing the safety checks a manual process would apply — automating the confident cases and escalating the rest, rather than forcing every document through the same shortcut.",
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
          "Intelligent Document Processing runs as its own deployed service with a real database, a real autonomous processing loop, and a real human review path — it's presented as a working reference implementation of one workflow (Autonomous Invoice Operations), not a finished product covering every document-heavy business process.",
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
    order: 5,
  },
  {
    slug: "agentic-contract-lifecycle-management",
    workType: "product",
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
    order: 6,
  },
  {
    slug: "fiscalogix-ai",
    workType: "product",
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
    order: 7,
  },
  {
    slug: "counselos-procurement-cloud",
    workType: "product",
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
    order: 8,
  },
  {
    slug: "reconciliation-exception-resolution",
    workType: "workflow",
    title: "Reconciliation & Exception Resolution",
    category: "Workflow",
    tagline: "Automated transaction matching, exception handling and audit trail",
    shortDescription:
      "A reconciliation workflow designed to automatically match transactions against bank, invoice, payment and ERP records, classify what doesn't match as a specific exception type, and route it to a human reviewer with full matching evidence — a design case study, not a deployed system.",
    longDescription:
      "Reconciliation & Exception Resolution is architected around one deterministic idea: match the obvious cases automatically, using explainable rules — exact reference, amount tolerance, date tolerance, duplicate detection — and route everything else to an exception queue with the evidence a human needs to resolve it and an audit trail of the decision. The reference scope is intentionally narrow; fuzzy and many-to-many matching are designed as extension points, not claimed as built.",
    tags: ["Concept", "Financial Controls", "Reconciliation", "Exception Management"],
    featured: false,
    status: "concept",
    statusLabel: "Portfolio concept — architecture & design case study",
    capabilities: [
      {
        title: "Deterministic Matching Engine",
        description: "Exact reference, amount-tolerance and date-tolerance matching, designed to auto-clear only the confident cases.",
      },
      {
        title: "Exception Classification",
        description: "Six exception types — amount mismatch, missing reference, duplicate, unknown counterparty, partial payment, date mismatch.",
      },
      {
        title: "Evidence-Backed Human Review",
        description: "A reviewer can inspect source records, see matching evidence, and approve, reject or manually associate a match.",
      },
      {
        title: "Full Audit Trail",
        description: "Every matching attempt, rule, evidence, reviewer, decision and resolution designed to be recorded.",
      },
    ],
    technologies: ["PostgreSQL (matching + audit store)", "Deterministic matching engine (reference design)", "Reviewer console (reference design)"],
    caseStudy: {
      heroSubtitle: "Automate the obvious matches. Surface the exceptions. Keep financial control with humans.",
      problem: {
        heading: "Reconciliation breaks down exactly where judgment is needed most.",
        body: [
          "Finance teams reconcile transactions across bank statements, invoices, payments, ERP records and purchase records — and it gets difficult wherever amounts differ, dates differ, references go missing, one payment covers multiple invoices, several transactions map to one business record, or duplicates slip in.",
          "Most of that volume is actually straightforward — exact matches on reference, amount and date. The cost sits in the remainder: exceptions that need a human to look at evidence and decide what actually happened, which is exactly the part a spreadsheet-driven process handles least consistently.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Every hour spent manually re-confirming an obvious match is an hour not spent on the transactions that are genuinely ambiguous — and a reconciliation process that lives in spreadsheets is only as reliable as whoever last touched it, with no consistent record of why a match was accepted.",
          "A workflow that automates the confident matches deterministically and routes everything else to a human with evidence attached keeps financial control with people, while removing the repetitive part of the job and leaving a trail behind every decision.",
        ],
      },
      solution: {
        heading: "Match the obvious cases automatically. Queue the rest with evidence.",
        intro: "Designed as a reference architecture with a deliberately minimal first-scope implementation, not a full reconciliation platform:",
        items: [
          "Normalization — source records from different systems (bank, invoice, payment, ERP, purchase) are normalized into one comparable transaction shape before matching begins",
          "Reference / entity resolution — counterparties and references are resolved against known business records",
          "Matching engine — reference scope: exact reference matching, amount tolerance, date tolerance",
          "Duplicate detection — a transaction that appears to already have a match or record is flagged instead of reprocessed",
          "Match classification — every candidate is classified as matched (auto-clear) or exception; nothing sits ambiguous",
          "Exception queue — amount mismatch, missing reference, duplicate transaction, unknown counterparty, partial payment and date mismatch each carry their own type and evidence",
          "Human review — a reviewer inspects source records and matching evidence, approves or rejects a proposed match, manually associates records, and records a resolution reason",
          "Audit trail — every matching attempt, rule used, evidence, reviewer, decision, timestamp and resolution designed to be recorded",
        ],
      },
      architecture: {
        heading: "Deterministic matching first. AI never produces the financial result.",
        intro:
          "Reconciliation has to be explainable, so the matching engine is designed as deterministic rule evaluation — never a probabilistic or LLM-based match. If introduced later, AI is scoped to assisting ambiguous counterparty or text resolution upstream of matching — never to deciding the match itself.",
        flow: ["Data Sources", "Normalization", "Reference / Entity Resolution", "Matching Engine", "Match Classification", "Auto-Clear / Exception Queue"],
        highlightRange: [6, 6],
        note: "Nothing in this flow is designed to be AI-driven. Matching stays deterministic and explainable end to end — the design intentionally keeps AI, if ever introduced, out of the financial result itself.",
      },
      capabilities: [
        {
          title: "Deterministic Matching Engine",
          description: "Exact reference, amount-tolerance and date-tolerance matching — designed to auto-clear only the cases that are actually unambiguous.",
        },
        {
          title: "Duplicate Detection",
          description: "A transaction that already appears matched or recorded is flagged rather than silently reprocessed.",
        },
        {
          title: "Six Exception Types",
          description: "Amount mismatch, missing reference, duplicate transaction, unknown counterparty, partial payment and date mismatch — each classified and routed with its own evidence.",
        },
        {
          title: "Evidence-First Human Review",
          description: "A reviewer sees the same matching evidence the engine used before approving, rejecting or manually associating a record.",
        },
        {
          title: "Configurable Tolerances",
          description: "Amount and date tolerances are designed as per-client configuration, not fixed thresholds.",
        },
        {
          title: "Full Audit Trail",
          description: "Matching attempt, rule, evidence, reviewer, decision, timestamp and resolution — every step designed to be recorded, not just the final outcome.",
        },
      ],
      aiApproach: {
        heading: "Deterministic by default. AI stays out of the financial result.",
        body: [
          "Financial reconciliation has to be explainable to an auditor, so the reference design keeps every matching decision — exact reference, amount tolerance, date tolerance, duplicate detection — as deterministic rule evaluation with no model in the loop.",
          "The one place AI is scoped for a possible future extension is ambiguous counterparty or reference-text resolution upstream of matching — helping normalize a messy description into a known counterparty, for example — never producing the match or the financial outcome itself. That extension is explicitly not part of the reference implementation described here.",
        ],
      },
      evidenceModel: {
        heading: "Every match — and every exception — carries its evidence.",
        intro: "Each item a reviewer sees follows the same chain:",
        steps: ["Match Attempt", "Rule Applied", "Evidence", "Reviewer Decision", "Resolution"],
        note: "This is the same chain the audit trail is designed to persist — a reviewer decision without a recorded rule and evidence isn't considered a complete resolution.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How a transaction becomes a cleared match or a routed exception.",
          intro: "The reference architecture behind the matching pipeline — designed end to end as deterministic rule evaluation, with no AI stage in the reference scope.",
          sources: ["Bank Statements", "Invoices", "Payments", "ERP Transactions", "Purchase Records"],
          stages: [
            { label: "Normalization", tone: "deterministic", items: ["Common transaction shape", "Currency & date normalization"] },
            { label: "Reference / Entity Resolution", tone: "deterministic", items: ["Counterparty resolution", "Reference lookup"] },
            { label: "Matching Engine", tone: "deterministic", items: ["Exact reference match", "Amount tolerance", "Date tolerance", "Duplicate check"] },
            { label: "Match Classification", tone: "deterministic", items: ["Matched → auto-clear", "Unmatched → exception"] },
            {
              label: "Exception Queue",
              tone: "deterministic",
              items: ["Amount mismatch", "Missing reference", "Duplicate", "Unknown counterparty", "Partial payment", "Date mismatch"],
            },
            { label: "Human Review & Resolution", tone: "deterministic", items: ["Approve / reject match", "Manual association", "Resolution reason"] },
          ],
          businessApplication: ["Reconciliation Console", "Exception Queue", "Audit Trail"],
          boundaryNote:
            "Every stage in this pipeline is designed as deterministic rule evaluation — there is no AI stage in the reference scope, and none of this is described as a live, running service.",
        },
        backend: {
          heading: "Reference Backend Architecture",
          intro: "A layered reference design for how the workflow would be structured if built — not a description of a deployed service.",
          layers: [
            { name: "Presentation", current: ["Reconciliation console (reviewer UI)", "Exception queue view"] },
            {
              name: "Application / API",
              current: ["Matching request / result API", "Reviewer decision API"],
              note: "Designed as the boundary between the matching engine and a reviewer console — not an implemented service.",
            },
            {
              name: "Matching Engine",
              current: ["Exact reference matching", "Amount tolerance matching", "Date tolerance matching", "Duplicate detection"],
              extensible: ["Fuzzy reference matching", "Vendor / customer matching", "One-to-many matching", "Many-to-one matching", "Partial-payment resolution"],
              note: "Reference scope is intentionally narrow — the extension points are designed, not built.",
            },
            { name: "Persistence & Audit", current: ["Transaction / match / exception store", "Per-decision audit log"] },
          ],
          implementedLabel: "Reference design",
          extensionLabel: "Designed extension",
        },
        dataModel: {
          heading: "Conceptual Data Model",
          note: "A conceptual model of how the workflow would reason about transactions and matches — a design artifact, not a claim about an existing database schema.",
          chain: ["Transaction", "SourceRecord", "MatchCandidate", "MatchResult", "Exception", "Resolution", "AuditEvent"],
          dimensions: ["SourceSystem", "Period"],
          entities: ["Transaction", "SourceRecord", "Invoice", "Payment", "MatchCandidate", "MatchResult", "Exception", "Resolution", "AuditEvent"],
        },
        dataToAi: {
          heading: "Deterministic Decision Path",
          steps: ["Source Records", "Normalize", "Match (deterministic)", "Classify", "Auto-Clear / Exception", "Human Resolution"],
          statement: "Deterministic rule evaluation is the source of the financial match. Nothing in the reference design lets a model decide what counts as a match.",
        },
        trustBoundary: {
          heading: "What the Workflow Can and Cannot Do",
          flow: ["Match Attempt", "Rule / Tolerance Check", "Auto-Clear or Exception", "Human Decision", "Audit Log"],
          canDo: [
            "Auto-clear a transaction when it matches on exact reference within amount and date tolerance",
            "Flag a duplicate before it's reprocessed",
            "Classify an unmatched transaction into one of six exception types with evidence attached",
            "Present a reviewer with the same evidence the engine used to attempt the match",
          ],
          cannotDo: [
            "Clear a transaction that doesn't meet the matching rule and tolerance",
            "Resolve an exception on its own — every exception requires a human decision",
            "Perform fuzzy, one-to-many or many-to-one matching in the reference scope",
            "Silently drop a duplicate or unmatched transaction — everything is queued or logged",
          ],
        },
      },
      reusability: {
        heading: "Designed to Be Configured Per Client",
        intro: "The matching engine is designed so rules and tolerances are configuration, not code changes, for a new client's reconciliation process.",
        flow: ["Core Matching Engine", "Client Tolerances", "Client Source Mappings", "Client Exception Routing", "Client Reconciliation Workflow"],
        configurableAreas: ["Amount tolerance", "Date tolerance", "Source system mappings", "Exception routing rules", "Reviewer roles"],
        note: "This reusability model is a design intention, not a demonstrated multi-client deployment — no client configuration has actually been exercised yet.",
      },
      architectureStatus: {
        heading: "Reference implementation scope vs. designed extensions",
        current: [
          "A deterministic matching pipeline design: normalization → reference resolution → matching → classification → exception queue → human review → audit",
          "Reference matching scope: exact reference, amount tolerance, date tolerance, duplicate detection",
          "Six defined exception types, each carrying its own evidence",
          "A designed audit-trail shape: matching attempt, rule, evidence, reviewer, decision, timestamp, resolution",
        ],
        extensible: [
          "Fuzzy reference matching — designed for future extension, not implemented",
          "Vendor / customer matching beyond exact reference — designed for future extension, not implemented",
          "One-to-many and many-to-one matching (e.g. one payment covering multiple invoices) — designed for future extension, not implemented",
          "AI-assisted ambiguous counterparty resolution upstream of matching — a possible future extension, not part of the reference scope",
          "A live reviewer console and API — currently a design artifact, not a running service",
        ],
        currentLabel: "Reference implementation scope",
        extensibleLabel: "Designed for future extension — not implemented",
      },
      technologies: [
        {
          category: "Reference Architecture / Intended Stack",
          items: ["PostgreSQL (transaction, match & audit store)", "Deterministic rule engine (application-layer)", "REST API boundary (reviewer console ↔ matching engine)"],
        },
      ],
      outcome: {
        heading: "A design case study, not a deployed reconciliation platform.",
        body: [
          "Reconciliation & Exception Resolution is presented as an architecture and design case study: a deliberately minimal, deterministic matching scope (exact reference, amount tolerance, date tolerance, duplicate detection), a defined exception taxonomy, and an audit-trail shape — none of it claimed as a live, deployed system.",
          "What's demonstrated here is the design discipline: prefer explainable, deterministic matching over probabilistic guessing for anything touching financial reconciliation, and route everything the rules can't confidently clear to a human with evidence, not a bare flag.",
        ],
      },
      reflection: {
        heading: "What this case study is really about",
        body: [
          "It would be easy to design a matching engine that tries to resolve everything automatically, including the ambiguous cases, by scoring a “best guess” match. That's also the version that quietly clears something a human would have caught.",
          "This design takes the narrower path on purpose: the reference matching scope covers only what's genuinely unambiguous, and everything else — six distinct exception types, each with its own evidence — is designed to reach a human, not get automated away. That boundary is the part of this design worth defending, even before a line of it is built.",
        ],
      },
    },
    order: 9,
  },
  {
    slug: "request-approval-automation",
    workType: "workflow",
    title: "Request & Approval Automation",
    category: "Workflow",
    tagline: "Configurable policy-driven approval routing with SLA and audit",
    shortDescription:
      "A configurable business request workflow designed to validate requests, resolve who needs to approve them, enforce policy, and route decisions with full auditability — a design case study, not a deployed approval engine.",
    longDescription:
      "Request & Approval Automation is architected as a reusable policy engine: given a request type, amount and department, it's designed to resolve the correct approver sequence, route for sign-off, apply SLA reminders and escalation when approval stalls, and execute the resulting action — while the human decision itself always stays with the approver, never the system.",
    tags: ["Concept", "Workflow Orchestration", "Approval Routing", "Policy Automation"],
    featured: false,
    status: "concept",
    statusLabel: "Portfolio concept — architecture & design case study",
    capabilities: [
      {
        title: "Policy-Driven Approver Resolution",
        description: "Designed to resolve who approves a request from conditions, thresholds, departments and roles — not a hardcoded chain.",
      },
      {
        title: "Sequential & Parallel Routing",
        description: "Approval sequences designed to support both single-approver chains and multi-approver parallel sign-off.",
      },
      {
        title: "SLA & Escalation",
        description: "Pending approvals designed to trigger a reminder, then an escalation to a higher-level approver, on a configurable timer.",
      },
      {
        title: "Full Audit Trail",
        description: "Every request, policy evaluation, approver decision and escalation designed to be recorded.",
      },
    ],
    technologies: ["PostgreSQL (workflow & audit store)", "Policy/rule engine (reference design)", "Notification dispatch (reference design)"],
    caseStudy: {
      heroSubtitle: "Turn manual approval chains into configurable, auditable workflows.",
      problem: {
        heading: "The hard part isn't sending an approval email. It's knowing who should approve, and what happens next.",
        body: [
          "Organizations run countless approval processes — purchase requests, access requests, expense requests, vendor requests, internal service requests — and the real difficulty isn't notifying someone, it's reliably determining who should approve, what policy applies, what happens if it's rejected, what happens if it's delayed, and what action should fire once it's approved.",
          "Ad hoc approval chains built from email and spreadsheets get these questions right by convention until the day they don't — a request routes to the wrong approver, a rejection isn't communicated, or a stalled approval sits for weeks with nobody escalating it.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "An approval process without a policy engine behind it works fine until the organization changes — a new threshold, a new department, a new approver — and every one of those changes means finding and updating every place the old rule was hardcoded.",
          "A configurable policy engine turns that maintenance burden into a data change, not a process rewrite, while giving every request the same enforced SLA, escalation path and audit trail regardless of who submitted it.",
        ],
      },
      solution: {
        heading: "Validate the request. Resolve the policy. Route the decision. Record everything.",
        intro: "Designed as a reusable workflow engine, not a single hardcoded approval chain:",
        items: [
          "Validation — an incoming request is checked for completeness before it enters the workflow",
          "Request classification — the request type determines which policy applies",
          "Policy evaluation — conditions, thresholds, departments and roles are evaluated to determine the required approval path",
          "Approver resolution — the specific approver(s) for this request are resolved from the policy, not hardcoded",
          "Approval routing — sequential or parallel routing, depending on the policy",
          "Decision handling — approved requests execute their action and update state; rejected requests notify the requester with a reason",
          "SLA & escalation — a pending approval triggers a reminder, then escalates to a higher-level approver if it's still unresolved",
          "Audit — every request, policy evaluation, approver decision, escalation and outcome is designed to be recorded",
        ],
      },
      architecture: {
        heading: "The system routes and enforces policy. A human makes the decision.",
        intro:
          "Nothing in this design approves a request automatically. The workflow's job is to resolve the correct policy and approver, route the decision, apply SLA and escalation, and execute the outcome — the approval decision itself always belongs to a human.",
        flow: ["Request Submitted", "Validation & Classification", "Policy Evaluation", "Approver Resolution & Routing", "Human Approval Decision", "Execute Action & Audit"],
        highlightRange: [6, 6],
        note: "This is a policy and routing engine, not an approval authority — every “Approved” or “Rejected” outcome in this design comes from a human decision, never the system.",
      },
      capabilities: [
        {
          title: "Policy Evaluation Engine",
          description: "Conditions, thresholds, departments and roles are designed to be evaluated per request — not hardcoded per request type.",
        },
        {
          title: "Dynamic Approver Resolution",
          description: "The correct approver(s) are resolved from policy at request time, supporting sequential and parallel routing.",
        },
        {
          title: "SLA & Escalation",
          description: "A pending approval is designed to trigger a reminder, then escalate to a higher-level approver on a configurable timer.",
        },
        {
          title: "Six Approval States",
          description: "Pending, Approved, Rejected, Cancelled, Expired and Escalated — every request has an explicit, auditable state.",
        },
        {
          title: "Post-Approval Action Execution",
          description: "An approved request is designed to trigger its configured action and update state automatically; only the decision itself requires a human.",
        },
        {
          title: "Full Audit Trail",
          description: "Every policy evaluation, approver decision and escalation designed to be recorded against the request.",
        },
      ],
      aiApproach: {
        heading: "This is a policy engine, not an AI decision-maker.",
        body: [
          "There's no AI in the reference design for this workflow. Approver resolution, policy evaluation and escalation are all designed as deterministic rule evaluation against configured conditions, thresholds and roles — not model inference.",
          "The only place AI could reasonably assist in a future extension is classifying an unstructured request (e.g. a free-text description) into a known request type before policy evaluation begins — clearly out of scope for the reference design described here, and never a substitute for the approval decision itself.",
        ],
      },
      evidenceModel: {
        heading: "Every approval decision carries its policy trail.",
        intro: "Each request is designed to carry the same chain from submission to resolution:",
        steps: ["Request", "Policy Evaluated", "Approver Resolved", "Decision", "Action & Audit"],
        note: "A decision without a recorded policy evaluation and approver resolution isn't considered complete in this design — the audit trail is meant to explain why a specific person was asked to approve, not just what they decided.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How a request becomes an executed, audited decision.",
          intro: "The reference architecture behind the workflow engine — deterministic policy evaluation and routing, with the approval decision itself always held by a human.",
          sources: ["Purchase Requests", "Access Requests", "Expense Requests", "Vendor Requests", "Internal Service Requests"],
          sourcesLabel: "Request types",
          stages: [
            { label: "Validation", tone: "deterministic", items: ["Completeness check", "Request classification"] },
            { label: "Policy Evaluation", tone: "deterministic", items: ["Conditions", "Thresholds", "Department & role rules"] },
            { label: "Approver Resolution", tone: "deterministic", items: ["Sequential routing", "Parallel routing"] },
            { label: "Approval Routing", tone: "deterministic", items: ["Pending", "Reminder", "Escalation"] },
            { label: "Human Decision", tone: "deterministic", items: ["Approved", "Rejected"] },
            { label: "Execution & Audit", tone: "deterministic", items: ["Execute action", "Update state", "Notify requester", "Audit log"] },
          ],
          businessApplication: ["Approval Console", "Requester Portal", "Audit Trail"],
          boundaryNote:
            "Every stage here is designed as deterministic policy evaluation — there is no AI stage in the reference scope, and this describes a design, not a running service.",
        },
        backend: {
          heading: "Reference Backend Architecture",
          intro: "A layered reference design for how the workflow engine would be structured if built.",
          layers: [
            { name: "Presentation", current: ["Requester portal", "Approver console"] },
            {
              name: "Application / API",
              current: ["Request submission API", "Approval decision API"],
              note: "The designed boundary between requesters, approvers and the policy engine — not an implemented service.",
            },
            {
              name: "Policy & Routing Engine",
              current: ["Condition evaluation", "Threshold evaluation", "Sequential & parallel routing", "SLA timers & escalation"],
              note: "Deterministic rule evaluation throughout — no model inference in the reference scope.",
            },
            { name: "Persistence & Audit", current: ["Request / workflow instance store", "Per-decision audit log"] },
          ],
          implementedLabel: "Reference design",
          extensionLabel: "Designed extension",
        },
        dataModel: {
          heading: "Conceptual Data Model",
          note: "A conceptual model of how the engine would reason about requests and approvals — a design artifact, not a claim about an existing schema.",
          chain: ["Request", "WorkflowDefinition", "WorkflowInstance", "ApprovalRule", "Approver", "ApprovalDecision", "AuditEvent"],
          dimensions: ["Department", "RequestType"],
          entities: [
            "Request",
            "RequestType",
            "WorkflowDefinition",
            "WorkflowInstance",
            "WorkflowStep",
            "ApprovalRule",
            "Approver",
            "ApprovalDecision",
            "Escalation",
            "Notification",
            "AuditEvent",
          ],
        },
        dataToAi: {
          heading: "Policy-Driven Decision Path",
          steps: ["Request", "Policy Evaluation (deterministic)", "Approver Resolution", "Human Decision", "Executed Action"],
          statement: "Policy evaluation and routing are deterministic. The approval decision itself is never automated in this design.",
        },
        trustBoundary: {
          heading: "What the Workflow Can and Cannot Do",
          flow: ["Request", "Policy Check", "Approver Resolution", "Human Decision", "Audit Log"],
          canDo: [
            "Resolve the correct approver(s) for a request from configured policy",
            "Route a request sequentially or in parallel across multiple approvers",
            "Send a reminder and escalate a stalled approval on a configurable SLA timer",
            "Execute the configured post-approval action once a human approves",
          ],
          cannotDo: [
            "Approve or reject a request on its own — every decision requires a human",
            "Bypass a configured policy, threshold or approver sequence",
            "Skip the SLA/escalation path for a request that's stalled",
            "Execute the post-approval action before a human decision is recorded",
          ],
        },
      },
      reusability: {
        heading: "Designed as a Reusable Workflow Engine",
        intro: "A future client should be able to configure a new approval process without rewriting the engine.",
        flow: ["Core Policy Engine", "Client Trigger & Conditions", "Client Approvers & Sequence", "Client SLA & Escalation", "Client Post-Approval Action"],
        configurableAreas: ["Trigger", "Conditions", "Approvers", "Approval sequence", "SLA", "Escalation", "Post-approval action"],
        note: "This reusability model is a design intention. No second client configuration has actually been exercised — it describes how the engine is architected to be configured, not a demonstrated multi-tenant deployment.",
      },
      architectureStatus: {
        heading: "Reference implementation scope vs. designed extensions",
        current: [
          "A policy evaluation and routing design: validation → classification → policy evaluation → approver resolution → routing → human decision → execution → audit",
          "Designed support for conditions, thresholds, departments, roles, sequential and parallel approval sequences",
          "Six defined approval states: Pending, Approved, Rejected, Cancelled, Expired, Escalated",
          "A designed SLA/escalation path: reminder → escalation → higher-level approver",
        ],
        extensible: [
          "AI-assisted classification of unstructured/free-text requests into a request type — a possible future extension, not part of the reference scope",
          "A live approver console and notification dispatch — currently a design artifact, not a running service",
          "Multi-step conditional policies beyond the illustrative threshold example shown here — designed as configuration, not yet exercised",
        ],
        currentLabel: "Reference implementation scope",
        extensibleLabel: "Designed for future extension — not implemented",
      },
      technologies: [
        {
          category: "Reference Architecture / Intended Stack",
          items: ["PostgreSQL (workflow & audit store)", "Policy/rule engine (application-layer)", "Notification dispatch (reference design)"],
        },
      ],
      outcome: {
        heading: "A design case study for a reusable approval engine, not a deployed one.",
        body: [
          "Request & Approval Automation is presented as an architecture and design case study: a policy engine capable of resolving approvers dynamically, routing sequentially or in parallel, and enforcing SLA and escalation — described at the level of design, not claimed as a live, deployed system.",
          "The illustrative threshold example used throughout (manager → manager + finance → manager + finance + director) is exactly that — an illustrative approval policy, not a real client's policy — showing how the engine is designed to be configured, not what any specific organization actually uses.",
        ],
      },
      reflection: {
        heading: "What this case study is really about",
        body: [
          "It would be simpler to design a single hardcoded approval chain for one process. That's also the version that breaks the moment a client's org chart, thresholds, or process changes.",
          "This design keeps the approval decision itself with a human at every step, while treating everything else — who should approve, what policy applies, what happens when it stalls — as configuration the engine resolves. That separation, architected before a line of it is built, is the part worth defending.",
        ],
      },
    },
    order: 10,
  },
  {
    slug: "data-quality-schema-intelligence",
    workType: "workflow",
    title: "Data Quality & Schema Intelligence",
    category: "Workflow",
    tagline: "Schema drift detection, data validation and quarantine workflow",
    shortDescription:
      "A data-quality workflow designed to detect invalid records, schema changes and downstream-impacting data issues — quarantining what fails validation instead of letting it silently propagate — a design case study, not a deployed data-quality platform.",
    longDescription:
      "Data Quality & Schema Intelligence is architected around a schema-diff-and-quarantine pattern: incoming data is compared against an expected schema, classified as ALLOW / WARN / BLOCK based on the type of change, and validated against a defined set of data-quality rules; anything that fails is isolated in a traceable quarantine rather than silently dropped or allowed through, with a designed remediation and reprocess path back to validation.",
    tags: ["Concept", "Data Engineering", "Data Quality", "Schema Drift Detection"],
    featured: false,
    status: "concept",
    statusLabel: "Portfolio concept — architecture & design case study",
    capabilities: [
      {
        title: "Schema Diff & Impact Analysis",
        description: "Incoming schema compared against expected schema, classified as ALLOW / WARN / BLOCK by change type.",
      },
      {
        title: "Data Quality Rule Engine",
        description: "Completeness, uniqueness, validity, consistency, referential integrity, range and business-rule checks, designed as configurable rules.",
      },
      {
        title: "Quarantine, Not Silent Drop",
        description: "Invalid records are identified, isolated, classified and kept reprocessable — never silently discarded.",
      },
      {
        title: "Pipeline Observability",
        description: "Records processed, records rejected, rule failures and schema changes designed to be visible per run.",
      },
    ],
    technologies: ["PostgreSQL (quarantine & audit store)", "Schema comparison engine (reference design)", "Rule-based validation engine (reference design)"],
    caseStudy: {
      heroSubtitle: "Catch bad data and schema changes before they become downstream business problems.",
      problem: {
        heading: "Pipelines don't usually fail loudly. They fail by quietly accepting bad data.",
        body: [
          "Enterprise data pipelines break when incoming data changes unexpectedly — a new column, a removed column, a renamed column, a datatype change, a spike in nulls, duplicate records, invalid values, or a broken business rule — and by the time anyone notices, the bad data has often already propagated into downstream reports or systems.",
          "The problem isn't usually a total pipeline failure; it's a pipeline that keeps running and keeps ingesting data that no longer means what the downstream systems assume it means.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "A schema change or a data-quality issue that isn't caught at ingestion becomes a downstream investigation later — a wrong report, a broken join, a business rule silently violated — that costs far more to trace back than it would have cost to catch at the source.",
          "Catching it at the boundary, and quarantining rather than either blocking everything or silently letting it through, keeps a pipeline both safe and recoverable.",
        ],
      },
      solution: {
        heading: "Diff the schema. Validate the data. Quarantine what fails — never drop it silently.",
        intro: "Designed as a focused workflow demonstrating the architecture, not a claim of a complete enterprise data-quality platform:",
        items: [
          "Ingestion — incoming data is received from a source and prepared for schema detection",
          "Schema detection — the incoming schema is inferred from the batch",
          "Schema comparison — the incoming schema is diffed against the expected schema: added column, removed column, renamed column, datatype change",
          "Impact analysis — each schema change is classified ALLOW / WARN / BLOCK based on its designed severity",
          "Data quality validation — completeness, uniqueness, validity, consistency, referential integrity, range and business-rule checks run against records that pass the schema gate",
          "Quarantine — invalid records are identified, isolated, classified and kept traceable and reprocessable, never silently dropped",
          "Root cause & remediation — a quarantined batch is designed to support root-cause tagging and remediation before reprocessing",
          "Reprocess & validate — remediated data re-enters the same validation path rather than a special-cased shortcut",
        ],
      },
      architecture: {
        heading: "Schema and data-quality checks are deterministic gates, not AI judgment calls.",
        intro:
          "Every classification in this design — ALLOW/WARN/BLOCK, valid/invalid — comes from deterministic rule evaluation against an expected schema and a defined rule set, not a model's interpretation of the data.",
        flow: ["Source", "Ingestion", "Schema Detection & Comparison", "Data Quality Validation", "Valid / Quarantine", "Remediation & Reprocess"],
        highlightRange: [6, 6],
        note: "This is a rules-and-schema-diff design, not a model-driven one — nothing here is designed to infer whether data is valid; it's designed to check it against explicit, versioned rules.",
      },
      capabilities: [
        {
          title: "Schema Diff Engine",
          description: "Compares incoming schema against expected schema and classifies added, removed, renamed and datatype-changed columns.",
        },
        {
          title: "ALLOW / WARN / BLOCK Impact Analysis",
          description: "Each schema change is classified by designed severity rather than treated uniformly.",
        },
        {
          title: "Data Quality Rule Set",
          description: "Completeness, uniqueness, validity, consistency, referential integrity, range and business-rule validation, designed as configurable rules.",
        },
        {
          title: "Quarantine, Not Silent Drop",
          description: "Invalid records are isolated, classified and kept reprocessable — designed so nothing disappears without a trace.",
        },
        {
          title: "Root Cause & Remediation Path",
          description: "A quarantined batch is designed to carry enough context to diagnose why it failed before reprocessing.",
        },
        {
          title: "Pipeline Observability",
          description: "Records processed, records rejected, rule failures, schema changes and processing time — designed as per-run visibility.",
        },
      ],
      aiApproach: {
        heading: "This is a rules-and-schema-diff design. There's no AI in the reference scope.",
        body: [
          "Every check in this design — the schema diff, the ALLOW/WARN/BLOCK classification, every data-quality rule — is deterministic rule evaluation, not model inference. That's a deliberate choice: whether a schema change is safe and whether a record is valid both need to be explainable and consistent, not probabilistic.",
          "A plausible future extension would be an AI-assisted pass over quarantined records to suggest a likely root cause to a data engineer — clearly out of scope for the reference design here, and never something that would decide whether a record passes validation.",
        ],
      },
      evidenceModel: {
        heading: "Every quarantined record carries why it failed.",
        intro: "Each item in the quarantine is designed to carry the same chain:",
        steps: ["Record", "Rule Failed", "Evidence", "Classification", "Remediation"],
        note: "A quarantined record without a recorded rule and evidence isn't considered actionable in this design — the point of quarantine is that a data engineer can look at exactly why something failed, not just that it did.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How incoming data becomes validated, or quarantined and traceable.",
          intro: "The reference architecture behind the schema-diff-and-validation pipeline.",
          sources: ["CSV", "JSON", "API Payload", "Database Extract"],
          sourcesLabel: "Supported input formats (design targets)",
          stages: [
            { label: "Ingestion", tone: "deterministic", items: ["Batch intake", "Schema detection"] },
            { label: "Schema Comparison", tone: "deterministic", items: ["Added / removed / renamed column", "Datatype change"] },
            { label: "Impact Analysis", tone: "deterministic", items: ["ALLOW", "WARN", "BLOCK"] },
            {
              label: "Data Quality Validation",
              tone: "deterministic",
              items: ["Completeness", "Uniqueness", "Validity", "Consistency", "Referential integrity", "Range", "Business rules"],
            },
            { label: "Valid / Quarantine", tone: "deterministic", items: ["Process", "Isolate & classify"] },
            { label: "Remediation & Reprocess", tone: "deterministic", items: ["Root cause", "Remediation", "Reprocess", "Re-validate"] },
          ],
          businessApplication: ["Pipeline Observability Dashboard", "Quarantine Console", "Schema Change Log"],
          boundaryNote:
            "Every stage here is designed as deterministic rule/schema evaluation — there is no AI stage in the reference scope, and this describes a design, not a running pipeline.",
        },
        backend: {
          heading: "Reference Backend Architecture",
          intro: "A layered reference design for how the pipeline would be structured if built.",
          layers: [
            { name: "Ingestion", current: ["Source adapters (CSV / JSON / API / DB extract — design targets)", "Schema inference"] },
            {
              name: "Schema Intelligence",
              current: ["Schema diff engine", "Impact classification (ALLOW / WARN / BLOCK)"],
              note: "Deterministic comparison against a versioned expected schema.",
            },
            {
              name: "Data Quality Engine",
              current: ["Completeness, uniqueness, validity, consistency, referential integrity, range and business-rule checks"],
              extensible: ["AI-assisted root-cause suggestion on quarantined records"],
            },
            { name: "Quarantine & Remediation", current: ["Quarantine store", "Root-cause tagging", "Reprocess path"] },
            { name: "Persistence & Audit", current: ["Schema version history", "Pipeline run log", "Per-record quality result"] },
          ],
          implementedLabel: "Reference design",
          extensionLabel: "Designed extension",
        },
        dataModel: {
          heading: "Conceptual Data Model",
          note: "A conceptual model of how the pipeline would reason about schemas, batches and quality results — a design artifact, not a claim about an existing schema.",
          chain: ["DataSource", "SchemaVersion", "DataBatch", "QualityResult", "QuarantineRecord", "Remediation", "PipelineRun"],
          dimensions: ["SourceSystem", "SchemaVersion"],
          entities: [
            "DataSource",
            "SchemaVersion",
            "SchemaChange",
            "DataBatch",
            "DataRecord",
            "QualityRule",
            "QualityResult",
            "QuarantineRecord",
            "Remediation",
            "PipelineRun",
            "AuditEvent",
          ],
        },
        dataToAi: {
          heading: "Deterministic Validation Path",
          steps: ["Incoming Data", "Schema Diff (deterministic)", "Quality Rules (deterministic)", "Valid or Quarantine", "Remediation"],
          statement: "Schema comparison and data-quality checks are both deterministic. Nothing in the reference design lets a model decide whether data is valid.",
        },
        trustBoundary: {
          heading: "What the Workflow Can and Cannot Do",
          flow: ["Incoming Batch", "Schema / Rule Check", "Valid or Quarantine", "Remediation", "Audit Log"],
          canDo: [
            "Diff an incoming schema against the expected schema and classify the change ALLOW / WARN / BLOCK",
            "Validate records against completeness, uniqueness, validity, consistency, referential integrity, range and business-rule checks",
            "Quarantine an invalid record with the specific rule it failed attached",
            "Track records processed, rejected, rule failures and schema changes per pipeline run",
          ],
          cannotDo: [
            "Silently drop an invalid record — everything that fails validation is quarantined and traceable",
            "Let a BLOCK-classified schema change through without remediation",
            "Infer whether data is valid outside the defined rule set — no probabilistic judgment calls",
            "Reprocess a quarantined record without it passing the same validation path again",
          ],
        },
      },
      reusability: {
        heading: "Designed to Support Multiple Input Formats and Rule Sets",
        intro: "The same engine is designed to validate different source formats and rule sets per client, not be rebuilt per pipeline.",
        flow: ["Core Schema & Rule Engine", "Client Expected Schema", "Client Quality Rules", "Client Source Format", "Client Pipeline"],
        configurableAreas: ["Expected schema", "Quality rules", "ALLOW/WARN/BLOCK thresholds", "Input format (CSV / JSON / API / DB extract)", "Quarantine routing"],
        note: "CSV, JSON, API payload and database extract are listed as design targets for the input layer — only describe a format as supported once it's actually implemented, not from this design alone.",
      },
      architectureStatus: {
        heading: "Reference implementation scope vs. designed extensions",
        current: [
          "A schema-diff-and-validation pipeline design: ingestion → schema comparison → impact analysis → data quality validation → valid/quarantine → remediation → reprocess",
          "A defined schema-change taxonomy: added, removed, renamed column, datatype change, each classified ALLOW / WARN / BLOCK",
          "A defined data-quality rule set: completeness, uniqueness, validity, consistency, referential integrity, range, business-rule validation",
          "A quarantine design that keeps invalid records identified, isolated, classified, traceable and reprocessable",
        ],
        extensible: [
          "Multiple input format adapters (CSV, JSON, API payload, database extract) — design targets, not yet implemented",
          "AI-assisted root-cause suggestion on quarantined records — a possible future extension, not part of the reference scope",
          "A live pipeline observability dashboard — currently a design artifact, not a running service",
        ],
        currentLabel: "Reference implementation scope",
        extensibleLabel: "Designed for future extension — not implemented",
      },
      technologies: [
        {
          category: "Reference Architecture / Intended Stack",
          items: ["PostgreSQL (schema version & quarantine store)", "Schema comparison engine (application-layer)", "Rule-based validation engine (application-layer)"],
        },
      ],
      outcome: {
        heading: "A design case study for a focused data-quality workflow, not a full platform.",
        body: [
          "Data Quality & Schema Intelligence is presented as an architecture and design case study — a schema-diff-and-quarantine pattern with a defined rule set, described at the level of design rather than a claim of a complete, deployed enterprise data-quality platform.",
          "The honest scope here is the architecture itself: how a schema change gets classified, how a data-quality rule failure gets isolated and made traceable, and how remediation flows back into the same validation path — not a demonstrated production pipeline.",
        ],
      },
      reflection: {
        heading: "What this case study is really about",
        body: [
          "It would be simpler to design a pipeline that either blocks everything on any schema change, or lets everything through and hopes downstream systems cope. Both versions eventually cause real damage — one from false alarms, the other from silently corrupted data.",
          "This design takes the middle path on purpose: schema changes are classified by actual severity, invalid data is quarantined rather than dropped or waved through, and every failure stays traceable back to the rule it violated. That discipline, architected up front, is the part worth defending.",
        ],
      },
    },
    order: 11,
  },
  {
    slug: "notification-escalation-automation",
    workType: "workflow",
    title: "Notification & Escalation Automation",
    category: "Workflow",
    tagline: "Event-driven notification, SLA timers and escalation",
    shortDescription:
      "A reusable event-to-action automation workflow designed to evaluate conditions, start SLA timers, send notifications and escalate unresolved events to a human — a design case study, not a deployed notification platform.",
    longDescription:
      "Notification & Escalation Automation is architected as a rule-driven layer over business events: an event is normalized, matched against configured conditions, and turned into an action — a notification, reminder, escalation, status update or task — with an SLA timer tracking whether it gets resolved in time. One reference scenario, an overdue invoice, is worked through end to end; the same engine is designed to generalize to other event types without being rebuilt per rule.",
    tags: ["Concept", "Business Automation", "SLA Management", "Event-Driven Workflow"],
    featured: false,
    status: "concept",
    statusLabel: "Portfolio concept — architecture & design case study",
    capabilities: [
      {
        title: "Event → Condition → Action",
        description: "Business events are designed to be normalized, matched against configured conditions, and turned into a defined action.",
      },
      {
        title: "SLA Timers & Escalation",
        description: "Every action designed to carry an SLA timer that triggers a reminder, then escalates to a human if it stays unresolved.",
      },
      {
        title: "Idempotent Execution",
        description: "Designed so the same event can never accidentally trigger a duplicate action.",
      },
      {
        title: "Full Audit Trail",
        description: "Every rule match, action, notification and resolution designed to be recorded.",
      },
    ],
    technologies: ["PostgreSQL (event, rule & SLA store)", "Condition/rule engine (reference design)", "Notification dispatch (reference design)"],
    caseStudy: {
      heroSubtitle: "Turn business events into reliable, traceable actions — with escalation when humans need to intervene.",
      problem: {
        heading: "“Notify someone” rules live in email, spreadsheets and someone's memory.",
        body: [
          "Organizations rely on rules like “if an invoice is overdue, notify finance,” “if an approval is pending too long, escalate,” “if vendor compliance changes, alert procurement,” or “if a workflow fails, notify the owner” — but these rules are usually implemented manually, scattered across email filters, spreadsheets and disconnected systems, with no consistent way to know whether they actually fired.",
          "The result is a class of business rule that everyone agrees should be automatic, but in practice depends on someone remembering to check.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "A notification rule that only sometimes fires is worse than no rule at all, because it creates false confidence that something is being watched. And a notification with no SLA or escalation behind it is just a message that's easy to miss.",
          "A reusable event-to-action layer — normalize the event, evaluate the condition, act, track the SLA, escalate if it's not resolved — turns “someone should notice this” into something the system actually enforces.",
        ],
      },
      solution: {
        heading: "Normalize the event. Match the rule. Act, track, escalate.",
        intro: "One reference scenario is worked through end to end; the engine is designed to generalize, not built to cover every scenario listed:",
        items: [
          "Event normalization — an incoming event (e.g. an invoice status change) is normalized into a common event shape",
          "Condition evaluation — the event is checked against configured automation rules",
          "Rule match — a matching rule determines the action and the notification recipient",
          "Action & notification — the configured action fires: notification, reminder, escalation, status update, task creation, or a webhook/API call where applicable",
          "SLA timer — the action starts an SLA timer with defined states: Created, Due, Reminder, Escalated, Resolved, Expired",
          "Reminder & escalation — if the SLA elapses unresolved, a reminder fires, then escalation to a human if it's still unresolved",
          "Resolution & close — a human resolves the underlying issue, and the event closes with its full trail intact",
          "Reference scenario — invoice overdue → notify finance → 24-hour SLA → reminder → 48-hour SLA → escalate to manager → resolution → audit, worked through completely as the one fully-specified example",
        ],
      },
      architecture: {
        heading: "Rules and SLA timers are deterministic. Escalation always resolves to a human.",
        intro:
          "Condition evaluation, rule matching and SLA tracking are all designed as deterministic logic — there's no AI in the reference scope. The design goal is reliability and traceability, not interpretation.",
        flow: ["Event", "Normalization & Condition Evaluation", "Action & Notification", "SLA Timer", "Reminder / Escalation", "Human Resolution"],
        highlightRange: [6, 6],
        note: "Escalation in this design always terminates in a human resolution step — nothing here is designed to resolve an event on its own.",
      },
      capabilities: [
        {
          title: "Event Normalization",
          description: "Incoming events from different sources are designed to be normalized into one common event shape before rule evaluation.",
        },
        {
          title: "Condition & Rule Matching",
          description: "Business rules are designed as configurable conditions matched against normalized events — not hardcoded per event type.",
        },
        {
          title: "SLA Timer with Six States",
          description: "Created, Due, Reminder, Escalated, Resolved, Expired — every action carries an explicit, trackable SLA state.",
        },
        {
          title: "Reminder → Escalation Path",
          description: "An unresolved action is designed to trigger a reminder, then escalate to a human on a configurable timer.",
        },
        {
          title: "Idempotent Action Execution",
          description: "The same event is designed to never accidentally trigger a duplicate action — a core reliability requirement for this workflow.",
        },
        {
          title: "Full Audit Trail",
          description: "Every rule match, action, notification, escalation and resolution designed to be recorded against the event.",
        },
      ],
      aiApproach: {
        heading: "This is a rules-and-timers design. There's no AI in the reference scope.",
        body: [
          "Condition evaluation, rule matching and SLA tracking are all deterministic in this design — an event either matches a configured condition or it doesn't, and an SLA timer either elapses or it doesn't. That's intentional: reliability and traceability matter more here than interpretation.",
          "No AI is designed into this workflow anywhere. If a future extension needed to interpret unstructured event content (e.g. classifying free-text incident descriptions), that would be a clearly separate, explicitly-scoped addition — not part of the reference design here.",
        ],
      },
      evidenceModel: {
        heading: "Every escalation carries why it fired.",
        intro: "Each event is designed to carry the same chain:",
        steps: ["Event", "Rule Matched", "Action", "SLA State", "Resolution"],
        note: "An escalation without a recorded rule match and SLA state isn't considered complete in this design — the point of the audit trail is to show exactly why and when an event stopped being “just pending” and became something a human had to act on.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "How a business event becomes a tracked, escalated action.",
          intro: "The reference architecture behind the event-to-action engine, worked through using the invoice-overdue reference scenario.",
          sources: ["Invoice Status Change", "Approval Status Change", "Vendor Compliance Change", "Workflow Failure Event"],
          sourcesLabel: "Example event types (invoice overdue is the fully-specified reference scenario)",
          stages: [
            { label: "Event Normalization", tone: "deterministic", items: ["Common event shape"] },
            { label: "Condition Evaluation", tone: "deterministic", items: ["Rule match"] },
            { label: "Action & Notification", tone: "deterministic", items: ["Notify", "Reminder", "Escalation", "Status update", "Task creation", "Webhook/API"] },
            { label: "SLA Timer", tone: "deterministic", items: ["Created", "Due", "Reminder", "Escalated", "Resolved", "Expired"] },
            { label: "Escalation", tone: "deterministic", items: ["Higher-level recipient", "Human action required"] },
            { label: "Resolution & Audit", tone: "deterministic", items: ["Resolve", "Close", "Audit log"] },
          ],
          businessApplication: ["Notification Console", "SLA Dashboard", "Escalation Queue"],
          boundaryNote:
            "Every stage here is designed as deterministic rule and timer logic — there is no AI stage in the reference scope, and this describes a design, not a running service.",
        },
        backend: {
          heading: "Reference Backend Architecture",
          intro: "A layered reference design for how the event-to-action engine would be structured if built.",
          layers: [
            { name: "Event Intake", current: ["Event normalization", "Source event mapping"] },
            {
              name: "Rule Engine",
              current: ["Condition evaluation", "Rule matching"],
              note: "Deterministic condition matching — no model inference in the reference scope.",
            },
            {
              name: "Action & SLA Engine",
              current: ["Action dispatch (notification, reminder, escalation, status update, task)", "SLA timer state machine"],
              note: "Designed with idempotency as a first-class requirement — the same event is not meant to trigger a duplicate action.",
            },
            { name: "Persistence & Audit", current: ["Event / rule / action store", "SLA state history", "Per-escalation audit log"] },
          ],
          implementedLabel: "Reference design",
          extensionLabel: "Designed extension",
        },
        dataModel: {
          heading: "Conceptual Data Model",
          note: "A conceptual model of how the engine would reason about events, rules and SLA state — a design artifact, not a claim about an existing schema.",
          chain: ["Event", "AutomationRule", "Action", "SLATimer", "Escalation", "Resolution", "AuditEvent"],
          dimensions: ["EventType", "Recipient"],
          entities: ["Event", "AutomationRule", "Condition", "WorkflowInstance", "Action", "Notification", "SLATimer", "Escalation", "Resolution", "AuditEvent"],
        },
        dataToAi: {
          heading: "Deterministic Event-to-Action Path",
          steps: ["Event", "Normalize", "Match Rule (deterministic)", "Action + SLA Timer", "Escalate if Unresolved", "Human Resolution"],
          statement: "Rule matching and SLA tracking are both deterministic. Escalation in this design always resolves to a human action, never an automated one.",
        },
        trustBoundary: {
          heading: "What the Workflow Can and Cannot Do",
          flow: ["Event", "Condition Match", "Action + SLA Timer", "Escalation", "Audit Log"],
          canDo: [
            "Normalize an incoming event and match it against configured conditions",
            "Fire a notification, reminder, status update or task when a rule matches",
            "Track an SLA timer through Created, Due, Reminder, Escalated, Resolved and Expired states",
            "Escalate an unresolved action to a higher-level recipient on a configurable timer",
          ],
          cannotDo: [
            "Resolve the underlying issue on its own — escalation always terminates in a human action",
            "Trigger a duplicate action for the same event — idempotency is a designed requirement, not an afterthought",
            "Interpret unstructured event content — matching is against configured, structured conditions only",
            "Silently fail an action without recording it — every failure is designed to be logged, not dropped",
          ],
        },
      },
      reusability: {
        heading: "Designed to Generalize Beyond the Reference Scenario",
        intro: "One scenario (invoice overdue) is fully worked through; the engine is designed to support others as configuration, not new code.",
        flow: ["Core Event Engine", "Client Event Types", "Client Conditions & Rules", "Client SLA Timers", "Client Escalation Paths"],
        configurableAreas: ["Event type", "Condition / rule definition", "Action type", "SLA duration", "Escalation recipient & path"],
        note: "Approval overdue, vendor compliance change, budget threshold reached, data pipeline failure and contract expiry are named as the kinds of events this engine is designed to generalize to — none of them are built as reference scenarios here; only invoice overdue is worked through end to end.",
      },
      architectureStatus: {
        heading: "Reference implementation scope vs. designed extensions",
        current: [
          "An event-to-action pipeline design: normalization → condition evaluation → action & notification → SLA timer → reminder → escalation → human resolution → audit",
          "One fully-specified reference scenario: invoice overdue → notify finance → 24-hour SLA → reminder → 48-hour SLA → escalate to manager → resolution → audit",
          "A defined SLA state machine: Created, Due, Reminder, Escalated, Resolved, Expired",
          "Idempotency treated as a first-class design requirement — the same event is designed to never trigger a duplicate action",
        ],
        extensible: [
          "Additional reference scenarios beyond invoice overdue (approval overdue, vendor compliance change, budget threshold, pipeline failure, contract expiry) — named as design targets, not built",
          "A live notification dispatch and SLA dashboard — currently a design artifact, not a running service",
          "Webhook/API action execution against real external systems — designed, not exercised against a live endpoint",
        ],
        currentLabel: "Reference implementation scope",
        extensibleLabel: "Designed for future extension — not implemented",
      },
      technologies: [
        {
          category: "Reference Architecture / Intended Stack",
          items: [
            "PostgreSQL (event, rule & SLA store)",
            "Condition/rule engine (application-layer)",
            "Notification dispatch (reference design)",
          ],
        },
      ],
      outcome: {
        heading: "A design case study for a reusable event-to-action engine, not a deployed one.",
        body: [
          "Notification & Escalation Automation is presented as an architecture and design case study — a rule-driven event-to-action engine with SLA tracking and escalation, worked through completely for one reference scenario (invoice overdue), described at the level of design rather than a claim of deployed notification infrastructure.",
          "No production email or messaging infrastructure is claimed here — the notification dispatch layer is a reference design, meant to sit behind whatever a real deployment would actually use to send a message.",
        ],
      },
      reflection: {
        heading: "What this case study is really about",
        body: [
          "It would be simpler to design one-off notification rules per event type. That's also the version that becomes a pile of special cases the moment a second event type needs the same reminder-then-escalate pattern.",
          "This design keeps the event-to-action shape generic — normalize, match, act, track SLA, escalate — and treats idempotency as a hard requirement from the start, not something bolted on after a duplicate-notification incident. Working through one scenario completely, rather than sketching five shallowly, is the part of this design worth defending.",
        ],
      },
    },
    order: 12,
  },
  {
    slug: "abvie",
    workType: "research",
    title: "ABVIE: A Deterministic Architecture for Reliable AI-Driven Financial Analysis",
    category: "Research",
    tagline: "Automated Business Valuation & Intelligence Engine — deterministic computation, AI interpretation",
    shortDescription:
      "Research into deterministic financial computation and AI interpretation — keeping business valuation math inside validated, testable engines and using language models only to explain and narrate results, never to calculate them.",
    longDescription:
      "ABVIE explores the same separation principle behind Finance Operations Intelligence — deterministic computation, AI interpretation — as its own dedicated line of research, focused specifically on business valuation math rather than financial operations reporting.",
    tags: ["Working Paper", "Deterministic Computation", "AI Interpretation"],
    featured: false,
    status: "live",
    statusLabel: "Published — SSRN working paper",
    paperUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6394041",
    capabilities: [
      {
        title: "Math Firewall",
        description: "An architectural constraint: every financial calculation runs in deterministic engines; the language model only interprets verified results.",
      },
      {
        title: "Immutable Fact Store",
        description: "Computed results, including intermediate DCF steps, are stored for time-series tracking, immutability and reproducible analysis.",
      },
      {
        title: "Numeric Reconciliation",
        description: "Every number in a generated narrative must match a value in the Fact Store before the report is released.",
      },
      {
        title: "Deterministic Valuation Engine",
        description: "Multi-stage DCF with dynamic WACC, mid-year discounting and scenario sensitivity, computed outside the model.",
      },
    ],
    technologies: ["Python", "Pandas", "NumPy", "SQL Fact Store", "Hybrid intent router"],
    caseStudy: {
      heroSubtitle: "Language models should interpret financial results — not compute them.",
      problem: {
        heading: "LLMs produce numbers that look right and are mathematically wrong.",
        body: [
          "Large language models are increasingly used for financial analytics, reporting and decision support. They generate output from token likelihood rather than deterministic computation, so they produce numerical hallucinations: plausible values that are mathematically incorrect.",
          "Tool-calling agents reduce arithmetic errors by delegating calculations to a calculator or a Python interpreter, but the paper argues they still do not guarantee traceability, auditability or deterministic verification of the financial result.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "In financial analysis small errors compound. A minor deviation in a discounted cash flow model — one discount factor applied to the wrong growth stage — produces a materially different enterprise value.",
          "Institutional finance needs results that can be traced to the computation that produced them. The paper's position is that this is an architectural property, not something a better prompt or a better model can guarantee.",
        ],
      },
      solution: {
        heading: "Ten engines in two layers, separated by a Math Firewall.",
        intro: "The paper defines a Query Router, a deterministic computation layer, an immutable Fact Store and a narrative layer with numeric reconciliation:",
        items: [
          "Query Router — hybrid intent classification (rule-based patterns plus semantic similarity) sends each query to the right deterministic engine",
          "Engine 1, Data Ingestion — structured financial data is collected and validated",
          "Engine 2, Accounting Validation — accounting identities are checked against GAAP and IFRS frameworks",
          "Engines 3–4, Variance and Forecast — year-over-year and quarter-over-quarter deviations, run-rate and multi-period projections",
          "Engine 5, Valuation — multi-stage DCF, dynamic WACC, mid-year discounting and scenario-based sensitivity",
          "Engine 6, Causality Linker — identifies the operational drivers behind financial changes",
          "Engine 7, Fact Store — an immutable SQL repository of computed results, the authoritative numerical truth",
          "Engines 8–10, Narrative — context retrieval and an interpretive LLM write the explanation; numeric reconciliation checks every number against the Fact Store",
        ],
      },
      architecture: {
        heading: "Mathematical truth comes from deterministic computation. The model only interprets.",
        intro:
          "The Math Firewall is the paper's central constraint: no probabilistic arithmetic. Deterministic engines compute and store results; the language model receives only verified outputs and writes the narrative, which is reconciled against the Fact Store before release.",
        flow: [
          "Natural-Language Query",
          "Query Router",
          "Deterministic Engines",
          "Immutable Fact Store",
          "Interpretive LLM",
          "Numeric Reconciliation",
          "Verified Financial Report",
        ],
        highlightRange: [4, 4],
        note: "The model sits after the Fact Store and before reconciliation: it can explain a number, but it cannot produce one that the Fact Store does not hold.",
      },
      capabilitiesHeading: "Architecture components",
      capabilities: [
        {
          title: "Math Firewall",
          description:
            "A system design that prevents the language model from performing financial calculations directly. All arithmetic happens in deterministic engines; the model is restricted to narrative interpretation.",
        },
        {
          title: "Hybrid Query Router",
          description:
            "Rule-based pattern matching combined with semantic similarity scoring and a lightweight intent classifier trained on financial task categories such as valuation, forecasting and variance analysis.",
        },
        {
          title: "Accounting Validation",
          description: "Verifies accounting identities and cross-references calculations with GAAP and IFRS before any result is used.",
        },
        {
          title: "Deterministic Valuation Engine",
          description:
            "Implements discounted cash flow valuation with multi-stage growth, dynamic WACC estimation, mid-year discounting conventions and scenario-based sensitivity analysis; intermediate computations are stored for reconciliation.",
        },
        {
          title: "Immutable Fact Store",
          description: "A relational store of computed results supporting time-series tracking, immutability and reproducible financial analysis.",
        },
        {
          title: "Numeric Reconciliation Layer",
          description: "Ensures every numerical value that appears in a generated narrative corresponds to a deterministic computation stored in the Fact Store.",
        },
        {
          title: "Causality Linker",
          description: "Identifies the operational drivers responsible for a financial change, so the narrative can explain why a number moved.",
        },
      ],
      aiApproach: {
        heading: "Interpret, never compute.",
        body: [
          "The interpretive language model writes executive summaries and explanations, and it is given only results that the deterministic engines have already computed and stored. It cannot calculate a terminal value or alter an intermediate compounding step.",
          "This goes further than tool calling: instead of trusting the model to call a calculator correctly, the architecture removes arithmetic from the model's role entirely, and reconciles its output against stored values afterwards.",
        ],
      },
      evidenceModel: {
        heading: "The paper's preliminary evaluation",
        intro: "200 financial analysis scenarios derived from corporate financial statements; an error is a deviation of more than 1% from the deterministic calculation:",
        steps: ["200 Scenarios", "GPT-4 Analysis Agent: 18 Numeric Errors (9%)", "ABVIE Pipeline: 0 Numeric Errors (0%)"],
        note: "The paper describes this as a preliminary evaluation in a working draft, with extended validation ongoing. In its qualitative case — revenue growth falling from 10% to 4% over five years, 2% terminal growth, 8% WACC — the GPT-4 agent extracted the parameters correctly but misapplied discounting across growth stages, a valuation error of about 7%.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "Research architecture: from query to verified report",
          intro: "The architecture as described in the paper — a research design and reference architecture, not a deployed enterprise service.",
          sources: ["Natural-language query", "Structured financial data"],
          stages: [
            { label: "Query Router", tone: "deterministic", items: ["Rule-based patterns", "Semantic similarity", "Intent classifier"] },
            { label: "Ingest & Validate", tone: "deterministic", items: ["Data ingestion", "GAAP / IFRS identity checks"] },
            { label: "Compute", tone: "deterministic", items: ["Variance", "Forecast", "Valuation (multi-stage DCF)", "Causality linker"] },
            { label: "Fact Store", tone: "deterministic", items: ["Immutable SQL repository", "Intermediate computations"] },
            { label: "Interpret", tone: "ai", items: ["Context retrieval", "Interpretive LLM"] },
            { label: "Reconcile", tone: "deterministic", items: ["Numbers checked against the Fact Store"] },
          ],
          boundaryLabel: "Math Firewall — no probabilistic arithmetic",
          businessApplication: ["Verified financial report", "Executive summary", "Valuation narrative"],
          boundaryNote: "The language model appears once, between two deterministic layers: after computation and storage, before numeric reconciliation.",
        },
        backend: {
          heading: "Architecture layers",
          intro: "The layers and engines as defined in the paper.",
          layers: [
            { name: "Routing", current: ["Hybrid intent classification", "Dispatch to deterministic engines"] },
            {
              name: "Deterministic Computation Layer",
              current: ["Python, Pandas, NumPy", "Engines 1–6: ingestion, accounting validation, variance, forecast, valuation, causality"],
            },
            { name: "Fact Store", current: ["Engine 7: immutable relational store", "Time-series tracking", "Reproducible analysis"] },
            {
              name: "Narrative Interpretation Layer",
              current: ["Engine 8: context retrieval", "Engine 9: interpretive LLM", "Engine 10: numeric reconciliation"],
              extensible: ["Integration with real-time financial data", "Financial models beyond corporate valuation"],
            },
          ],
          implementedLabel: "Described in the paper",
          extensionLabel: "Stated as future work",
        },
        dataModel: {
          heading: "Engines and data flow",
          note: "the engines and stores as defined in the paper, not a database schema.",
          chain: ["Query", "Intent", "Deterministic Engine", "Fact Store Record", "Narrative", "Reconciled Report"],
          dimensions: ["Engine", "Period"],
          entities: [
            "Query Router",
            "Data Ingestion",
            "Accounting Validation",
            "Variance Analysis",
            "Forecast Engine",
            "Valuation Engine",
            "Causality Linker",
            "Fact Store",
            "Context Retrieval",
            "Interpretive LLM",
            "Numeric Reconciliation",
          ],
        },
        dataToAi: {
          heading: "Enterprise value under the Math Firewall",
          steps: ["FCF Projections (Forecast Engine)", "WACC & Growth (Valuation Engine)", "Terminal Value", "Enterprise Value", "Fact Store", "LLM Narrative"],
          highlightRange: [5, 5],
          statement: "EV = Σ FCFₜ / (1 + WACC)ᵗ + TV / (1 + WACC)ⁿ, with TV = FCFₙ(1 + g) / (WACC − g)",
        },
        trustBoundary: {
          heading: "What the language model can and cannot do",
          flow: ["Query", "Deterministic Engines", "Fact Store", "LLM Narrative", "Numeric Reconciliation"],
          canDo: [
            "Write executive summaries and financial explanations",
            "Reference values already stored in the Fact Store",
            "Use retrieved domain context to explain a result",
          ],
          cannotDo: [
            "Perform financial calculations",
            "Calculate a terminal value or alter intermediate compounding steps",
            "Release a number that does not match the Fact Store",
            "Become the source of numerical truth",
          ],
        },
      },
      architectureStatus: {
        heading: "What the paper establishes vs. its stated limitations",
        current: [
          "A deterministic financial AI architecture separating generative models from financial computation",
          "The Math Firewall framework preventing the model from calculating directly",
          "An audit-ready pipeline combining deterministic models with generative interpretation",
          "A numeric reconciliation layer tying every narrative number to the Fact Store",
          "A preliminary evaluation on 200 scenarios: 0 numeric errors against 18 (9%) for a GPT-4 analysis agent",
        ],
        extensible: [
          "Deterministic engines must be implemented for each financial model",
          "The architecture currently focuses on corporate valuation tasks",
          "Integration with real-time financial data remains future work",
          "Extended experimental validation and implementation experiments are ongoing (working draft)",
        ],
        currentLabel: "What the paper establishes",
        extensibleLabel: "Limitations & ongoing work",
      },
      technologies: [
        { category: "Computation", items: ["Python", "Pandas", "NumPy", "SQL-based Fact Store"] },
        { category: "Valuation", items: ["Multi-stage DCF", "Dynamic WACC", "Mid-year discounting", "Scenario sensitivity"] },
        { category: "Architecture", items: ["Math Firewall", "Hybrid intent router", "Numeric reconciliation", "Context retrieval"] },
        {
          category: "Keywords",
          items: [
            "Financial AI",
            "Deterministic AI Systems",
            "Generative AI Reliability",
            "Explainable AI",
            "Decision Intelligence",
            "Natural Language Processing",
          ],
        },
      ],
      outcome: {
        heading: "An architecture paper with a preliminary evaluation, not a finished product.",
        body: [
          "This case study documents the SSRN working paper “ABVIE: A Deterministic Architecture for Reliable AI-Driven Financial Analysis” by Jayavarshan Kuppusamy. It contributes an architecture — the Math Firewall, an immutable Fact Store and numeric reconciliation — and reports a preliminary comparison against a GPT-4 analysis agent.",
          "The paper presents itself as a working draft: extended experimental validation is ongoing, the architecture currently focuses on corporate valuation, and every financial model needs its own deterministic engine. Everything shown here is drawn from the paper.",
        ],
      },
      reflection: {
        heading: "What this paper is really about",
        body: [
          "The common way to make a language model better at finance is to make the model better — fine-tune it, prompt it, give it a calculator. ABVIE argues for a different division of labour: take arithmetic away from the model entirely, and check its words against stored numbers before anyone reads them.",
          "The same principle runs through this portfolio's later systems. Fin Table RAG measures it at scale on SEC filings, where code reads and computes every figure and a verifier re-checks each answer — 99.1% on a clean test against 12% for plain text RAG.",
        ],
      },
    },
    order: 13,
  },
  {
    slug: "gompertz-makeham-trade-credit-default",
    workType: "research",
    title: "A Discrete-Time Gompertz-Makeham Hazard Model for B2B Trade Credit Default",
    category: "Research",
    tagline: "Calibration Against Published Delinquency Benchmarks",
    shortDescription:
      "A closed-form probability-of-default model for B2B trade credit invoices: a Gompertz-Makeham hazard that accelerates with days past due, calibrated to Moody's, Dun & Bradstreet and FITCH benchmarks and requiring no proprietary training data.",
    longDescription:
      "The paper models the default hazard of a B2B invoice as h(t) = λ(e^(t/τ) − 1), where t is days past the net-30 term, extends it to a three-factor PD surface with a prior-default penalty and a macroeconomic stress multiplier, and calibrates it to published delinquency benchmarks. It serves as the analytical fallback beside an XGBoost classifier in Fiscalogix.",
    tags: ["Working Paper", "Credit Risk", "Hazard Models", "Trade Credit"],
    featured: false,
    status: "live",
    statusLabel: "Published — SSRN working paper, June 2026",
    paperUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6989658",
    capabilities: [
      {
        title: "Gompertz-Makeham Hazard",
        description: "h(t) = λ(e^(t/τ) − 1): zero hazard at the due date, doubling about every 10.4 days of delinquency.",
      },
      {
        title: "Three-Factor PD Surface",
        description: "PD = min[0.99, m · (PD₀ + h(t) + n·δ)] — delinquency, prior defaults and macroeconomic stress.",
      },
      {
        title: "Benchmark Calibration",
        description: "Parameters anchored to Moody's (2023), Dun & Bradstreet (2023) and FITCH (2023) figures by method of moments.",
      },
      {
        title: "Reference Implementation",
        description: "The deployed Python function, with its calibrated constants, is included in the paper's appendix.",
      },
    ],
    technologies: ["Python", "Survival analysis", "Method of moments", "Basel II IRB"],
    caseStudy: {
      heroSubtitle: "An interpretable, closed-form probability of default for trade credit — anchored to public benchmarks, with no proprietary training data.",
      problem: {
        heading: "Trade credit is large, uncollateralised and hard to model.",
        body: [
          "Business-to-business trade credit is one of the largest and least transparent segments of corporate credit exposure: the paper cites over $4 trillion of accounts receivable on US corporate balance sheets (Federal Reserve Flow of Funds, 2023), mostly on open terms of net-30 to net-90 days, rarely collateralised and seldom rated.",
          "The standard credit models do not fit this setting. Structural models need equity market data, reduced-form models need credit derivative prices, and statistical scorecards need large labelled default histories — while typical counterparties are private firms with no traded credit and little default data.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Machine-learned default models work well when a firm has labelled history, but many firms — especially SMEs extending trade credit for the first time — do not. Without a principled fallback, they are left with arbitrary heuristics.",
          "The paper proposes a fourth approach: a parametric hazard model whose parameters come from publicly verifiable benchmark studies, producing interpretable and auditable PD estimates compatible with Basel II internal-ratings frameworks.",
        ],
      },
      solution: {
        heading: "A hazard that accelerates with days past due, anchored to published benchmarks.",
        intro: "The model and its calibration, as set out in the paper:",
        items: [
          "Delinquency age — t = max(0, d − 30), the days an invoice is outstanding beyond its net-30 term",
          "Hazard — h(t) = λ(e^(t/τ) − 1), a Gompertz-Makeham variant whose constant term makes the hazard zero at the due date",
          "Doubling period — with τ = 15 days the hazard doubles about every 10.4 days, in line with D&B commercial aging data",
          "Calibration — λ and τ chosen by method of moments against Moody's (2023), Dun & Bradstreet (2023) and FITCH (2023) benchmark figures",
          "Three-factor surface — PD(t, n, m) = min[0.99, m · (PD₀ + h(t) + n·δ)], adding prior defaults and macroeconomic stress",
          "Survival function — S(t) = 1 − PD, giving the probability of eventual payment; S(90 days) ≈ 0.731",
          "Deployment — the analytical fallback beside an XGBoost primary classifier in the Fiscalogix AR default engine",
        ],
      },
      architecture: {
        heading: "Model pipeline: from days outstanding to probability of default",
        intro: "Every stage is a closed-form calculation with no stochastic components — identical inputs always give identical outputs.",
        flow: [
          "Credit Days Outstanding",
          "Delinquency Age t",
          "Hazard h(t)",
          "+ Base PD & Prior Defaults",
          "× Macro Stress Multiplier",
          "Cap at 99%",
          "Probability of Default",
        ],
        highlightRange: [7, 7],
        note: "There is no AI stage: the model is deterministic by construction, which is what lets it serve as an auditable fallback.",
      },
      capabilitiesHeading: "Model components",
      capabilities: [
        {
          title: "Gompertz-Makeham Hazard",
          description:
            "The canonical Gompertz-Makeham hazard A·e^(Bt) + C with A = λ, B = 1/τ and C = −λ. The Makeham constant makes an invoice exactly at its due date carry zero marginal hazard: risk activates only on delinquency.",
        },
        {
          title: "Benchmark Calibration",
          description:
            "Parameters chosen to minimise squared log-errors against published benchmarks: PD₀ = 0.001 from FITCH's 0.08–0.12% current-terms range, λ = 0.005, and τ = 15 days from D&B's doubling observation, checked against Moody's 90-day figure.",
        },
        {
          title: "Three-Factor PD Surface",
          description:
            "Adds a penalty of δ = 0.05 per prior default on the counterparty and a macroeconomic multiplier m (1.0 at baseline, above 1 in stress), capped at 0.99 to avoid degenerate values.",
        },
        {
          title: "Historical Default Penalty",
          description: "One prior default sets a PD floor of 5.1%, consistent with the Basel II retail IRB requirement that obligors with recent defaults receive at least 5% (BCBS 2006, para. 447).",
        },
        {
          title: "Macroeconomic Sensitivity",
          description: "At 60 days past due, PD moves from 18.83% in an expansion (m = 0.70) to 26.90% at baseline and 47.07% in a severe-stress scenario (m = 1.75).",
        },
        {
          title: "Parameter Sensitivity",
          description: "PD at 60 days past due is linear in λ, highly sensitive to τ (convex, elasticity about 1.8) and almost insensitive to PD₀ — so τ is the parameter to re-calibrate as new aging data appears.",
        },
        {
          title: "Two-Tier Deployment",
          description: "An XGBoost classifier trained on historical receivables is the primary path; the hazard model is the calibrated fallback when the trained model is unavailable.",
        },
      ],
      aiApproach: {
        heading: "Where this sits relative to AI — and its connection to ABVIE and Fiscalogix",
        body: [
          "The model itself is not machine learning: it is a closed-form expression with no learned parameters and no stochastic components. That is the point — it produces the same output for the same input and can be audited line by line.",
          "Within Fiscalogix it satisfies the Math Firewall described in the ABVIE paper: the default probability is computed deterministically, outside any language model. Its PD feeds the credit-loss scenarios used by the CVaR supply-chain optimisation paper.",
        ],
      },
      evidenceModel: {
        heading: "Calibration against published benchmarks",
        intro: "Model-implied PD at each calibration point, as reported in the paper:",
        steps: ["Current (net-30): 0.10%", "30 DPD: 3.29% — benchmark 3.30%", "45 DPD: 9.64% — benchmark ~8–12%", "60 DPD: 26.90% — benchmark 26–28%"],
        note: "The paper reports an RMSE of 0.6% against the Moody's curve at three calibration points, against 9.8% for a logistic and 5.2% for a Weibull specification. The calibration fits published benchmark figures; validation on invoice-level data — for example India's GST e-invoice data — is proposed as future work.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "Research architecture: invoice inputs to PD",
          intro: "The model as specified in the paper and its reference implementation.",
          sources: ["Credit days outstanding", "Counterparty prior defaults", "Macroeconomic stress index"],
          sourcesLabel: "Model inputs",
          stages: [
            { label: "Delinquency Age", tone: "deterministic", items: ["t = max(0, d − 30)"] },
            { label: "Hazard", tone: "deterministic", items: ["h(t) = λ(e^(t/τ) − 1)", "λ = 0.005, τ = 15 days"] },
            { label: "PD Surface", tone: "deterministic", items: ["PD₀ = 0.001", "+ n · δ (δ = 0.05)", "× m"] },
            { label: "Cap", tone: "deterministic", items: ["min(0.99, ·)"] },
          ],
          businessApplication: ["Probability of default per invoice", "Probability of eventual payment", "Fallback when the trained model is unavailable"],
          boundaryNote: "Every stage is a closed-form calculation — no stochastic components and no parameters learned from proprietary data.",
        },
        backend: {
          heading: "Implementation",
          intro: "The reference implementation in the paper's appendix — the code deployed in the Fiscalogix AR default engine.",
          layers: [
            { name: "Calibrated Constants", current: ["τ = 15 days (DELINQUENCY_HALF_LIFE_DAYS)", "λ = 0.005 (HAZARD_SCALE)", "PD₀ = 0.001 (BASE_PD)", "δ = 0.05 (HISTORICAL_DEFAULT_PENALTY)"] },
            { name: "PD Function", current: ["compute_pd(credit_days, historical_defaults, macro_index)", "Python, closed form"] },
            {
              name: "Platform Integration",
              current: ["XGBoost primary classifier", "Hazard model as analytical fallback"],
              extensible: ["Industry-specific τ", "Endogenous macro linkage (PMI, credit spreads, GST collections)", "Exact integral form for Basel III RWA"],
            },
          ],
          implementedLabel: "Described in the paper",
          extensionLabel: "Proposed extension",
        },
        dataModel: {
          heading: "Model notation",
          note: "the symbols and parameters as defined in the paper, not a database schema.",
          chain: ["Credit Days d", "Delinquency Age t", "Hazard h(t)", "PD(t, n, m)", "Survival S(t)"],
          dimensions: ["Days past due", "Counterparty history"],
          entities: [
            "t — delinquency age",
            "h(t) — hazard",
            "PD(t) — cumulative PD",
            "S(t) — survival",
            "λ = 0.005 — scale",
            "τ = 15 days — doubling parameter",
            "PD₀ = 0.001 — base rate",
            "n — prior defaults",
            "δ = 0.05 — default penalty",
            "m — macro multiplier",
          ],
        },
        dataToAi: {
          heading: "From days past due to probability of default",
          steps: ["Credit Days", "t = max(0, d − 30)", "h(t) = λ(e^(t/τ) − 1)", "PD₀ + h(t) + n·δ", "× m, capped at 0.99"],
          statement: "PD(t, n, m) = min[0.99, m · (PD₀ + h(t) + n·δ)]",
        },
        trustBoundary: {
          heading: "What the model does and does not do",
          flow: ["Invoice", "Delinquency Age", "Hazard", "PD Surface", "PD"],
          canDo: [
            "Give an interpretable, auditable PD with no proprietary training data",
            "Return identical output for identical input",
            "Reflect a counterparty's prior defaults (5.1% floor with one prior default)",
            "Scale PD under macroeconomic stress through the multiplier m",
            "Act as a calibrated fallback when the machine-learned model is unavailable",
          ],
          cannotDo: [
            "Capture differences between industries — the hazard structure is homogeneous",
            "Estimate the macro multiplier — m is an exogenous input",
            "Give the exact cumulative PD at intermediate ages — the point-wise approximation is biased downward",
            "Distinguish risk beyond about 90 days past due, where PD is capped at 99%",
          ],
        },
      },
      architectureStatus: {
        heading: "What the paper establishes vs. its stated limitations",
        current: [
          "A two-parameter Gompertz-Makeham hazard model for B2B invoice default, with its survival function",
          "A three-factor PD surface adding prior defaults and macroeconomic stress",
          "Calibration to Moody's, Dun & Bradstreet and FITCH benchmarks, with a full calibration table",
          "Sensitivity analysis and a comparison against logistic and Weibull specifications",
          "A reference Python implementation, deployed as the fallback engine in Fiscalogix",
        ],
        extensible: [
          "Homogeneous hazard across obligors — industry-specific τ proposed",
          "Macroeconomic multiplier is exogenous — a regression-based macro linkage proposed",
          "Point-wise approximation biased downward at intermediate ages — exact integral for Basel III RWA",
          "Validation against India's GST e-invoice population data proposed",
        ],
        currentLabel: "What the paper establishes",
        extensibleLabel: "Limitations & proposed extensions",
      },
      technologies: [
        { category: "Methods", items: ["Survival analysis", "Gompertz-Makeham hazard", "Method-of-moments calibration", "Sensitivity analysis"] },
        { category: "Benchmarks", items: ["Moody's Annual Default Study (2023)", "Dun & Bradstreet aging study (2023)", "FITCH sector report (2023)", "Basel II (BCBS 2006)"] },
        { category: "Implementation", items: ["Python", "XGBoost (primary model in the platform)"] },
        { category: "JEL Classification", items: ["G21", "G32", "C41", "C58"] },
        {
          category: "Keywords",
          items: ["Trade Credit", "Probability of Default", "Hazard Model", "Gompertz-Makeham", "Accounts Receivable", "Delinquency", "Basel II", "B2B Credit Risk"],
        },
      ],
      outcome: {
        heading: "A published, closed-form PD model — calibrated to benchmarks, with validation on invoice data still ahead.",
        body: [
          "This case study documents the SSRN working paper “A Discrete-Time Gompertz-Makeham Hazard Model for B2B Trade Credit Default: Calibration Against Published Delinquency Benchmarks” by Jayavarshan Kuppusamy (Founder, Fiscalogix · Independent Researcher), June 2026. The paper includes the deployed reference implementation in its appendix.",
          "Its contribution is a parsimonious, interpretable model anchored to public benchmarks. The paper is explicit about what remains: industry-specific calibration, an estimated macro linkage, and validation against population-level invoice data.",
        ],
      },
      reflection: {
        heading: "What this paper is really about",
        body: [
          "When a firm has no default history, the usual answer is a rule of thumb. This paper replaces the rule of thumb with a two-parameter model whose shape matches how delinquency actually behaves — risk that accelerates the longer an invoice is overdue — and whose numbers come from studies anyone can check.",
          "Its value is not that it beats a well-trained classifier; it is meant to sit behind one. It is the deterministic, auditable answer the system falls back to when learned models are unavailable — the same discipline as the ABVIE Math Firewall, applied to credit risk.",
        ],
      },
    },
    order: 17,
  },
  {
    slug: "revm",
    workType: "research",
    title: "REVM",
    category: "Research",
    tagline: "Research & engineering — details forthcoming",
    shortDescription: "Full write-up in progress.",
    longDescription: "Full write-up in progress.",
    tags: [],
    featured: false,
    status: "concept",
    statusLabel: "Research — full write-up in progress",
    capabilities: [],
    technologies: [],
    order: 14,
  },
  {
    slug: "financial-twin",
    workType: "research",
    title: "Financial Twin",
    category: "Research",
    tagline: "Research & engineering — details forthcoming",
    shortDescription: "Full write-up in progress.",
    longDescription: "Full write-up in progress.",
    tags: [],
    featured: false,
    status: "concept",
    statusLabel: "Research — full write-up in progress",
    capabilities: [],
    technologies: [],
    order: 15,
  },
  {
    slug: "cvar-supply-chain-finance-optimization",
    workType: "research",
    title: "CVaR-Constrained Revenue Optimization in Supply Chain Finance",
    category: "Research",
    tagline: "A Stochastic Mixed-Integer Programming Framework with Scenario-Based Risk Decomposition",
    shortDescription:
      "An operations-research framework for optimizing shipment-level financial decisions under uncertain revenue, cost, delay penalties and credit loss using stochastic mixed-integer programming and CVaR-based risk adjustment.",
    longDescription:
      "The paper formulates shipment-level logistics and financing decisions as a stochastic mixed-integer program, introducing the Enterprise Financial Index (EFI) — a CVaR-adjusted objective that combines expected financial value with an explicit penalty for tail-risk outcomes — and solves the resulting binary optimization with Google OR-Tools' SCIP solver under a capital budget constraint.",
    tags: ["Working Paper", "Operations Research", "Stochastic Programming", "CVaR"],
    featured: false,
    status: "live",
    statusLabel: "Published — SSRN working paper, June 2026",
    paperUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7080718",
    capabilities: [
      {
        title: "Enterprise Financial Index (EFI)",
        description: "Combines expected financial value with a Conditional Value-at-Risk penalty into a single optimization objective.",
      },
      {
        title: "Stochastic Mixed-Integer Program",
        description: "Selects at most one action per shipment under a capital budget constraint, maximizing total EFI across the portfolio.",
      },
      {
        title: "Extended Total Landed Cost",
        description: "Broadens the base financial outcome to duties, tariffs, hidden fees, holding and opportunity costs.",
      },
      {
        title: "Reference Implementation",
        description: "A Python EFI engine and SMIP optimizer, included in the paper's appendix.",
      },
    ],
    technologies: ["Python", "Google OR-Tools", "SCIP", "Monte Carlo simulation"],
    caseStudy: {
      heroSubtitle: "A stochastic optimization framework connecting logistics decisions, financial outcomes and tail-risk exposure.",
      problem: {
        heading: "Shipment-level financial decisions are made under real uncertainty.",
        body: [
          "Supply-chain finance decisions carry uncertainty from multiple directions at once: delivery delays can trigger penalties, route choices change the underlying cost structure, counterparty default can create credit losses, revenue timing itself is uncertain, import duties and tariff risk affect landed cost, and holding and opportunity costs shape the economics of a decision beyond its headline price.",
          "The paper addresses the problem of simultaneously selecting a logistics action for every shipment in a portfolio, accounting for both the expected financial value of each choice and its downside, tail-risk exposure — rather than treating each shipment's decision in isolation or optimizing on expected value alone.",
        ],
      },
      whyItMatters: {
        heading: "Why this matters",
        body: [
          "Expected value alone does not capture the shape of the outcome distribution — two decisions can have the same expected value while one carries a far worse worst-case outcome. The paper argues that a financial optimization objective built only on expected value is therefore insufficient for decisions where the downside genuinely matters.",
          "The framework incorporates Conditional Value-at-Risk (CVaR) to explicitly penalize negative tail outcomes alongside expected value — optimizing for financial value without ignoring the downside. This is not presented as a claim that CVaR is universally superior to expected-value optimization; it's the specific modeling choice this paper makes and evaluates.",
        ],
      },
      solution: {
        heading: "What the paper establishes",
        intro:
          "The paper introduces the Enterprise Financial Index (EFI) — combining expected financial value with a CVaR-based tail-risk penalty — and formulates shipment-level logistics decisions as a stochastic mixed-integer program solved under a capital budget constraint. Four findings from the paper's numerical experiment:",
        items: [
          "Risk regime changes can influence which action is selected for a given shipment",
          "CVaR introduces explicit tail-risk consideration into the decision objective, rather than optimizing on expected value alone",
          "The model can identify when the capital budget — rather than the underlying financial economics — becomes the binding constraint",
          "Macroeconomic stress can materially reduce the Enterprise Financial Index",
        ],
      },
      architecture: {
        heading: "Research architecture: from scenario inputs to a financial decision",
        intro:
          "The paper's described optimization pipeline, connecting simulated shipment-level outcomes to a portfolio-level financial decision. This is a research architecture — the paper's modeling and solving pipeline — not a deployed enterprise system.",
        flow: [
          "Scenario Inputs",
          "Financial Outcome Simulation",
          "Expected Value + CVaR",
          "EFI Calculation",
          "Action-Level Coefficients",
          "Binary Optimization",
          "Capital Constraint",
          "SCIP Solver",
          "Selected Shipment Actions",
          "Financial Decision",
        ],
        highlightRange: [10, 10],
        note: "Every stage here reflects the paper's described methodology — scenario simulation, EFI computation, and binary optimization under a capital constraint — not a running production pipeline.",
      },
      capabilitiesHeading: "Framework components",
      capabilities: [
        {
          title: "Scenario Model",
          description:
            "For each shipment s, candidate action a, and scenario ω, the model evaluates revenue, direct cost, delay penalty, credit loss, import duties / tariff risk, holding cost and opportunity cost, producing a scenario-level net financial outcome. The framework evaluates multiple possible scenarios before selecting an action for each shipment.",
        },
        {
          title: "Conditional Value-at-Risk (CVaR)",
          description:
            "Expected value asks what outcome to expect on average; CVaR asks what happens in the worst part of the outcome distribution. The paper estimates CVaR as the mean of the worst floor(N × α) scenarios out of N simulated scenarios.",
        },
        {
          title: "Enterprise Financial Index (EFI)",
          description:
            "The paper's central metric: EFI = E[V] − λ · |min(0, CVaRα)|, where V = R − C − P − L. λ controls how heavily the objective penalizes tail risk relative to expected value.",
        },
        {
          title: "Stochastic Mixed-Integer Program",
          description:
            "The portfolio-level problem maximizes total EFI across selected shipment-action pairs using a binary decision variable x(s,a) ∈ {0,1}. Constraint C1 allows at most one selected action per shipment; Constraint C2 caps total selected operational cost at the available capital budget; Constraint C3 enforces the binary domain of the decision variables.",
        },
        {
          title: "Risk Appetite Regimes",
          description:
            "The paper defines three canonical regimes: Conservative (λ = 2.0, α = 0.05), Balanced (λ = 1.0, α = 0.15) and Aggressive (λ = 0.3, α = 0.35). These are presented as the paper's parameterizations of the framework, not universal industry standards.",
        },
        {
          title: "Total Landed Cost",
          description:
            "An extended TLC formulation broadens the base financial outcome to account for import duties, tariff risk, hidden fees, demurrage, detention, port surcharges, inventory holding cost and opportunity cost — capturing the fuller economics of an international shipment decision.",
        },
        {
          title: "Budget Constraint Diagnostic",
          description:
            "A capital budget is considered tight when utilization exceeds 90% of the available budget. When tight, the optimizer may identify higher-EFI opportunities that cannot be selected because available capital is constrained — a useful treasury / liquidity diagnostic.",
        },
      ],
      aiApproach: {
        heading: "Where this sits relative to AI — and its connection to Fiscalogix",
        body: [
          "This is not an AI or machine-learning system. The decision layer is classical operations research: a stochastic mixed-integer program solved to a defined time limit by a deterministic solver (OR-Tools SCIP), not a trained model making probabilistic predictions.",
          "The paper describes this optimization layer as one component within a broader Fiscalogix architecture. Upstream, an AR Default Predictor produces loss scenarios that feed the EFI engine; the EFI engine and SMIP optimizer produce a recommended action; downstream, a RoutingAgent consumes that recommendation and a Brain Orchestrator aggregates decisions and resolves conflicts. This case study describes only the mathematical optimization layer — a research-to-system integration described in the paper, not a full walkthrough of the Fiscalogix product.",
        ],
      },
      evidenceModel: {
        heading: "The paper's illustrative numerical experiment",
        intro: "A three-shipment, three-action problem evaluated under 200 Monte Carlo scenarios:",
        steps: ["3 Shipments", "3 Candidate Actions (A / B / C)", "200 Monte Carlo Scenarios", "$150,000 Capital Budget", "Optimized Action Set"],
        note: "The paper reports two distinct figures that should not be conflated: the abstract states a broader 12–18% figure across the paper's full experimental scope, while the specific three-shipment / three-action balanced-regime comparison detailed in this numerical experiment reports 5.3% additional tail-risk protection against less than 3% reduction in expected EFI. This is the abstract-level reported result distinguished from the detailed numerical experiment result, as the paper itself distinguishes them.",
      },
      technicalArchitecture: {
        systemFlow: {
          heading: "Research architecture: shipment portfolio to decision output",
          intro:
            "The full pipeline described in the paper, from the shipment portfolio through scenario-based financial modeling to the final optimized action set — a research architecture, not a deployed enterprise system.",
          sources: ["Shipment Portfolio"],
          sourcesLabel: "Portfolio input",
          stages: [
            { label: "Candidate Actions", tone: "deterministic", items: ["Per-shipment action set (e.g. A / B / C)"] },
            { label: "Scenario Generation", tone: "deterministic", items: ["200 Monte Carlo scenarios"] },
            {
              label: "Financial Outcome Model",
              tone: "deterministic",
              items: ["Revenue", "Direct Cost", "Delay Penalty", "Credit Loss", "Duties / Tariffs", "Holding / Opportunity Cost"],
            },
            { label: "Expected Value + CVaR", tone: "deterministic", items: ["E[V]", "CVaRα — mean of worst floor(N×α) scenarios"] },
            { label: "Enterprise Financial Index", tone: "deterministic", items: ["EFI = E[V] − λ·|min(0, CVaRα)|"] },
            { label: "Binary Mixed-Integer Program", tone: "deterministic", items: ["x(s,a) ∈ {0,1}", "Constraints C1 / C2 / C3"] },
            { label: "OR-Tools SCIP Solver", tone: "deterministic", items: ["Deterministic 5-second solver time limit"] },
          ],
          businessApplication: ["Optimal / Feasible Action Set", "Decision Output"],
          boundaryNote: "This is a research architecture describing the paper's modeling and optimization pipeline — not a live, deployed enterprise system.",
        },
        backend: {
          heading: "Implementation",
          intro: "The paper's described reference implementation — as documented in the paper's appendix, not as a deployed service.",
          layers: [
            { name: "Language & Solver", current: ["Python", "Google OR-Tools", "SCIP"] },
            { name: "Scenario Generation", current: ["Monte Carlo simulation", "N = 200 scenarios"] },
            {
              name: "Optimization Encoding",
              current: ["1. EFI pre-computation", "2. Binary variable declaration", "3. Constraint encoding", "4. Objective encoding"],
            },
            { name: "Solver Configuration", current: ["Deterministic 5-second solver time limit"] },
          ],
          implementedLabel: "Described in the paper",
          extensionLabel: "Not part of the reference implementation",
        },
        dataModel: {
          heading: "Model indices and financial terms",
          note: "the index sets and financial-outcome terms as defined in the paper, not a database schema.",
          chain: ["Shipment (s)", "Candidate Action (a)", "Scenario (ω)", "Financial Outcome (V)", "EFI", "Binary Decision x(s,a)", "Selected Action"],
          dimensions: ["Shipment s", "Action a", "Scenario ω"],
          entities: [
            "Revenue (R)",
            "Direct Cost (C)",
            "Delay Penalty (P)",
            "Credit Loss (L)",
            "Import Duties",
            "Tariff Risk",
            "Hidden Fees",
            "Holding Cost",
            "Opportunity Cost",
            "CVaRα",
            "Capital Budget",
          ],
        },
        dataToAi: {
          heading: "From scenario outcomes to the Enterprise Financial Index",
          steps: ["Scenario Outcomes", "Expected Value E[V]", "Worst-Case Tail CVaRα", "Risk-Adjusted Penalty", "Enterprise Financial Index"],
          statement: "EFI = E[V] − λ · |min(0, CVaRα)|, where V = R − C − P − L",
        },
        trustBoundary: {
          heading: "What the optimization model does and does not do",
          flow: ["Shipment Portfolio", "Candidate Actions", "Scenario Evaluation", "EFI", "Optimization", "Selected Action"],
          canDo: [
            "Select at most one action per shipment (Constraint C1)",
            "Respect the total capital budget across all selected actions (Constraint C2)",
            "Maximize total EFI across the shipment portfolio",
            "Penalize tail-risk outcomes explicitly through CVaR, not just expected value",
            "Identify when the capital budget — rather than the underlying economics — is the binding constraint",
          ],
          cannotDo: [
            "Select more than one action for the same shipment — actions are mutually exclusive by construction (C1)",
            "Exceed the available capital budget (C2)",
            "Capture correlation across shipments — scenarios are modeled independently per shipment",
            "Switch risk regimes within a single optimization run — λ and α are fixed per run",
          ],
        },
      },
      architectureStatus: {
        heading: "What the paper establishes vs. its stated limitations",
        current: [
          "A stochastic mixed-integer formulation combining expected financial value and a CVaR-based tail-risk penalty into a single objective (EFI)",
          "An extended Total Landed Cost formulation covering duties, tariffs, hidden fees, holding and opportunity costs",
          "Three canonical risk-appetite regimes (Conservative, Balanced, Aggressive) with defined λ and α parameters",
          "A reference Python implementation of the EFI engine and SMIP optimizer, included in the paper's appendix",
          "A worked three-shipment, three-action numerical experiment under 200 Monte Carlo scenarios",
        ],
        extensible: [
          "Scenarios are modeled independently across shipments and do not capture cross-shipment correlation",
          "Full portfolio-level CVaR integration directly into the MIP is identified as a potential extension",
          "Risk regimes are currently fixed parameterizations rather than dynamically adjustable",
          "Gaussian-copula scenario generation is proposed as an extension for modeling correlated risk",
          "Dynamic risk-regime switching is proposed as a future extension",
        ],
        currentLabel: "What the paper establishes",
        extensibleLabel: "Limitations & proposed extensions",
      },
      technologies: [
        {
          category: "Optimization & Solving",
          items: ["Python", "Google OR-Tools", "SCIP"],
        },
        {
          category: "Simulation & Formulation",
          items: ["Monte Carlo simulation (N = 200 scenarios)", "Stochastic programming", "Mixed-integer programming", "Conditional Value-at-Risk (CVaR)"],
        },
        {
          category: "JEL Classification",
          items: ["C61", "G32", "L23", "C44"],
        },
        {
          category: "Keywords",
          items: [
            "Stochastic Programming",
            "Mixed-Integer Programming",
            "Conditional Value-at-Risk",
            "Supply Chain Finance",
            "Revenue Optimization",
            "Enterprise Financial Index",
            "Risk-Averse Optimization",
            "OR-Tools SCIP",
          ],
        },
      ],
      outcome: {
        heading: "A published research contribution, not a deployed product.",
        body: [
          "This case study documents an SSRN working paper — “CVaR-Constrained Revenue Optimization in Supply Chain Finance: A Stochastic Mixed-Integer Programming Framework with Scenario-Based Risk Decomposition” — authored by Jayavarshan Kuppusamy (Founder, Fiscalogix · Independent Researcher), dated June 2026. The paper includes a reference Python implementation of the EFI engine and SMIP optimizer in its appendix.",
          "This page represents a research contribution and mathematical decision framework — not a SaaS product, a generic AI chatbot, a dashboard showcase or a marketing landing page. Everything shown here — the formulation, the parameters, the reported results — is drawn directly from the paper.",
        ],
      },
      reflection: {
        heading: "What this paper is really about",
        body: [
          "It would be simpler to optimize a shipment portfolio purely for expected financial value and stop there — most portfolio-optimization exercises do exactly that. That's also the version that looks fine on average and fails exactly when a portfolio can least afford it: a cluster of delay penalties, a counterparty default, a tariff shock landing in the same quarter.",
          "This framework takes the harder path on purpose: every candidate action is evaluated across simulated scenarios, and the objective — the Enterprise Financial Index — explicitly penalizes the worst part of that distribution through CVaR, not just its average. Treating downside risk as a first-class term in the objective function, alongside a capital budget constraint that's honestly reported as sometimes binding, is what a shipment-level financial optimization system should look like when real capital is at stake.",
        ],
      },
    },
    order: 16,
  },
];
