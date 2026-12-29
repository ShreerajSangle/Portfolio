// All content sourced directly from Shreeraj Sangle's profile document.
// Fields marked "placeholder" below are clearly labeled — no invented facts.

import type { ShotName } from "./shots";

export const profile = {
  name: "Shreeraj Sangle",
  roleShort: "AI & Full-Stack",
  roleLine: "Product Builder",
  location: "Dublin, Ireland",
  homeBase: "Mumbai, India",
  email: "shreerajsangle0@gmail.com",
  linkedin: "https://linkedin.com/in/shreeraj-sangle",
  github: "https://github.com/ShreerajSangle",
  phone: null as string | null, // not confirmed in source profile

  tagline:
    "MSc in Artificial Intelligence graduate combining machine learning engineering, full-stack product development, data analytics, and hands-on retail operations experience.",

  summary:
    "Builds end-to-end AI and web products independently — from an MSc-thesis mental-health assistant to consumer-facing apps and interactive brand campaign websites — using Python, TypeScript/React, FastAPI, PostgreSQL/Supabase, and modern LLM APIs (OpenAI, Groq).",

  grounding:
    "Grounded in real operational experience: Retail Analyst at Lidl Ireland (weekly KPI/trading analysis, workforce planning input, and annual business-planning contributions), with experience in data reporting internships across BFSI, pharma, and retail client accounts, and a freelance stint managing social media partnerships and sponsorship negotiation.",

  goal: "Actively job-searching across Data/BI Analyst and junior AI/ML Engineer roles — while building toward independent entrepreneurship in AI, sports, or agriculture technology, with an eventual return to India.",
} as const;

/** Quick facts strip. Every value is backed by content elsewhere on the site. */
export const quickFacts = [
  { value: "3", label: "Internships completed" },
  { value: "6", label: "Projects shipped" },
  { value: "MSc AI", label: "National College of Ireland" },
] as const;

export type EducationItem = {
  school: string;
  location: string;
  degree: string;
  period: string;
  detail: string;
  coursework: string[];
};

export const education: EducationItem[] = [
  {
    school: "National College of Ireland",
    location: "Dublin, Ireland",
    degree: "MSc Artificial Intelligence",
    period: "2025",
    detail:
      "Thesis: SoulSense — a text-based mental-health assistant with four AI personas and crisis-language flags.",
    coursework: [
      "Machine Learning",
      "NLP",
      "Data Mining",
      "Statistics for AI",
      "Data Governance & Ethics",
      "Intelligent Agents & Process Automation",
      "AI-Driven Decision Making",
    ],
  },
  {
    school: "University of Mumbai",
    location: "India",
    degree: "BE Electronics & Computer Science",
    period: "Oct 2021 – May 2024",
    detail: "",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Embedded Systems",
    ],
  },
  {
    school: "University of Mumbai",
    location: "India",
    degree: "Diploma in Computer Engineering",
    period: "Aug 2018 – May 2021",
    detail: "",
    coursework: [
      "Programming Fundamentals (C)",
      "Data Structures",
      "OOP (Java)",
      "Web Technologies",
      "Microprocessors",
    ],
  },
];

/** Something a visitor can inspect. The caption says what it shows and where it comes from. */
export type Proof = { caption: string; source?: { label: string; href: string } } & (
  | { kind: "shot"; name: ShotName; alt: string }
  | { kind: "video"; name: "job-tracker-import" | "closet-iq-generate"; label: string }
  | { kind: "notebook"; alt: string }
  | { kind: "week" | "personas" | "outfits" | "forecast" | "horizons" | "latency" | "risk" }
  | { kind: "flow"; steps: { title: string; detail: string }[] }
);

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  /** One line, shown on the homepage and used in the page description. */
  oneLiner: string;
  /** Used instead of the case study below when there is nothing to inspect yet. */
  description?: string;
  problem?: string;
  contribution?: string;
  /** The outcome in a sentence, shown beside the lead proof. */
  result?: string;
  /** The first thing a visitor sees, on the homepage and the case study. */
  lead?: Proof;
  /** Claims on the case study, each with the evidence that supports it. */
  evidence?: { claim: string; detail: string; proof: Proof }[];
  tech: string[];
  /** Size on the homepage. Two "half" projects in a row sit side by side. */
  layout: "large" | "half" | "full";
  links?: { label: string; href: string }[];
  gradient: string;
};

