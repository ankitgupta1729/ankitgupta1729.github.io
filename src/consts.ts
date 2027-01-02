// Central site configuration. Edit values here to rebrand the whole site.

export const SITE = {
  name: "Polymath",
  tagline: "Understand how things work, from atoms to algorithms.",
  description:
    "Polymath is a free home for curious people: clear explainers across 22 subjects, from mathematics and physics to AI and medicine, with daily news, interactive labs, exam practice and an assistant you can ask anything.",
  // Set SITE_URL / BASE at build time when you deploy somewhere else.
  url: (process.env.SITE_URL as string) || "https://ankitgupta1729.github.io",
  author: "Ankit Gupta",
  email: "ankitgupta1729@gmail.com",
  locale: "en",
};

// Optional: a real shared "likes" database via Supabase (free tier). Leave
// blank to use a per-visitor localStorage fallback (great for demo/showcase).
// When set, like counts are global and persist across all visitors.
// Setup SQL is documented in the README.
export const SUPABASE = {
  url: "https://bcgpurvuwmvljbqmaqwm.supabase.co",
  anonKey: "sb_publishable_zIXsjL-F4dixk81WlVwWkQ_rU6YclKM", // publishable/anon key — safe to ship; protected by RLS
};

// Login options. List ONLY the social providers you've actually enabled in
// Supabase (Authentication → Providers). Anything not listed here is hidden,
// so visitors never hit a "provider is not enabled" error page.
// e.g. once GitHub works, use: providers: ["github"]
export const AUTH = {
  emailPassword: true,
  // New accounts by email need a confirmation message, and Supabase's built-in mail only reaches the project's own team.
  // Set this to true once a custom SMTP sender is added in Supabase (Authentication, Emails, SMTP settings).
  emailSignup: false,
  providers: ["github", "google"] as ("google" | "github" | "facebook")[],
};

// "Ask Poly", the site assistant. It answers from the site's own content and
// from free live look-ups (public/poly-live.js), and can load an open-weight
// chat model that runs on the visitor's own device through Transformers.js.
export const AI = {
  enabled: true,
  // The hosted open-weight model: the address of the Cloudflare Worker in
  // server/ask-poly, which holds no key and stops at its free daily allowance
  // instead of charging. Leave url empty to run without it.
  host: { url: "https://ask-poly.ankitgupta1729.workers.dev/", name: "Gemma 4 26B" },
  // In order of preference. `device: "webgpu"` entries are offered only when the
  // browser really has a usable graphics adapter; "wasm" ones run on any processor.
  models: [
    { id: "onnx-community/Qwen3-0.6B-ONNX", name: "Qwen3 0.6B", mb: 570, device: "webgpu", dtype: "q4f16", f16: true },
    { id: "onnx-community/Llama-3.2-1B-Instruct-ONNX", name: "Llama 3.2 1B", mb: 1090, device: "webgpu", dtype: "q4f16", f16: true },
    { id: "onnx-community/Qwen2.5-0.5B-Instruct", name: "Qwen2.5 0.5B", mb: 512, device: "wasm", dtype: "q8", f16: false },
    { id: "HuggingFaceTB/SmolLM2-360M-Instruct", name: "SmolLM2 360M", mb: 364, device: "wasm", dtype: "q8", f16: false },
  ],
};

export const SOCIAL = {
  github: "https://github.com/ankitgupta1729",
  linkedin: "https://www.linkedin.com/in/ankit-gupta-05aa6b87",
  gateoverflow: "https://gateoverflow.in/user/ankitgupta.1729",
  huggingface: "https://huggingface.co/ankitgupta1729",
  email: "mailto:ankitgupta1729@gmail.com",
  // Render only if set.
  twitter: "",
  youtube: "",
  rss: "/rss.xml",
};

