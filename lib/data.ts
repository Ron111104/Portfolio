// All copy on the site lives here. Edit this file to keep the portfolio current.

export const profile = {
  name: "Ronak Chordia",
  email: "ronak.m.chordia@gmail.com",
  location: "Bengaluru, India",
  headline: "Software engineer with markets depth",
  intro:
    "I'm Ronak Chordia. I build AI and data products, and I work on interest-rate markets research at Futures First in Bengaluru.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Ron111104" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ronak-chordia/" },
  { label: "LeetCode", href: "https://leetcode.com/u/Ron1104/" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Toolkit", href: "#toolkit" },
];

export const about = [
  "I spent a year and a half at ProfitAngles taking a financial-intelligence platform from first screens to production: the front end, the APIs, the data layer and the models behind it.",
  "Since January 2026 I've been on the other side of the screen, researching short-term interest-rate futures and writing the Python tools I use to do it. I graduated in computer science from VIT Chennai in 2026.",
];

export const futuresFirst = {
  company: "Futures First",
  logo: "/logo-futures-first.png",
  role: "Market Analyst",
  period: "Jan 2026 – Present",
  place: "Bengaluru",
  points: [
    "Relative-value research on short-term interest-rate futures: regression hedge ratios, weighted correlation, stationarity tests and mean-reversion ranges.",
    "Python research tooling with Pandas, NumPy and SciPy on top of market-data REST APIs, plus a PyQt5 macro dashboard for monitoring the rates curve.",
    "Excel tools for trade journaling and daily risk review.",
  ],
};

export const profitAngles = {
  company: "ProfitAngles",
  logo: "/logo-profitangles.svg",
  role: "Software Developer",
  period: "Jun 2024 – Jan 2026",
  place: "Chennai",
  points: [
    "A financial-intelligence platform, built and shipped in a team of more than ten engineers.",
    "Worked across the front end, the APIs, the data layer and the models behind it.",
    "It covers 6,400+ tickers, shown as the dots below. The ripples are news arriving.",
  ],
  stats: [
    { value: "6.4k+", label: "tickers covered" },
    { value: "100k+", label: "news articles processed" },
  ],
  work: [
    {
      title: "Agents that explain themselves",
      body: "A 13-agent LangGraph workflow on GPT-4o and Claude that turns research into buy, hold or sell signals with the reasoning attached. A companion tool simulates analyst personas, then applies deterministic risk checks.",
      wide: true,
    },
    {
      title: "Plain English to SQL",
      body: "A fine-tuned GPT-4o-mini interface over roughly 6,900 per-ticker MySQL tables. It cut data lookup latency by about 65%.",
    },
    {
      title: "The platform itself",
      body: "More than 30 pages in Next.js and TypeScript, 76 backend-for-frontend routes and 25+ Django REST endpoints.",
    },
    {
      title: "Quant models from scratch",
      body: "A Gaussian HMM regime model, Kalman filters and Hurst estimators written in TypeScript with no ML library, alongside Black-Litterman optimisation and cointegration pairs trading.",
      wide: true,
    },
    {
      title: "Predictions, scored honestly",
      body: "A daily HMM and LSTM pipeline that grades its own forecasts against what happened. The retrospective study found the LSTM added no skill over the HMM alone.",
      wide: true,
    },
    {
      title: "Deploys in 5 minutes",
      body: "GitHub Actions pipelines to Vercel and SSH hosts, down from 30 minutes a release.",
    },
  ],
};

export const paper = {
  title: "Two memories, one forecast",
  body: "A dual-branch network for stock forecasting: a GRU reads the last 5 days while an LSTM reads the last 20. It outperformed ARIMA and the other baselines we tested, with preprocessing designed to keep future data out of training.",
  status: "First author. Manuscript under review.",
  href: "https://github.com/Ron111104/US_StockPredictions",
  facts: [
    { value: "1.64%", label: "mean absolute percentage error" },
    { value: "32", label: "US equities" },
    { value: "43", label: "engineered indicators" },
    { value: "5 + 20", label: "day input windows" },
  ],
};

export type Project = {
  id: "obscurix" | "planner" | "legalytics" | "fplmate";
  title: string;
  body: string;
  stack: string;
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    id: "obscurix",
    title: "Obscurix",
    body: "Finds and removes sensitive content from text and scanned documents, then rewrites what's left so it still reads well. Includes an admin analytics dashboard.",
    stack: "Next.js, Django, MongoDB, BART, spaCy, EasyOCR, Gemini, AWS EC2",
    live: "https://obscurix.vercel.app/",
    code: "https://github.com/Ron111104/Obscurix",
  },
  {
    id: "planner",
    title: "Strategy Planner",
    body: "A backtesting engine that follows each trade through its whole life, with sequential fills, stop management, walk-forward signals and 16 performance metrics.",
    stack: "Python, FastAPI, Pandas, Parquet, JavaScript",
  },
  {
    id: "legalytics",
    title: "Legalytics",
    body: "Legal research by meaning instead of keyword: semantic retrieval over case documents, with summaries from a fine-tuned T5 model.",
    stack: "FastAPI, Next.js, PyTorch, FAISS, SentenceTransformers, spaCy",
    live: "https://legalytics.vercel.app/",
    code: "https://github.com/Ron111104/LEGALYTICS",
  },
  {
    id: "fplmate",
    title: "FPLMate",
    body: "Decision support for Fantasy Premier League: predicted player ratings and squad optimisation. Still in development.",
    stack: "Next.js, Django, scikit-learn",
    live: "https://fplmate.vercel.app/",
    code: "https://github.com/Ron111104/fplmate_frontend",
  },
];

export const toolkit = [
  { area: "Languages", items: "Python, TypeScript, JavaScript, SQL, C++, Java" },
  { area: "Web and APIs", items: "Next.js, React, Django, FastAPI, Node.js, Express" },
  { area: "AI and ML", items: "PyTorch, TensorFlow, scikit-learn, Hugging Face Transformers, LangGraph, spaCy, FAISS, OpenAI, Anthropic and Gemini APIs" },
  { area: "Data and quant", items: "MySQL, MongoDB, Supabase, Pandas, NumPy, SciPy, statsmodels, cvxpy" },
  { area: "Cloud and delivery", items: "AWS EC2, GCP, Firebase, Vercel, GitHub Actions, Git" },
];

export const education = [
  {
    title: "B.Tech, Computer Science and Engineering",
    place: "Vellore Institute of Technology, Chennai",
    period: "2022 – 2026",
    note: "CGPA 9.19 / 10. Microsoft Innovations Club and Google Developer Student Club.",
  },
  {
    title: "Grade 12",
    place: "PSBB Millennium School, Chennai",
    period: "2022",
    note: "95.8%",
  },
];

export const certifications = [
  {
    name: "Natural Language Processing Specialization",
    issuer: "DeepLearning.AI, 2025",
    href: "https://www.coursera.org/account/accomplishments/specialization/MEZ58UQ232QD",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "DeepLearning.AI, 2024",
    href: "https://www.coursera.org/account/accomplishments/specialization/6IOP1W8NAFQL",
  },
  {
    name: "Machine Learning Specialization",
    issuer: "Stanford Online, 2024",
    href: "https://www.coursera.org/account/accomplishments/specialization/L9A7Z4WXDBS8",
  },
  {
    name: "Full Stack Web Development",
    issuer: "Apna College, 2024",
    href: "https://mycourse.app/VuHJZ1mU7XqwqfpF8",
  },
];