const STOCK_REPO =
  "https://github.com/ShreerajSangle/Multi--Horizon-Stock-Price-Forecasting-using-ARIMA-XGBoost-and-LSTM.";
const BIKES_REPO = "https://github.com/ShreerajSangle/Annual-Bicycle-Counts-for-Key-Dublin-Locations-2023-";
const JOBS_REPO = "https://github.com/ShreerajSangle/Job-Tracker";
const CLOSET_REPO = "https://github.com/ShreerajSangle/Closet-IQ";

/** Numbers below come from each project's own code, notebook or report. Add a
 * claim only together with the proof for it. */
export const projects: Project[] = [
  {
    slug: "job-tracker",
    title: "AI Job Application Tracker",
    subtitle: "Full-Stack Job Search App with LLM-Powered Auto-Fill",
    oneLiner: "A self-directed full-stack app that auto-fills job applications from a link, live and on GitHub.",
    problem: "Tracking a job search means retyping every posting by hand and losing sight of what needs a follow-up.",
    contribution:
      "I built it end to end: the React app, the Supabase database and its access rules, and the import service that reads a job page and fills in the form.",
    result: "Paste a link and the role, company, location and description fill themselves in, ready to review.",
    lead: {
      kind: "shot",
      name: "job-tracker-counter",
      alt: "Job Application Counter screen. Days left 61, applied 13, rejections 2, interviews 4.",
      caption:
        "The app’s counter screen. It counts down the days left in your search and totals applications, rejections and interviews straight from your saved applications, so there is nothing to tally by hand. Shown with demo data.",
    },
    evidence: [
      {
        claim: "A job link becomes a tracked application",
        detail:
          "The service reads structured data on the page first, then uses Groq to tidy it up when a key is set. Nothing is saved until you review it.",
        proof: {
          kind: "video",
          name: "job-tracker-import",
          label: "Recording: pasting a job link, importing its details and saving the application",
          caption:
            "Nine seconds, no sound. Recorded locally with demo companies; the details come from the app’s own page parser, without the Groq step.",
        },
      },
      {
        claim: "The pipeline is visible at a glance",
        detail: "Every application has a status, and older ones are marked for a follow-up.",
        proof: {
          kind: "shot",
          name: "job-tracker-list",
          alt: "Applications table listing company, role, location, status and date, with filters for each status.",
          caption: "Applications list with demo companies.",
        },
      },
      {
        claim: "Imports are checked before anything is fetched",
        detail:
          "Opening links supplied by users is risky for a server, so each request passes these steps. All 55 of the project’s automated tests pass (December 2026).",
        proof: {
          kind: "flow",
          caption: "Drawn from the import service and the database migrations.",
          source: { label: "Read the import code", href: `${JOBS_REPO}/tree/main/api` },
          steps: [
            { title: "Signed in?", detail: "The session is verified, and imports are rate-limited" },
            { title: "Safe address?", detail: "Private and reserved network addresses are refused" },
            { title: "Read the page", detail: "Structured data first, then the language model" },
            { title: "Review and save", detail: "Database rules limit each person to their own rows" },
          ],
        },
      },
    ],
    layout: "large",
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Supabase", "Groq"],
    links: [
      { label: "Live site", href: "https://job-tracker-iota-wheat.vercel.app/dashboard" },
      { label: "GitHub", href: JOBS_REPO },
    ],
    gradient: "from-[#0a0a0a] via-[#333333] to-[#646464]",
  },
  {
    slug: "mental-health-assistant",
    title: "SoulSense Mental Health Assistant",
    subtitle: "Persona-based support with risk flags — MSc thesis",
    oneLiner: "A text-based mental-health companion with four AI personas and crisis-language flags.",
    problem:
      "Mental-health support is often costly or slow to reach, and most chatbots give no reason for what they say.",
    contribution:
      "I designed and built the whole app for my MSc thesis: the React interface, API servers, PostgreSQL schema, persona prompts, and the rule-based emotion and risk checks.",
    result:
      "With 10 simulated users at once, standard endpoints answered in 35–48 ms and AI chat in 1.45 seconds.",
    lead: {
      kind: "personas",
      caption:
        "Pick a companion to see its role and style. Redrawn for this page from the app’s persona picker; each one has its own prompt and memory.",
    },
    evidence: [
      {
        claim: "Four companions, one app",
        detail: "People choose who they want to talk to. The choice sets the tone, the prompt and the memory for that chat.",
        proof: {
          kind: "shot",
          name: "soulsense-personas",
          alt: "SoulSense persona picker showing Dr. Sarah, Alex, Marcus and Maya, each with a role and a button to start a chat.",
          caption: "The persona picker in the app, captured locally.",
        },
      },
      {
        claim: "Everyday requests stay under 50 ms",
        detail:
          "I load-tested the API with 1, 5 and 10 simulated users. Chat is slower because every reply waits for the language model.",
        proof: { kind: "latency", caption: "Average response time in milliseconds, from table 6-4 of the thesis. Simulated load, not live users." },
      },
      {
        claim: "It names the emotion and flags crisis language",
        detail:
          "A rule-based check reads each message before the reply is written, so the reason for a flag is always a visible phrase rather than a hidden score.",
        proof: { kind: "risk", caption: "Actual output of the app’s detector on three sample sentences." },
      },
      {
        claim: "Conversation, storage and AI are separate layers",
        detail: "The language model can be swapped without touching the interface or the stored history.",
        proof: {
          kind: "flow",
          caption: "Path of one chat message, drawn from the thesis architecture and the code.",
          steps: [
            { title: "Chat interface", detail: "React, TanStack Query" },
            { title: "API server", detail: "Express routes validate the message and save it" },
            { title: "Emotion and risk check", detail: "Rules find the emotion and any crisis phrases" },
            { title: "Persona reply", detail: "Language model through OpenRouter, with that persona’s history" },
            { title: "PostgreSQL", detail: "Reply, detected tone and session stored through Drizzle" },
          ],
        },
      },
    ],
    layout: "half",
    tech: ["React", "TypeScript", "Express", "FastAPI", "PostgreSQL", "LLM integration"],
    gradient: "from-[#1a0500] via-[#c10801] to-[#f16001]",
  },
  {
    slug: "closet-iq",
    title: "Closet IQ",
    subtitle: "AI-Assisted Wardrobe & Outfit Recommendation App",
    oneLiner: "A wardrobe organiser recommending outfits by seasonal colour theory, occasion, and weather.",
    problem: "Knowing which of your own clothes work together, for your colouring, the occasion and the weather.",
    contribution:
      "I designed the app from scratch and chose a rules-based engine over machine learning: it is fast, needs no training data, and every score can be explained.",
    result: "From 13 sample items, the engine scores every combination and returns 15 outfits, the best at 97 out of 100.",
    lead: {
      kind: "outfits",
      caption:
        "Pick an outfit to see its pieces, score and occasions. Drawn for this page from the engine’s real output for the sample wardrobe.",
    },
    evidence: [
      {
        claim: "Outfits come from the wardrobe in one step",
        detail: "Generation runs in the browser, so results appear at once and can be filtered by occasion.",
        proof: {
          kind: "video",
          name: "closet-iq-generate",
          label: "Recording: opening the wardrobe, generating outfits and filtering them by occasion",
          caption: "No sound. Recorded locally with the project’s 13 sample items.",
        },
      },
      {
        claim: "The scoring is readable, not a black box",
        detail: "The engine is 535 lines of plain rules, so any score can be traced back to the rule behind it.",
        proof: {
          kind: "flow",
          caption: "What the outfit engine does, in order.",
          source: { label: "Read the engine", href: `${CLOSET_REPO}/blob/main/src/lib/outfitGenerator.ts` },
          steps: [
            { title: "Combine", detail: "Every top, bottom and shoe, with and without a jacket" },
            { title: "Rule out", detail: "Pairings that clash or cannot be layered" },
            { title: "Score", detail: "Colour, skin tone, pattern, shoes and style, out of 100" },
            { title: "Keep the best", detail: "Scores of 70 and above, with at most three per top" },
            { title: "Label", detail: "Occasions worked out from the finished outfit" },
          ],
        },
      },
    ],
    layout: "half",
    tech: ["React 19", "TanStack", "Supabase", "Groq", "Tailwind"],
    links: [{ label: "GitHub", href: CLOSET_REPO }],
    gradient: "from-[#0a0a0a] via-[#5c2e00] to-[#6b4526]",
  },
  {
    slug: "dublin-bike-traffic",
    title: "Dublin City Bicycle Traffic Forecasting",
    subtitle: "Time-Series Analysis for Evidence-Based Urban Mobility Planning",
    oneLiner: "Dublin’s 2023 cycling counts, analysed hour by hour to support urban mobility planning.",
    problem: "Where and when do people cycle in Dublin, and can the pattern support planning decisions?",
    contribution:
      "I cleaned a year of hourly counts from 12 counters, handled outliers and gaps from counters out of service, and built ARIMA and Random Forest models.",
    result:
      "Weekday commuting stands out: Tuesday at 08:00 averages 1,190 cyclists an hour, more than twice the busiest weekend hour.",
    lead: {
      kind: "week",
      caption: "Average cyclists per hour across the seven counters with a full year of data. Brighter means busier. Drawn for this page from the project’s 2023 dataset.",
      source: { label: "Dataset and notebook", href: BIKES_REPO },
    },
    evidence: [
      {
        claim: "Random Forest estimated the combined count closely",
        detail:
          "It scored an R² of 0.97 on the 20% of days it had not seen, with one reading per day. It estimates the total from the individual counters at the same moment, so this measures fit, not a forecast of future days.",
        proof: {
          kind: "notebook",
          alt: "Scatter plot of actual against predicted total cyclists. The points sit close to the diagonal line of perfect prediction.",
          caption: "Original chart from the project notebook.",
          source: { label: "Open the notebook", href: `${BIKES_REPO}/blob/main/main.ipynb` },
        },
      },
    ],
    layout: "full",
    tech: ["Python", "Pandas", "ARIMA", "Random Forest", "Seaborn"],
    links: [{ label: "GitHub", href: BIKES_REPO }],
    gradient: "from-[#000000] via-[#4a1a00] to-[#e85002]",
  },
  {
    slug: "stock-market-prediction",
    title: "Multi-Horizon Stock Market Prediction System",
    subtitle: "Comparative forecasting — ARIMA, XGBoost & LSTM",
    oneLiner: "Three forecasting models compared over 1, 5 and 20 days, for any of the 100 largest S&P 500 companies.",
    problem: "How far ahead can price history alone forecast a stock?",
    contribution:
      "I built the data pipeline, engineered the technical indicators (EMA, RSI, MACD, Bollinger Bands), and trained and evaluated all three models on the same time-ordered split.",
    result:
      "Shorter forecasts were more accurate: on Amazon, the typical error rose from $19 at 1 day to $26 at 20 days. Direction stayed near 50%, so this is a model comparison, not a trading signal.",
    lead: {
      kind: "forecast",
      caption:
        "Pick a horizon to compare the combined forecast for Amazon made on 14 April 2025. Bars show the 95% range, dots the forecast.",
      source: { label: "Results in the README", href: `${STOCK_REPO}#readme` },
    },
    evidence: [
      {
        claim: "Longer forecasts were less accurate",
        detail:
          "Error grew at every step. Direction stayed just under 50%, which is why I read this as a model comparison and not a trading signal.",
        proof: {
          kind: "horizons",
          caption: "Amazon test results, averaged across the three models. Typical error is RMSE in US dollars.",
          source: { label: "Results in the README", href: `${STOCK_REPO}#readme` },
        },
      },
      {
        claim: "One pipeline feeds every model",
        detail:
          "It covers 384,400 daily rows from January 2010 to April 2025. Each model trains on the first 70% of a stock’s history and is tested on the last 30%.",
        proof: {
          kind: "flow",
          caption: "Steps in the project notebook, in order.",
          source: { label: "Open the notebook", href: `${STOCK_REPO}/blob/main/test_final.ipynb` },
          steps: [
            { title: "Collect", detail: "Daily prices for the top 100 companies by market value" },
            { title: "Clean", detail: "Drop empty rows, fill gaps per company: 374,090 rows left" },
            { title: "Add features", detail: "5 days of lags, RSI, EMA, MACD, Bollinger Bands" },
            { title: "Train", detail: "ARIMA (5,1,0), XGBoost with 100 trees, LSTM with 50 units" },
            { title: "Evaluate", detail: "RMSE, MAE and directional accuracy at 1, 5 and 20 days" },
          ],
        },
      },
    ],
    layout: "large",
    tech: ["Python", "XGBoost", "LSTM", "TensorFlow", "Pandas"],
    links: [{ label: "GitHub", href: STOCK_REPO }],
    gradient: "from-[#050505] via-[#333333] to-[#646464]",
  },
  {
    slug: "comet",
    title: "COMET",
    subtitle: "Interactive Brand Campaign & E-Commerce Website",
    oneLiner: "An AI-tools-only animated e-commerce campaign site for a sneaker brand collaboration.",
    description:
      "An AI-tools-only marketing/product build: a high-end, animated e-commerce campaign site for a sneaker brand themed around an urban endless-runner universe, with a Subway Surfers brand collaboration.",
    layout: "half",
    tech: ["Supabase", "Razorpay", "Veo 3.1", "Suno AI", "Captions"],
    gradient: "from-[#000000] via-[#c10801] to-[#333333]",
  },
];