// The person behind the site — shown on the homepage ("Meet the creator"), /about, the hero and the footer.
// Only facts stated by the author belong here.
export const CREATOR = {
  name: "Ankit Gupta",
  avatar: "https://github.com/ankitgupta1729.png?size=320",
  alma: "Indian Statistical Institute (ISI), Kolkata",
  almaShort: "ISI Kolkata",
  almaUrl: "https://www.isical.ac.in",
  headline: "ISI Kolkata alumnus · builder of Polymath",
  bio: "I'm Ankit Gupta, an alumnus of the Indian Statistical Institute (ISI), Kolkata. I built Polymath and the apps on this site — free, open learning resources and tools from AI and mathematics to medicine, politics and exam preparation.",
  email: "ankitgupta1729@gmail.com",
  links: [
    { key: "linkedin", label: "LinkedIn", handle: "ankit-gupta-05aa6b87", href: "https://www.linkedin.com/in/ankit-gupta-05aa6b87", note: "Professional profile" },
    { key: "github", label: "GitHub", handle: "@ankitgupta1729", href: "https://github.com/ankitgupta1729", note: "Code, notebooks & learning repos" },
    { key: "instagram", label: "Instagram", handle: "@ankit_gupta.1729", href: "https://www.instagram.com/ankit_gupta.1729/", note: "@ankit_gupta.1729" },
    { key: "gateoverflow", label: "GATE Overflow", handle: "ankitgupta.1729", href: "https://gateoverflow.in/user/ankitgupta.1729", note: "GATE CSE answers & discussions" },
    { key: "huggingface", label: "Hugging Face", handle: "ankitgupta1729", href: "https://huggingface.co/ankitgupta1729", note: "AI apps & Spaces" },
    { key: "email", label: "Gmail", handle: "ankitgupta1729@gmail.com", href: "mailto:ankitgupta1729@gmail.com", note: "Say hello" },
  ],
} as const;

// The knowledge domains the site covers. `slug` drives /categories/<slug>.
export const CATEGORIES = [
  { slug: "ai", name: "Artificial Intelligence", group: "Computing and data", icon: "🤖", color: "#2a3bd1", blurb: "From neural nets to agents and alignment." },
  { slug: "machine-learning", name: "Machine Learning", group: "Computing and data", icon: "📈", color: "#0b74b8", blurb: "Models, training, evaluation and intuition." },
  { slug: "data-science", name: "Data Science", group: "Computing and data", icon: "🔬", color: "#08807c", blurb: "Turning messy data into honest insight." },
  { slug: "mathematics", name: "Mathematics", group: "The physical world", icon: "∑", color: "#7440c4", blurb: "The language that underpins everything." },
  { slug: "physics", name: "Physics", group: "The physical world", icon: "⚛️", color: "#cc3a2a", blurb: "How the universe actually works." },
  { slug: "cryptography", name: "Cryptography", group: "Computing and data", icon: "🔐", color: "#a35f00", blurb: "Secrets, trust and the math of privacy." },
  { slug: "finance", name: "Finance", group: "Society", icon: "💹", color: "#2b7d37", blurb: "Markets, money and quantitative thinking." },
  { slug: "science", name: "Science", group: "The physical world", icon: "🧪", color: "#007b91", blurb: "How science finds things out, and checks itself." },
  { slug: "technology", name: "Technology", group: "Computing and data", icon: "🖥️", color: "#bd2f73", blurb: "The tools reshaping how we live." },
  { slug: "history", name: "History", group: "Society", icon: "🏛️", color: "#85571d", blurb: "How we got here, and why it matters." },
  { slug: "medicine", name: "Medicine", group: "Life and mind", icon: "stethoscope", color: "#b92b49", blurb: "How the body works, and how treatments are tested." },
  { slug: "biology", name: "Biology", group: "Life and mind", icon: "sprout", color: "#2f7a3a", blurb: "Life, from a single gene to a whole forest." },
  { slug: "psychology", name: "Psychology", group: "Life and mind", icon: "brain", color: "#9436a0", blurb: "Memory, habits and the quirks of thought." },
  { slug: "chemistry", name: "Chemistry", group: "The physical world", icon: "test-tubes", color: "#00766a", blurb: "What things are made of, and how they change." },
  { slug: "astronomy", name: "Space", group: "The physical world", icon: "telescope", color: "#3b3f9c", blurb: "Stars, planets and the far edge of the known." },
  { slug: "environment", name: "Earth and Climate", group: "The physical world", icon: "trees", color: "#46721d", blurb: "Weather, rocks, oceans and a warming world." },
  { slug: "politics", name: "Politics", group: "Society", icon: "vote", color: "#2d62b3", blurb: "How power is shared, won and limited. Always neutral." },
  { slug: "economics", name: "Economics", group: "Society", icon: "hand-coins", color: "#8a5c00", blurb: "Prices, trade and the choices behind them." },
  { slug: "law", name: "Law", group: "Society", icon: "scale", color: "#6d4c41", blurb: "The rules we live by, in plain words." },
  { slug: "philosophy", name: "Philosophy", group: "Arts and ideas", icon: "lightbulb", color: "#565a7c", blurb: "Old questions that refuse to go away." },
  { slug: "literature", name: "Language and Literature", group: "Arts and ideas", icon: "feather", color: "#ad451b", blurb: "Stories, scripts and how languages change." },
  { slug: "arts", name: "Art and Music", group: "Arts and ideas", icon: "palette", color: "#bb2a68", blurb: "Seeing, hearing and making." },
];

// The order of the groups on the Topics page and in the article filter.
export const GROUPS = ["Computing and data", "Life and mind", "The physical world", "Society", "Arts and ideas"];

// Verified free Unsplash banner images for some categories (decorative,
// shown behind a gradient overlay). Categories without an entry keep the
// gradient-only header. Append `?w=1200&q=70&auto=format` when rendering.
export const CATEGORY_IMAGES: Record<string, string> = {
  mathematics: "photo-1635070041078-e363dbe005cb", // chalkboard equations
  physics: "photo-1517976487492-5750f3195933", // rocket launch
  science: "photo-1451187580459-43490279c0fa", // earth from space
};

export function unsplash(id: string, w = 1200): string {
  return `https://images.unsplash.com/${id}?w=${w}&q=70&auto=format&fit=crop`;
}

// Primary navigation. Groups open as a menu on desktop and a list on mobile.
export const MENU = [
  { name: "Learn", items: [
    { name: "Articles", href: "/blog", icon: "book-open", desc: "Explainers across 22 subjects" },
    { name: "How to use this site", href: "/guide", icon: "map", desc: "Every section, and where to begin" },
    { name: "Learning paths", href: "/start-here", icon: "route", desc: "Articles in the right order" },
    { name: "Subjects and topics", href: "/categories", icon: "shapes", desc: "Courses, books and news for each" },
    { name: "Glossary", href: "/glossary", icon: "book-a", desc: "Key terms in plain words" },
    { name: "Open frontiers", href: "/frontiers", icon: "telescope", desc: "Unsolved problems of science" },
    { name: "Innovation Lab", href: "/innovation", icon: "lightbulb", desc: "Open mysteries and new ideas, built in the open" },
    { name: "Notebook", href: "/notebook", icon: "notebook-pen", desc: "Your notes, with maths and checklists" },
    { name: "Whiteboard", href: "/whiteboard", icon: "presentation", desc: "Draw, write and plan on an endless board" },
    { name: "Bookmarks", href: "/reading-list", icon: "bookmark", desc: "Pages, articles and PDF pages you saved" },
    { name: "Today", href: "/today", icon: "sunrise", desc: "News, history, one idea, one question" },
    { name: "Get the app", href: "/install", icon: "download", desc: "Windows, Mac, Linux, Android and iPhone" },
  ] },
  { name: "Explore", items: [
    { name: "What's new", href: "/fresh", icon: "sparkles", desc: "New videos, podcasts, articles and papers" },
    { name: "Video library", href: "/watch", icon: "circle-play", desc: "Search and play videos in every subject" },
    { name: "World atlas", href: "/atlas", icon: "globe", desc: "Every country, mapped and compared" },
    { name: "3D lab", href: "/3d", icon: "box", desc: "122 models, a 3D file viewer and a printing guide" },
    { name: "Simulation lab", href: "/labs", icon: "flask-conical", desc: "Interactive models to poke at" },
    { name: "Periodic table", href: "/elements", icon: "grid-3x3", desc: "All 118 elements" },
    { name: "Timeline", href: "/timeline", icon: "hourglass", desc: "The big moments, in order" },
    { name: "Look it up", href: "/explore", icon: "search", desc: "Wikipedia, in 12 languages" },
    { name: "AI and science playground", href: "/playground", icon: "brain-circuit", desc: "AI and science tools on your own device" },
    { name: "YouTube channels", href: "/channels", icon: "tv", desc: "The best to follow, by subject" },
    { name: "Your video feed", href: "/channels/feed", icon: "list-video", desc: "Pick channels and get one feed" },
    { name: "Strategy games", href: "/games", icon: "crown", desc: "Chess and more, against a friend or the computer" },
    { name: "Arcade", href: "/play", icon: "gamepad-2", desc: "Quick games for the mind" },
    { name: "Newsletter", href: "/newsletter", icon: "mail", desc: "A free daily email" },
  ] },
  { name: "Exam prep", items: [
    { name: "Exam hub", href: "/exams", icon: "graduation-cap", desc: "GATE, ISI, CMI, TIFR, JEE, NEET and more" },
    { name: "Syllabus lessons", href: "/syllabus", icon: "map", desc: "Every topic mapped, hard ones explained" },
    { name: "Solved past papers", href: "/pyq", icon: "file-check", desc: "Every question solved, with video" },
    { name: "Practice questions", href: "/practice", icon: "pencil-ruler", desc: "Each with a worked solution" },
    { name: "Mock tests", href: "/mock-tests", icon: "clipboard-check", desc: "Timed, scored and explained" },
    { name: "Formula sheets", href: "/formulas", icon: "sigma", desc: "Searchable, with symbols defined" },
    { name: "Flashcards", href: "/flashcards", icon: "layers", desc: "Spaced repetition" },
    { name: "Study planner", href: "/planner", icon: "calendar-days", desc: "A schedule to your exam date" },
    { name: "Exam dates", href: "/exam-alerts", icon: "bell", desc: "Deadlines and countdowns" },
    { name: "Revision notes", href: "/notes", icon: "notebook-text", desc: "GATE, maths, physics and theoretical CS" },
    { name: "Books and lectures", href: "/resources", icon: "library", desc: "Standard texts, free courses" },
    { name: "How to prepare", href: "/prep", icon: "list-checks", desc: "Technique and strategy" },
  ] },
  { name: "Jobs", items: [
    { name: "Jobs in India", href: "/jobs", icon: "briefcase-business", desc: "Openings for freshers and experienced" },
    { name: "Freshers and internships", href: "/jobs/freshers", icon: "graduation-cap", desc: "First jobs, large employers, internships" },
    { name: "Government jobs", href: "/jobs/government", icon: "landmark", desc: "Notices open now, from official sites" },
    { name: "Prepare for a role", href: "/jobs/prepare", icon: "route", desc: "Study path, questions and videos for each job" },
    { name: "Interview prep", href: "/interview", icon: "briefcase", desc: "224 lessons for data, AI, software and testing" },
    { name: "Interviews by role and level", href: "/interview/rounds", icon: "users", desc: "From fresher to manager, round by round" },
    { name: "Questions", href: "/interview/questions", icon: "messages-square", desc: "Model answers by topic" },
    { name: "Revise", href: "/interview/revise", icon: "layers", desc: "Cards that return in time" },
    { name: "Tests", href: "/interview/test", icon: "clipboard-check", desc: "By role or by topic" },
    { name: "Mock interview", href: "/interview/mock", icon: "mic", desc: "By role, level and round" },
    { name: "Coding lab", href: "/interview/lab", icon: "square-terminal", desc: "Python and SQL in your browser" },
    { name: "PDF notes", href: "/library", icon: "file-text", desc: "102 sets of notes, read and revised here" },
    { name: "Code editor", href: "/code", icon: "terminal", desc: "13 languages, libraries included" },
    { name: "Study plan", href: "/interview/plan", icon: "calendar-days", desc: "Day by day to your interview" },
    { name: "Revision sheets", href: "/interview/sheets", icon: "scroll-text", desc: "Every topic in one line" },
  ] },
  { name: "Community", items: [
    { name: "Community", href: "/community", icon: "users", desc: "Ask, discuss, report a bug, chat live" },
    { name: "Chat", href: "/chat", icon: "message-circle", desc: "Live rooms and private messages" },
    { name: "Questions and bugs", href: "/doubts", icon: "circle-help", desc: "Ask, discuss, report and vote" },
    { name: "Forum", href: "/forum", icon: "messages-square", desc: "Six discussion rooms" },
    { name: "Community posts", href: "/posts", icon: "newspaper", desc: "Articles by readers" },
    { name: "Write", href: "/write", icon: "pen-line", desc: "Markdown and LaTeX editor" },
    { name: "Ideas & feedback", href: "/feedback", icon: "lightbulb", desc: "Vote on what comes next" },
    { name: "Projects and apps", href: "/projects", icon: "app-window", desc: "PrepPilot, tax tools and more" },
    { name: "About", href: "/about", icon: "user", desc: "Who makes Polymath, and why" },
    { name: "How it's made", href: "/how-its-made", icon: "blocks", desc: "Languages, tools and hosting" },
    { name: "Site updates", href: "/updates", icon: "history", desc: "What was added each day" },
  ] },
] as const;
export const NAV_LINKS = [
  { name: "News", href: "/news" },
];
export const NAV = [{ name: "Home", href: "/" }, ...MENU.flatMap((m) => m.items.map((i) => ({ name: i.name, href: i.href }))), ...NAV_LINKS];