export type ExperienceItem = {
  /** Used in links such as /#role-techigent. */
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
};

/** Shown in exactly this order: internships, then Lidl, then the remaining roles. */
export const experience: { title: string; roles: ExperienceItem[] }[] = [
  {
    title: "Internships",
    roles: [
      {
        id: "techigent",
        company: "Techigent Technologies",
        location: "Mumbai, India",
        role: "Data Analyst (Intern)",
        period: "Jan 2024 – Jun 2024",
        bullets: [
          "Pulled and consolidated records from CRM systems and offline sources (spreadsheet exports, flat files) across BFSI, pharma, and retail client accounts, building a repeatable extraction process for recurring reporting cycles.",
          "Used Power Query and Excel to standardise inconsistent field formats, deduplicate overlapping records, and reconcile mismatched entries across multiple source systems before reporting.",
          "Built and maintained Power BI dashboards and reports delivering management information (MI) to client stakeholders, turning raw operational/transactional data into recurring, business-ready reporting packs.",
          "Worked hands-on with the Apollo Hospital account (pharma/healthcare) — performed ETL, cleaning, extraction, and visualisation in Excel/Python/SQL on operational and reporting data; data/reporting work only, non-clinical, no involvement in healthcare decision-making.",
          "Worked hands-on with the Bonkers Corner account (retail) — applied the same ETL/cleaning/visualisation workflow using Excel/Python/SQL to retail sales and operations data.",
          "Queried and validated data using SQL, cross-checking source-to-report consistency before hand-off to catch discrepancies ahead of client-facing deadlines.",
        ],
      },
      {
        id: "poka",
        company: "Poka Sensor Technologies",
        location: "Khopoli, Maharashtra",
        role: "Software Developer (Intern)",
        period: "May 2023 – Oct 2023",
        bullets: [
          "Built REST API endpoints using FastAPI to expose sensor data and application logic to the frontend and to third-party integration partners.",
          "Integrated a React frontend with backend APIs to surface industrial sensor data in a usable interface for internal and partner use.",
          "Worked on industrial sensor integration — connecting hardware sensor data feeds into the software stack for downstream processing and display.",
          "Handled third-party partner API integration, working through authentication, data-format mismatches, and integration testing to connect external systems.",
          "Debugged and tested API endpoints and integration points across the sensor-to-application data pipeline.",
          "Picked up FastAPI and an existing sensor-integration codebase quickly as an intern, contributing to a live, production-adjacent codebase within an industrial technology company.",
        ],
      },
      {
        id: "pantech",
        company: "Pantech Solutions",
        location: "Mumbai, India",
        role: "Data Science (Intern)",
        period: "Jun 2022 – Aug 2022",
        bullets: [
          "Trained and evaluated 3 supervised models (Logistic Regression, Random Forest, SVM) in scikit-learn on datasets of 10K–50K records, reaching up to 88% test accuracy.",
          "Performed end-to-end EDA in Python (Pandas, Seaborn) covering feature engineering, outlier detection, and correlation analysis, lowering model training error by 15%.",
          "Documented preprocessing steps, hyperparameters, and evaluation results for reproducibility.",
        ],
      },
    ],
  },
  {
    title: "Other roles",
    roles: [
      {
        id: "lidl",
        company: "Lidl Ireland",
        location: "Bray, Ireland",
        role: "Retail Analyst",
        period: "Jun 2025 – Sep 2026",
        bullets: [
          "Analysed weekly store KPI and trading reports against performance targets, identifying variances and interpreting their significance to provide store management with relevant insights for operational reviews and planning discussions.",
          "Supported workforce planning for a 6–7-person team, contributing staffing input alongside management and drawing on trading performance and frontline operational requirements to inform day-to-day staffing discussions.",
          "Contributed to annual business planning by reviewing store performance findings with the management team, helping connect weekly trading results and target variances with longer-term operational priorities and staffing considerations.",
          "Collaborated with store management to interpret KPI findings in the context of daily retail operations, contributing frontline observations to discussions about performance gaps and operational needs to support data-informed decision-making.",
        ],
      },
      {
        id: "healthy-trends",
        company: "Healthy Trends",
        location: "Dublin, Ireland",
        role: "Sales Assistant",
        period: "Dec 2024 – Apr 2025",
        bullets: [
          "Sold non-prescription health products including vitamins, minerals (e.g. magnesium), supplements, and juices.",
        ],
      },
      {
        id: "freelance",
        company: "Freelance",
        location: "Remote",
        role: "Social Media & Partnerships Manager",
        period: "2022 – 2024",
        bullets: [
          "Managed end-to-end coordination of brand sponsorship engagements — negotiating terms, tracking deliverables, liaising between client and external brand partners.",
          "Maintained invoicing and payment tracking across multiple concurrent sponsorship deals.",
          "Tracked growth and engagement analytics across campaigns and reported results back to the client and partners.",
        ],
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming & Databases",
    evidence: [
      { label: "Stock prediction", to: "/projects/stock-market-prediction", shows: "Python, Pandas, NumPy" },
      { label: "Job tracker", to: "/projects/job-tracker", shows: "TypeScript, SQL, PostgreSQL" },
    ],
    items: [
      "Python",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "C++",
      "TypeScript",
      "JavaScript",
      "Pandas",
      "NumPy",
      "SciPy",
      "Git/GitHub",
    ],
  },
  {
    title: "Data & Analytics",
    evidence: [
      { label: "Techigent internship", to: "/#role-techigent", shows: "ETL, Power Query, Excel" },
      { label: "Dublin bicycles", to: "/projects/dublin-bike-traffic", shows: "Cleansing, EDA, ARIMA" },
    ],
    items: [
      "ETL Pipelines",
      "Data Modelling",
      "Data Cleansing",
      "EDA",
      "Statistical Analysis",
      "A/B Testing",
      "Power Query",
      "Excel (Advanced)",
      "Time-series forecasting (ARIMA-family)",
    ],
  },
  {
    title: "BI & Reporting",
    evidence: [
      { label: "Techigent internship", to: "/#role-techigent", shows: "Power BI, client reporting" },
      { label: "Dublin bicycles", to: "/projects/dublin-bike-traffic", shows: "Matplotlib, Seaborn" },
    ],
    items: [
      "Power BI",
      "Tableau",
      "DAX",
      "Automated Reporting",
      "KPI Dashboards",
      "Matplotlib",
      "Seaborn",
      "Plotly",
    ],
  },
  {
    title: "Machine Learning & AI",
    evidence: [
      { label: "Stock prediction", to: "/projects/stock-market-prediction", shows: "XGBoost, LSTM, TensorFlow" },
      { label: "SoulSense", to: "/projects/mental-health-assistant", shows: "LLM integration, prompts" },
      { label: "Pantech internship", to: "/#role-pantech", shows: "Supervised learning, scikit-learn" },
    ],
    items: [
      "Supervised/Unsupervised Learning",
      "Deep Learning (CNNs, LSTM, Transformers)",
      "NLP (spaCy, Hugging Face)",
      "Time Series Forecasting",
      "scikit-learn",
      "TensorFlow",
      "PyTorch",
      "XGBoost",
      "LightGBM",
      "LLM integration (OpenAI, Groq)",
      "Prompt engineering",
      "Model evaluation",
    ],
  },
  {
    title: "Software & Cloud",
    evidence: [
      { label: "Job tracker", to: "/projects/job-tracker", shows: "React, Supabase, Vercel" },
      { label: "Closet IQ", to: "/projects/closet-iq", shows: "TanStack, Google OAuth" },
      { label: "Poka internship", to: "/#role-poka", shows: "FastAPI, partner APIs" },
    ],
    items: [
      "REST APIs (FastAPI, Flask)",
      "React (18/19)",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack",
      "Vite",
      "Node",
      "Docker",
      "CI/CD (GitHub Actions)",
      "Linux",
      "AWS (EC2, S3, Lambda, RDS, IAM)",
      "Vercel",
      "Supabase",
      "Appwrite",
      "Razorpay",
      "Google OAuth",
    ],
  },
  {
    title: "Ways of Working",
    evidence: [
      { label: "Techigent internship", to: "/#role-techigent", shows: "Stakeholder reporting" },
      { label: "Pantech internship", to: "/#role-pantech", shows: "Technical documentation" },
    ],
    items: ["Agile/Scrum", "Jira", "Confluence", "Technical Documentation", "Stakeholder Reporting"],
  },
] as const;

export const services = [
  {
    title: "AI & Machine Learning",
    description:
      "LLM integration (OpenAI, Groq), prompt engineering, and evaluation harnesses for real products — not just notebooks.",
  },
  {
    title: "Full-Stack Development",
    description:
      "End-to-end web apps with React/TypeScript frontends and FastAPI/Supabase backends, from architecture through deployment.",
  },
  {
    title: "Data & Business Analytics",
    description:
      "Data cleaning, reconciliation, forecasting, and Power BI/Excel reporting that turns raw operational data into business-ready insight.",
  },
  {
    title: "Retail Operations & Planning",
    description:
      "Hands-on floor operations experience — KPI tracking, stock management, and business-planning input grounded in a real retail environment.",
  },
] as const;

export const interests = [
  "Formula 1",
  "Tennis & Test cricket",
  "Football",
  "Fashion & personal style",
  "Music across genres — from Arijit Singh to Metallica",
] as const;