// Competitive-exam prep hub. `slug` drives /exams/<slug>.
export const EXAMS = [
  { slug: "iit-jee", name: "IIT-JEE", icon: "🧮", color: "#2a3bd1", blurb: "Physics, Chemistry & Mathematics for JEE Main & Advanced.", subjects: ["Physics", "Chemistry", "Mathematics"] },
  { slug: "neet", name: "NEET", icon: "🧬", color: "#2b7d37", blurb: "Biology, Physics & Chemistry for medical entrance.", subjects: ["Biology", "Physics", "Chemistry"] },
  { slug: "gate", name: "GATE", icon: "⚙️", color: "#0b74b8", blurb: "Engineering, CS & maths for GATE.", subjects: ["Computer Science", "Mathematics", "ECE", "Mechanical"] },
  { slug: "isi-cmi", name: "ISI", icon: "📐", color: "#7440c4", blurb: "Statistics and mathematics at the Indian Statistical Institute.", subjects: ["Mathematics", "Statistics"] }, // the slug keeps old links and saved progress working
  { slug: "cmi", name: "CMI", icon: "infinity", color: "#0b74b8", blurb: "B.S., M.Sc. and Ph.D. at Chennai Mathematical Institute.", subjects: ["Mathematics", "Computer Science", "Data Science"] },
  { slug: "tifr", name: "TIFR GS", icon: "🔬", color: "#cc3a2a", blurb: "Ph.D. and Integrated Ph.D. at the Tata Institute of Fundamental Research.", subjects: ["Mathematics", "Physics", "Computer Science"] },
  { slug: "imsc", name: "IMSc and NBHM", icon: "∑", color: "#08807c", blurb: "Doctoral places in Chennai, through the NBHM test and JEST.", subjects: ["Mathematics", "Physics", "Theoretical Computer Science"] },
  { slug: "jest", name: "JEST", icon: "⚛️", color: "#3b3f9c", blurb: "One test for physics and theoretical computer science at many institutes.", subjects: ["Physics", "Theoretical Computer Science"] },
  { slug: "iit-jam", name: "IIT JAM", icon: "🧪", color: "#a35f00", blurb: "M.Sc. at the IITs and other institutes.", subjects: ["Mathematics", "Physics", "Statistics"] },
  { slug: "iiser-nest", name: "IISER and NEST", icon: "sprout", color: "#2f7a3a", blurb: "A science degree after Class 12, at the IISERs, NISER and CEBS.", subjects: ["Physics", "Chemistry", "Mathematics", "Biology"] },
  { slug: "cat", name: "CAT", icon: "📊", color: "#bd2f73", blurb: "Quant, DILR & verbal for MBA admissions.", subjects: ["Quant", "DILR", "VARC"] },
  { slug: "upsc", name: "UPSC", icon: "🏛️", color: "#85571d", blurb: "Foundations for civil-services aspirants.", subjects: ["Polity", "History", "Economy", "Science & Tech"] },
];

// Quizzes that belong to no exam.
export const GENERAL = { slug: "general", name: "General knowledge", icon: "lightbulb", color: "#2a3bd1", blurb: "", subjects: [] as string[] };

export function examBySlug(slug: string) {
  return EXAMS.find((e) => e.slug === slug) ?? (slug === GENERAL.slug ? GENERAL : undefined);
}

// Newsletter signup. The form works out-of-the-box with Buttondown's free
// plan: create an account at https://buttondown.com and set your username
// below. If left blank, the signup gracefully becomes an RSS/follow card so
// nothing is ever broken. (Mailchimp/ConvertKit also expose a POST URL —
// set `actionUrl` directly to use any provider.)
export const NEWSLETTER = {
  buttondownUser: "", // e.g. "ankitgupta" → posts to buttondown.com/api/...
  actionUrl: "", // optional: full form action URL for any provider (overrides buttondownUser)
  title: "Get one good idea a week",
  blurb:
    "A short, ad-free digest of new Polymath articles across AI, science, maths and more. No spam, unsubscribe anytime.",
};

// ---------------------------------------------------------------------------
// Live applications & projects — the single source of truth for the homepage
// "Live apps" section, /projects, the footer and the command palette.
//
// `hfSpace` ("owner/name") turns on a live status badge: the browser asks the
// public Hugging Face API (CORS-enabled for this origin) whether the Space is
// running, sleeping, building or failing. `status` is the fallback shown
// before that check returns, or when it can't run (offline, blocked, no JS).
// ---------------------------------------------------------------------------
export type ProjectStatus = "live" | "sleeping" | "building" | "error" | "paused";
export type ProjectKind = "web" | "ai";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  /** Two colours for the card's gradient header. */
  gradient: [string, string];
  kind: ProjectKind;
  platform: "GitHub Pages" | "Hugging Face Spaces" | "This site";
  tech: string[];
  highlights: string[];
  /** Direct link to the running application. */
  liveUrl: string;
  /** Hugging Face Space page (model card, logs, files). */
  spaceUrl?: string;
  hfSpace?: string;
  /** Public source repository, if any. */
  repoUrl?: string;
  repoLabel?: string;
  /** Shown instead of a source link when the code is not public. */
  sourceNote?: string;
  /** Extra hint for first-time visitors (e.g. demo login). */
  note?: string;
  status: ProjectStatus;
  featured?: boolean;
  self?: boolean;
  /** Folder under /public/apps holding a copy that runs inside this site. */
  local?: string;
  /** Screenshot in /public/shots. */
  shot?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "madrigal-influence",
    local: "madrigal", shot: "madrigal",
    name: "Madrigal Influence Intelligence",
    tagline: "Physician referral-network analytics for pharma field teams",
    description:
      "Ranks physicians by how much they shape patient care — not just how many patients they see — using referral-network influence scores, an interactive US map, patient segmentation and week-by-week patient flow.",
    icon: "🧭",
    gradient: ["#2a3bd1", "#0b74b8"],
    kind: "web",
    platform: "GitHub Pages",
    tech: ["React", "TypeScript", "MapLibre", "PySpark", "Graph analytics"],
    highlights: ["Influence map with referral lines", "Patient segmentation & flow", "Shareable deep links"],
    liveUrl: "https://ankitgupta1729.github.io/madrigal-influence-demo/",
    repoUrl: "https://github.com/ankitgupta1729/madrigal-influence-demo",
    repoLabel: "Demo build",
    sourceNote: "Source is private (client work). What runs here is the compiled demo on fully synthetic data.",
    status: "live",
    featured: true,
  },
  {
    slug: "gateoverflow-chatbot",
    local: "prep-pilot", shot: "gateoverflow",
    name: "PrepPilot",
    tagline: "Chat, mock tests and revision for GATE CS and DA",
    description:
      "Ask about any GATE topic and see the sources, take tests marked with GATE's negative marking, revise with spaced flashcards, and follow a plan up to your exam date. A rebuild of the GateOverflow Chatbot that runs in your browser.",
    icon: "🎯",
    gradient: ["#cc3a2a", "#e8743b"],
    kind: "ai",
    platform: "This site",
    tech: ["JavaScript", "BM25 search", "Transformers.js", "SM-2", "KaTeX"],
    highlights: ["Answers show their sources", "Tests with GATE's negative marking", "Flashcards from your mistakes", "Day-by-day plan for your calendar"],
    liveUrl: "https://ankitgupta1729-gateoverflow-chatbot.hf.space/",
    spaceUrl: "https://huggingface.co/spaces/ankitgupta1729/gateoverflow-chatbot",
    hfSpace: "ankitgupta1729/gateoverflow-chatbot",
    repoUrl: "https://github.com/ankitgupta1729/AI-ML-DS/tree/main/18.Utilities/E.GATE-CS-DA-Chatbot",
    note: "The original chatbot on Hugging Face searches an index of real past questions. This version writes its own questions in the same style.",
    status: "live",
    featured: true,
  },
  {
    slug: "items-income-tax",
    local: "items-income-tax-system", shot: "items",
    name: "ITEMS — Income Tax System",
    tagline: "Practice-management workspace for tax professionals",
    description:
      "Client records, original and revised return filing with automatic tax computation, firm accounts (Trading, P&L, Balance Sheet) and statutory reports — a web edition of a VB.NET + Oracle production system.",
    icon: "🧾",
    gradient: ["#08807c", "#0b9c86"],
    kind: "web",
    platform: "This site",
    tech: ["JavaScript", "HTML/CSS", "Local storage"],
    highlights: ["Old and new regime, compared", "Trading, P&L and balance sheet", "Statutory reports as CSV"],
    liveUrl: "https://ankitgupta1729.github.io/items-income-tax-system/",
    repoUrl: "https://github.com/ankitgupta1729/items-income-tax-system",
    note: "Demo login: admin / admin@123 — data stays in your browser.",
    status: "live",
    featured: true,
  },
  {
    slug: "income-tax-evaluation",
    local: "income-tax-evaluation", shot: "income-tax",
    name: "Income Tax Evaluation System",
    tagline: "Income Tax Evaluation & Maintenance System — dashboard edition",
    description:
      "A single-page tax office dashboard with client management, tax computation, trading and P&L accounts, balance sheets and printable reports, in light and dark themes.",
    icon: "💰",
    gradient: ["#7440c4", "#9a4fc9"],
    kind: "web",
    platform: "This site",
    tech: ["JavaScript", "HTML/CSS", "Local storage"],
    highlights: ["Tax rules for 2023-24 to 2026-27", "Linked financial statements", "Backup and restore"],
    liveUrl: "https://ankitgupta1729.github.io/IncomeTaxEvaluationSystem-WebDemo/",
    repoUrl: "https://github.com/ankitgupta1729/IncomeTaxEvaluationSystem-WebDemo",
    note: "Demo credentials are shown on the sign-in screen.",
    status: "live",
  },
  {
    slug: "mcp-sentiment-tool",
    local: "mcp-sentiment", shot: "sentiment",
    name: "MCP Sentiment Tool",
    tagline: "Sentiment analysis exposed as a Model Context Protocol server",
    description:
      "Scores any English text for polarity and subjectivity and shows which words counted. Use it here, on a whole list, or from an AI agent through its MCP address.",
    icon: "📉",
    gradient: ["#0b74b8", "#2a8fcb"],
    kind: "ai",
    platform: "This site",
    tech: ["MCP server", "JSON-RPC", "TextBlob lexicon", "Gradio"],
    highlights: ["Shows the words that counted", "Scores lists and exports CSV", "Live MCP server to try"],
    liveUrl: "https://ankitgupta1729-mcp-sentiment-tool.hf.space/",
    spaceUrl: "https://huggingface.co/spaces/ankitgupta1729/mcp-sentiment-tool",
    hfSpace: "ankitgupta1729/mcp-sentiment-tool",
    status: "live",
  },
  {
    slug: "mcp-client",
    local: "mcp-client", shot: "mcp-client",
    name: "MCP Client",
    tagline: "An agent that finds tools and uses them",
    description:
      "Chat with an agent that discovers tools on MCP servers, calls them and shows every step. It comes with two servers and can connect to more.",
    icon: "🦀",
    gradient: ["#bd2f73", "#d8557f"],
    kind: "ai",
    platform: "This site",
    tech: ["MCP client", "JSON-RPC", "Streamable HTTP", "Transformers.js"],
    highlights: ["Seven tools ready to use", "Shows every message sent", "Connects to other MCP servers"],
    liveUrl: "https://ankitgupta1729-mcp-client.hf.space/",
    spaceUrl: "https://huggingface.co/spaces/ankitgupta1729/mcp-client",
    hfSpace: "ankitgupta1729/mcp-client",
    status: "live",
  },
  {
    slug: "polymath",
    name: "Polymath",
    tagline: "This site — a free, open knowledge hub",
    description:
      "Explainers across 22 subjects, daily news, a world atlas, exam prep, interactive models, a community forum and an assistant you can ask anything.",
    icon: "🧠",
    gradient: ["#2a3bd1", "#4a5ae8"],
    kind: "web",
    platform: "GitHub Pages",
    tech: ["Astro", "Tailwind CSS", "Supabase", "Transformers.js"],
    highlights: ["Articles & exam prep", "Simulations & arcade", "On-device AI assistant"],
    liveUrl: "https://ankitgupta1729.github.io/",
    repoUrl: "https://github.com/ankitgupta1729/polymath",
    status: "live",
    self: true,
  },
];

export const PROFILES = [
  {
    name: "GitHub",
    handle: "@ankitgupta1729",
    href: "https://github.com/ankitgupta1729",
    blurb: "Source code, notebooks and learning repositories.",
    cta: "View repositories",
  },
  {
    name: "Hugging Face",
    handle: "ankitgupta1729",
    href: "https://huggingface.co/ankitgupta1729",
    blurb: "AI apps and MCP tools running as Spaces.",
    cta: "View Spaces",
  },
];
