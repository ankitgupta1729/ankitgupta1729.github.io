// Reading job postings: where a job is, which kind of work it is, the experience and skills it asks for.
// Only what the employer's own posting says. A fact that isn't stated stays empty; nothing is guessed.

/** [city shown on the site, words that mean it] */
export const CITIES = [
  ["Bengaluru", /\b(?:bengaluru|bangalore|blr)\b/i], ["Hyderabad", /\b(?:hyderabad|secunderabad)\b/i], ["Pune", /\bpune\b/i], ["Chennai", /\b(?:chennai|madras)\b/i],
  ["Mumbai", /\b(?:navi mumbai|mumbai|bombay|thane)\b/i], ["Gurugram", /\b(?:gurugram|gurgaon)\b/i], ["Noida", /\b(?:greater noida|noida)\b/i], ["Delhi", /\b(?:new delhi|delhi)\b/i],
  ["Kolkata", /\b(?:kolkata|calcutta)\b/i], ["Ahmedabad", /\b(?:ahmedabad|gandhinagar|gift city)\b/i], ["Kochi", /\b(?:kochi|cochin)\b/i], ["Thiruvananthapuram", /\b(?:thiruvananthapuram|trivandrum)\b/i],
  ["Coimbatore", /\bcoimbatore\b/i], ["Jaipur", /\bjaipur\b/i], ["Indore", /\bindore\b/i], ["Bhubaneswar", /\bbhubaneswar\b/i], ["Chandigarh", /\b(?:chandigarh|mohali|panchkula)\b/i], ["Lucknow", /\blucknow\b/i],
  ["Nagpur", /\bnagpur\b/i], ["Visakhapatnam", /\b(?:visakhapatnam|vizag)\b/i], ["Vadodara", /\b(?:vadodara|baroda)\b/i], ["Surat", /\bsurat\b/i], ["Bhopal", /\bbhopal\b/i], ["Patna", /\bpatna\b/i],
  ["Mysuru", /\b(?:mysuru|mysore)\b/i], ["Mangaluru", /\b(?:mangaluru|mangalore)\b/i], ["Madurai", /\bmadurai\b/i], ["Nashik", /\bnashik\b/i], ["Goa", /\bgoa\b/i], ["Guwahati", /\bguwahati\b/i], ["Dehradun", /\bdehradun\b/i], ["Ranchi", /\branchi\b/i], ["Raipur", /\braipur\b/i],
];
const INDIA = /\bindia\b|\bkarnataka\b|\bmaharashtra\b|\btamil nadu\b|\btelangana\b|\bharyana\b|\buttar pradesh\b|\bwest bengal\b|\bkerala\b|\bgujarat\b/i;
/** Takes the places a posting names; answers null if none of them is in India. */
export function place(names) {
  const all = names.filter(Boolean).map(String), here = all.filter((n) => !/philippines|pakistan|sri lanka|indiana\b/i.test(n)).filter((n) => INDIA.test(n) || CITIES.some(([, re]) => re.test(n)));
  if (!here.length) return null;
  const text = here.join(" | "); const cities = CITIES.filter(([, re]) => re.test(text)).map(([c]) => c), town = here[0].split(/[,|(/]| - /)[0].replace(/\b(?:remote|hybrid|onsite|india|office)\b/gi, "").trim();
  return { cities, town: cities.length || !/^[\p{L} .'-]{3,30}$/u.test(town) || INDIA.test(town) ? "" : town, remote: /\bremote\b|work from home|\bwfh\b/i.test(text) };
}

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", bull: "•", middot: "·", hellip: "…" };
export const unescapeHtml = (s) => String(s || "").replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => { if (e[0] !== "#") return ENT[e.toLowerCase()] ?? m; const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : ""; });
/** HTML to lines of plain text, so a heading stays on a line of its own. */
export const lines = (html) => unescapeHtml(String(html || "").replace(/<(script|style)[\s\S]*?<\/\1>/gi, "").replace(/<(?:br|\/?(?:p|div|li|ul|ol|h\d|tr|table|section))\b[^>]*>/gi, "\n").replace(/<[^>]+>/g, "")).replace(/[ \t\u00a0\u200b]+/g, " ").split("\n").map((l) => l.trim()).filter(Boolean);

// The kinds of work, tried from top to bottom against the title. `prep` is the preparation page it links to.
export const KINDS = [
  ["people", "HR and recruiting", /\b(?:hr|hrbp|human resources|recruit(?:er|ers|ment|ing)|talent (?:ac?qu?isition|strategy|admin|partner|management)|bgv|people (?:partner|operations|ops|business partner)|payroll|learning (?:and|&) development)\b/i],
  ["product", "Product and programme", /\b(?:product (?:manager|owner|lead|management|operations|head)|(?:senior |group )?(?:program(?:me)?|project) (?:manager|management|lead)|pm|apm|tpm|scrum master|delivery manager|technical program)\b/i],
  ["qa", "Testing and QA", /\b(?:sdet|qa|q\.a\.|qe|quality (?:assurance|engineer\w*|analyst)|test(?:ing)? (?:engineer\w*|analyst|automation|lead|manager|architect|specialist)|tester|(?:uat|liquidity|functional|manual|system|regression) testing|automation (?:test|tester|qa)|(?:engineer|developer|development engineer),? in test|test engineering)\b/i],
  ["security", "Cyber security", /\b(?:security|infosec|cyber ?security|cyber|soc analyst|penetration|pentest\w*|threat|vulnerability|appsec|devsecops|red team|blue team|iam engineer|incident response)\b/i],
  ["mlops", "MLOps", /\bml ?ops\b|\bllm ?ops\b|\b(?:ml|ai|machine learning) (?:platform|infra\w*)\b|\bplatform engineer\b.*\b(?:ml|ai)\b/i],
  ["ai-engineer", "AI engineering", /\b(?:gen ?ai|generative ai|llms?|ai agents?|agentic|prompt engineer|(?:applied |forward deployed )?ai(?:\/ml)? (?:\w+ )?(?:engineer|developer|architect)|ai software|conversational ai|artificial intelligence)\b/i],
  ["ml-engineer", "Machine learning", /\b(?:machine learning|ml engineer|ml|deep learning|computer vision|nlp engineer|applied scientist|research (?:scientist|engineer)|speech)\b/i],
  ["data-scientist", "Data science", /\b(?:data scien\w+|decision scien\w+|statistician|quantitative (?:research\w*|analyst)|quant)\b/i],
  ["data-engineer", "Data engineering", /\b(?:data (?:\w+ )?engineer\w*|big data|etl|data (?:platform|warehouse|architect|modell?er|ops)|analytics engineer|database|dba|snowflake|databricks (?:engineer|developer)|(?:engineer|developer)\b.*\bdata)\b/i],
  ["data-analyst", "Data and business analysis", /\b(?:data analy\w+|business intelligence|bi (?:analyst|developer|engineer)|power bi|tableau|reporting analyst|(?:product|insights?|growth|revenue|marketing|web|risk|decision|operations) analy(?:st|tics)|analytics|business analy(?:st|sis)|ba|data visuali[sz]ation|data quality|mis)\b/i],
  ["devops", "Cloud and DevOps", /\b(?:devops|site reliability|sre|cloud|kubernetes|infrastructure|platform engineer\w*|systems? engineer|linux|build (?:and|&) release|release engineer|production engineer|observability)\b/i],
  ["it-support", "IT support and networks", /\b(?:network\w*|it support|it (?:analyst|engineer|administrator|operations|specialist|manager)|desktop|help ?desk|service ?desk|systems? administrator|noc|technical support|support engineer|product support|application support|end user)\b/i],
  ["hardware", "Hardware, chips and embedded", /\b(?:embedded|firmware|vlsi|rtl|asic|fpga|soc (?:design|verification)|silicon|hardware (?:engineer|intern|technician|design)|(?:design|formal) verification|physical design|electrical|electronics|mechanical|pcb|analog|robotics (?:engineer|software))\b/i],
  ["design", "Design and content", /\b(?:designer|ux|ui\/ux|user research\w*|graphic|visual|motion|creative|content|copywriter|writer|editor|video)\b/i],
  ["software-engineer", "Software development", /\b(?:software|developer|engineer(?:ing)?|sde|sde\d|sde-?\d|programmer|full ?-?stack|back ?-?end|front ?-?end|android|ios|java|python|react|node|golang|\.net|salesforce|sap|servicenow|architect|web|mobile|technologist|architecture|dynamics 365|tech lead|member of technical staff|api)\b/i],
  ["finance", "Finance, risk and legal", /\b(?:financ\w*|account(?:s|ing|ant)|audit\w*|tax|treasury|fp&a|controller|risk|compliance|legal|counsel|lawyer|credit|underwriting|collections|aml|kyc|trader|trading|investment|equity|actuar\w*|procurement|billing)\b/i],
  ["sales", "Sales and marketing", /\b(?:sales|product marketing|marketeer|deployment strategist|strategist|asm|sdr|bdr|state head|monetization|account planner|account management|client representative|team leader|account (?:executive|manager|director)|business development|bd|marketing|seo|growth|brand|partnerships?|pre-?sales|solutions? (?:engineer|consultant|architect)|(?:customer|user) acquisition|customer success|collection manager|category|kam|key account|field|merchant|campaign|media|public relations|pr)\b/i],
  ["product", "Product and programme", /\b(?:product|program(?:me)?|scrum)\b/i],
  ["support", "Customer support and operations", /\b(?:evaluator|supervisor|investigat\w+|nodal officer|trainer|assistant|admin|inventory|transportation|field|cluster|collector|annotator|customer|support|operations|ops|logistics|supply chain|warehouse|call cent\w*|process|executive assistant|administrative|office|facilit\w+|coordinator|associate|analyst|consultant|specialist|executive|manager|lead)\b/i],
];
export const kindOf = (title) => { const t = String(title).replace(/\((?:[^)]*\b(?:remote|hybrid|onsite|india|bengaluru|bangalore)\b[^)]*)\)/gi, " "); return (KINDS.find(([, , re]) => re.test(t)) || ["other"])[0]; };

/** Experience in years as [least, most], most null for "5+ years"; null when the posting doesn't say. */
export function years(title, body) {
  const N = "(\\d{1,2})(?:\\.\\d)?", Y = "\\s*(?:years?|yrs?|yoe)\\b", range = new RegExp(`${N}\\s*(?:\\+\\s*)?(?:-|–|—|to)\\s*${N}\\s*\\+?${Y}`, "i"), plus = new RegExp(`${N}\\s*(?:\\+|plus|or more)${Y}|(?:minimum|at least|min\\.?|over|more than)\\s*(?:of\\s*)?${N}${Y}`, "i"), bare = new RegExp(`${N}${Y}(?:['’]?\\s*(?:of\\s+)?(?:\\w+\\s+){0,4}experience)`, "i");
  const ok = (a, b) => a <= 25 && (b == null || (b > a && b <= 30));
  const read = (s) => { let m = range.exec(s); if (m && ok(+m[1], +m[2])) return [+m[1], +m[2]]; m = plus.exec(s); if (m && ok(+(m[1] ?? m[2]))) return [+(m[1] ?? m[2]), null]; m = bare.exec(s); return m && ok(+m[1]) ? [+m[1], null] : null; };
  const t = read(title); if (t) return t;
  for (const l of body) if (/\bexp(?:erience)?\b|\byrs?\b|\byoe\b|track record|\bworking\b|\bworked\b|background/i.test(l) && !/\b(?:our|we|company|founded|history|anniversary|combined|collective\w*|last|past|over the|vest\w*|warranty|notice)\b[^.]{0,40}\d{1,2}\s*\+?\s*years|years? (?:ago|old|in a row)|fixed[- ]term|contract (?:of|for)/i.test(l)) { const r = read(l); if (r) return r; }
  return null;
}
/** "intern", "fresher" or "": only when the title or a plain sentence of the posting says so. */
export function entry(title, body, y, type) {
  if (/\b(?:campus|university|graduate) (?:recruiter|hiring|recruitment (?:manager|lead))|recruiter\b/i.test(title) && !/\bintern/i.test(title)) return "";
  if (/\b(?:intern|internship|apprentice\w*)\b/i.test(title) || /^Internship$/.test(type || "")) return "intern";
  if (/\b(?:fresher|freshers|graduate (?:engineer|trainee|program\w*|software|recruitment|analyst)|new grad\w*|campus|trainee|entry[- ]level|early career|university grad\w*)\b/i.test(title)) return "fresher";
  if (y && y[0] === 0) return "fresher";
  return !y && body.some((l) => /\bfreshers? (?:can|may|are|welcome|with|who|only)|\b(?:for|open to|hiring) freshers?\b|\brecent graduates? (?:are )?(?:welcome|encouraged|can)\b/i.test(l)) ? "fresher" : "";
}

// Skills by the names job seekers search for.
const K = (s, re) => [s, re || new RegExp(`(?<![\\w+#.])${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w+#])`, "i")];
export const SKILLS = [
  K("Python"), K("Java", /(?<![\w.])java(?!\s*script|script)\b/i), K("JavaScript", /\bjavascript\b|\bES6\b/i), K("TypeScript"), K("C++", /(?<!\w)c\+\+/i), K("C#", /(?<!\w)c#/i), K("Go", /\bgolang\b|(?<=[,/(] ?)Go(?=[,/)]| or | and )/), K("Rust", /\bRust\b/), K("Kotlin"), K("Swift", /\bSwift\b/), K("Scala", /\bScala\b/), K("Ruby", /\bRuby\b/), K("PHP"), K("R", /(?<=[,/(] ?)R(?=[,/)]| or | and )/), K("SQL", /\b(?:sql|t-sql|pl\/sql)\b/i), K("Bash", /\b(?:bash|shell script\w*)\b/i),
  K("React", /\breact(?:\.?js)?\b/i), K("React Native", /\breact native\b/i), K("Angular"), K("Vue", /\bvue(?:\.?js)?\b/i), K("Next.js", /\bnext\.?js\b/i), K("Node.js", /\bnode(?:\.?js)\b/i), K("HTML and CSS", /\bhtml5?\b|\bcss3?\b/i), K("Spring Boot", /\bspring(?: ?boot)?\b(?= ?(?:boot|framework|mvc|,|\/|\)|and))/i), K("Django"), K("Flask"), K("FastAPI"), K(".NET", /(?<!\w)\.net\b|\basp\.net\b/i), K("Android"), K("iOS", /\biOS\b/), K("Flutter"), K("GraphQL"), K("REST APIs", /\brest(?:ful)?[ -]?(?:api|service)s?\b/i), K("Microservices", /\bmicro-?services?\b/i), K("gRPC"),
  K("PostgreSQL", /\bpostgres(?:ql)?\b/i), K("MySQL"), K("MongoDB"), K("Redis"), K("Cassandra"), K("Elasticsearch", /\belastic ?search\b/i), K("DynamoDB"), K("Oracle", /\bOracle\b/), K("Kafka"), K("RabbitMQ"),
  K("AWS", /\baws\b|amazon web services/i), K("Azure"), K("Google Cloud", /\bgcp\b|google cloud/i), K("Docker"), K("Kubernetes", /\bkubernetes\b|\bk8s\b/i), K("Terraform"), K("Ansible"), K("Jenkins"), K("CI/CD", /\bci ?\/ ?cd\b/i), K("Git", /\bgit(?:hub|lab)?\b/i), K("Linux"), K("Prometheus"), K("Grafana"), K("Datadog"),
  K("Spark", /\b(?:apache )?spark\b|\bpyspark\b/i), K("Hadoop"), K("Airflow"), K("dbt", /\bdbt\b/), K("Snowflake"), K("Databricks"), K("BigQuery"), K("Redshift"), K("ETL", /\betl\b|\belt\b/i), K("Data modelling", /\bdata model+ing\b/i), K("Power BI"), K("Tableau"), K("Looker"), K("Excel", /\b(?:ms |microsoft |advanced )?excel\b(?! (?:in|at|as))/i), K("Statistics", /\bstatistic(?:s|al)\b/i), K("A/B testing", /\ba\/b test\w*/i),
  K("Machine learning", /\bmachine learning\b/i), K("Deep learning", /\bdeep learning\b/i), K("PyTorch"), K("TensorFlow"), K("scikit-learn", /\bscikit-?learn\b|\bsklearn\b/i), K("NLP", /\bnlp\b|natural language processing/i), K("Computer vision", /\bcomputer vision\b/i), K("LLMs", /\bllms?\b|large language model/i), K("RAG", /\bRAG\b|retrieval[- ]augmented/), K("AI agents", /\bagentic\b|\bai agents?\b/i), K("LangChain", /\blang(?:chain|graph)\b/i), K("Prompt engineering", /\bprompt engineering\b/i), K("MLflow"), K("Kubeflow"), K("SageMaker"), K("Vector databases", /\bvector (?:database|db|store)s?\b|\bpinecone\b|\bweaviate\b/i),
  K("Selenium"), K("Playwright"), K("Cypress", /\bCypress\b/), K("Appium"), K("JMeter"), K("Postman"), K("TestNG"), K("JUnit"), K("Cucumber"), K("API testing", /\bapi (?:test|automation)\w*/i), K("Manual testing", /\bmanual test\w*/i), K("Performance testing", /\b(?:performance|load) test\w*/i), K("Test automation", /\btest automation\b|\bautomat(?:ed|ion) test\w*/i), K("Jira"),
  K("SIEM", /\bsiem\b|\bsplunk\b|\bqradar\b|\bsentinel\b/i), K("Penetration testing", /\bpen(?:etration)?[- ]?test\w*/i), K("OWASP"), K("Burp Suite", /\bburp\b/i), K("Vulnerability management", /\bvulnerability (?:management|assessment)\b/i), K("IAM", /\biam\b|identity and access/i), K("ISO 27001", /\biso ?27001\b/i), K("SOC 2", /\bsoc ?2\b/i), K("Incident response", /\bincident response\b/i), K("Firewalls", /\bfirewalls?\b/i), K("TCP/IP", /\btcp\/ip\b/i),
  K("Data structures and algorithms", /\bdata structures?\b|\balgorithms? and data\b/i), K("System design", /\bsystem design\b|\bdistributed systems?\b/i), K("Verilog", /\b(?:system)?verilog\b/i), K("Embedded C", /\bembedded c\b/i), K("RTOS"), K("MATLAB"), K("Salesforce"), K("SAP", /\bSAP\b/), K("ServiceNow"), K("Figma"), K("Agile", /\bagile\b|\bscrum\b/i), K("SEO", /\bSEO\b/), K("Google Analytics"), K("Tally", /\bTally\b/), K("GST", /\bGST\b/),
  K("Field sales", /\bfield sales\b|\bcold call\w*|\bmerchant (?:acquisition|onboarding)\b/i), K("Lead generation", /\blead generation\b/i), K("Negotiation", /\bnegotiat\w+/i), K("CRM", /\bCRM\b/), K("Customer service", /\bcustomer (?:service|support)\b/i), K("Team management", /\b(?:team (?:management|handling)|managing (?:a |the )?teams?|handling (?:a )?team)\b/i), K("Stakeholder management", /\bstakeholder management\b|\bmanag\w+ stakeholders\b/i), K("Project management", /\bproject management\b/i), K("Accounting", /\baccounting\b|\bbookkeeping\b/i), K("Reconciliation", /\breconciliations?\b/i), K("Financial modelling", /\bfinancial model+ing\b/i), K("KYC and AML", /\bkyc\b|\baml\b/i), K("Recruitment", /\b(?:end[- ]to[- ]end recruitment|talent ac?quisition|sourcing candidates)\b/i), K("Digital marketing", /\bdigital marketing\b|\bperformance marketing\b/i), K("Content writing", /\bcontent writing\b|\bcopywriting\b/i), K("Supply chain", /\bsupply chain\b/i), K("PowerPoint", /\bpowerpoint\b/i), K("Hindi", /\bHindi\b/),
];
export const skillsOf = (title, body) => { const t = title + "\n" + body.join("\n"); return SKILLS.map(([s, re], i) => { const all = t.match(new RegExp(re.source, re.flags + "g")) || []; return [s, all.length + (re.test(title) ? 20 : 0), i]; }).filter((x) => x[1]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, 10).map((x) => x[0]); };

/** Two or three opening lines about the work itself, at most 260 letters, in the employer's words and shown as such. */
export function opening(body) {
  const head = /^(?:about the (?:role|job|position|opportunity)|the (?:role|opportunity|job)|role (?:overview|summary|description)|(?:job|position) (?:summary|overview|description|purpose)|overview|summary|what you(?:['’]ll| will)(?: be)? do\w*|your (?:role|responsibilities|mission)|(?:key |core |primary )?responsibilities|what will you do|the work)\b.{0,30}$/i;
  const i = body.findIndex((l) => l.length < 60 && head.test(l.replace(/[:*•?]+$/g, "").trim())); if (i < 0) return "";
  let s = ""; for (const l of body.slice(i + 1, i + 6)) { if (l.length < 25) { if (s) break; continue; } s += (s ? " " : "") + l.replace(/^[•·*–-]\s*/, "") + (/[.!?;:]$/.test(l) ? "" : "."); if (s.length > 200) break; }
  if (s.length < 40) return ""; if (s.length <= 260) return s;
  const cut = s.slice(0, 260), stop = cut.lastIndexOf(". "); return stop > 120 ? cut.slice(0, stop + 1) : cut.replace(/\s+\S*$/, "") + "…";
}
const inr = (n) => (n >= 1e5 ? "₹" + +(n / 1e5).toFixed(1) + " lakh" : "₹" + Math.round(n).toLocaleString("en-IN"));
export const pay = (min, max, currency, per) => (currency !== "INR" || !(min > 0) ? "" : inr(min) + (max > min ? " to " + inr(max) : "") + (/year|annual/i.test(per) ? " a year" : /month/i.test(per) ? " a month" : /hour/i.test(per) ? " an hour" : ""));
const TYPE = [["Internship", /\bintern(?:s|ship)?\b/i], ["Contract", /contract|temporary|fixed|freelance|consultant/i], ["Part time", /part/i], ["Full time", /full|permanent|regular|employee/i]];
export const typeOf = (s) => (TYPE.find(([, re]) => re.test(String(s || ""))) || [""])[0];

const iso = (d) => { const t = typeof d === "number" ? d : Date.parse(d || ""); return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : ""; };
/** One posting from any of the three systems, in one shape; null if it isn't in India. */
export function read(ats, src, x) {
  let title, names, html, url, posted, closes = "", type = "", salary = "", mode = "", id;
  if (ats === "greenhouse") {
    title = x.title; names = [x.location?.name]; if (!place(names) && /remote|hybrid|multiple|various/i.test(x.location?.name || "")) names = [...names, ...(x.offices || []).flatMap((o) => [o.name, o.location?.name ?? o.location])];
    html = unescapeHtml(x.content); url = x.absolute_url; posted = x.first_published || x.updated_at; closes = iso(x.application_deadline); id = x.id;
    const meta = (x.metadata || []).find?.((m) => /employment type|job type|time type/i.test(m.name || "")); type = typeOf(Array.isArray(meta?.value) ? meta.value[0] : meta?.value);
  } else if (ats === "lever") {
    title = x.text; names = x.categories?.allLocations?.length ? x.categories.allLocations : [x.categories?.location]; if (x.country === "IN") names = names.map((n) => `${n || ""}, India`);
    html = [x.descriptionBody || x.description, ...(x.lists || []).map((l) => `<h3>${l.text}</h3>${l.content}`), x.additional].join("\n"); url = x.hostedUrl; posted = x.createdAt; id = x.id; type = typeOf(x.categories?.commitment); mode = x.workplaceType;
    const s = x.salaryRange; if (s) salary = pay(s.min, s.max, s.currency, s.interval);
  } else {
    if (x.isListed === false) return null;
    const at = (a) => [a?.addressLocality, a?.addressRegion, a?.addressCountry].filter(Boolean).join(", ");
    title = x.title; names = [`${x.location || ""} ${at(x.address?.postalAddress)}`, ...(x.secondaryLocations || []).map((l) => `${l.location || ""} ${at(l.address?.postalAddress ?? l.address)}`)];
    html = x.descriptionHtml; url = x.jobUrl; posted = x.publishedAt; id = x.id; type = typeOf(x.employmentType); mode = x.workplaceType;
    const c = (x.compensation?.summaryComponents || []).find((k) => k.compensationType === "Salary"); if (c) salary = pay(c.minValue, c.maxValue, c.currencyCode, c.interval);
  }
  title = unescapeHtml(title).replace(/\s+/g, " ").trim(); if (/\b(?:dummy|do not apply|test job|refer and win|referral[- ]|general application|don.?t see|looking for something else|talent (?:pool|community)|future opportunit\w+|expression of interest)\b/i.test(title)) return null; // not a real opening
  const p = place(names); if (!p || !title || !/^https:\/\//.test(url || "")) return null;
  const body = lines(html), y = years(title, body), lvl = entry(title, body, y, type);
  const where = p.remote || /^remote$/i.test(mode || "") ? "remote" : /hybrid/i.test(mode || "") || /\bhybrid\b/i.test(names.join(" ") + " " + title) ? "hybrid" : /on-?site/i.test(mode || "") ? "onsite" : "";
  const out = { id: `${ats[0]}-${src.id}-${id}`, t: title, o: src.name, c: p.cities, k: kindOf(title), u: url, p: iso(posted), s: skillsOf(title, body), x: opening(body) };
  if (p.town) out.a = p.town; if (y) out.y = y; if (lvl) out.l = lvl; if (where) out.w = where; if (closes) out.e = closes; if (type || lvl === "intern") out.j = type || "Internship"; if (salary) out.m = salary;
  return out;
}

/** ISRO's own table of openings: centre, post, advertisement number, opening and last date. Only notices still open on `today`. */
export function isro(html, today) {
  const MON = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
  const day = (s) => { s = s.replace(/(\d)(st|nd|rd|th)\b/gi, "$1"); let m = /([a-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(20\d\d)/i.exec(s), d, mo, y; if (m) { mo = MON.indexOf(m[1].toLowerCase()); d = +m[2]; y = +m[3]; } else if ((m = /(\d{1,2})[\s./-]+([a-z]{3})[a-z]*[\s.,/-]+(20\d\d)/i.exec(s))) { d = +m[1]; mo = MON.indexOf(m[2].toLowerCase()); y = +m[3]; } else if ((m = /(\d{1,2})[./-](\d{1,2})[./-](20\d\d)/.exec(s))) { d = +m[1]; mo = +m[2] - 1; y = +m[3]; } else return ""; return mo < 0 || mo > 11 || d > 31 ? "" : new Date(Date.UTC(y, mo, d)).toISOString().slice(0, 10); };
  const out = []; for (const [, row] of String(html).matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => m[1]), txt = cells.map((c) => lines(c).join(" ")); if (cells.length < 5) continue;
    const dates = txt.map(day), i = dates.findIndex(Boolean); if (i < 0) continue; const open = dates[i], end = dates.slice(i + 1).find(Boolean) || "";
    if (!end || end < today || !txt[1] || txt[1].length < 4) continue;
    const href = [...row.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]).find((h) => !/^(?:#|javascript|mailto)/i.test(h)); let u = "https://www.isro.gov.in/CurrentOpportunities.html"; try { const a = new URL(href, "https://www.isro.gov.in/"); if (href && a.protocol === "https:" && a.hostname.endsWith(".gov.in")) u = a.href; } catch {}
    out.push({ org: "ISRO" + (txt[0] ? ", " + txt[0] : ""), post: txt[1].slice(0, 220), ref: txt[2] && !dates[2] ? txt[2].slice(0, 60) : "", open, end, u, src: "feed" });
  }
  return out;
}

/** IBPS runs the online forms for many public banks, insurers and boards. Its home page lists them with the day registration opened; the closing day is only in each notice. */
export function ibps(html, today) {
  const MON = "jan feb mar apr may jun jul aug sep oct nov dec".split(" "), out = new Map(), from = new Date(Date.parse(today) - 24 * 864e5).toISOString().slice(0, 10);
  for (const [, u, inner] of String(html).matchAll(/<a\b[^>]*href="(https:\/\/ibpsreg\.ibps\.in\/[\w-]+\/?)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const t = lines(inner).join(" "), m = /^(.*?)[\s:,-]*registration\s+from\s*:?\s*(\d{1,2})[-\s/]([a-z]{3})[a-z]*[-\s/](20\d\d|\d\d)\b/i.exec(t); if (!m) continue;
    const mo = MON.indexOf(m[3].toLowerCase()); if (mo < 0) continue; const open = new Date(Date.UTC(m[4].length === 2 ? 2000 + +m[4] : +m[4], mo, +m[2])).toISOString().slice(0, 10);
    const post = m[1].replace(/\s+/g, " ").trim(), org = /^([A-Z][A-Za-z]{2,}(?: Bank)?)\s+/.exec(post)?.[1] || ""; if (post.length < 8 || open < from || open > new Date(Date.parse(today) + 30 * 864e5).toISOString().slice(0, 10)) continue;
    out.set(u, { org: ORG[org] || org || "Through IBPS", post: (org ? post.slice(org.length).trim() : post).slice(0, 200), ref: "", open, end: "", u, src: "ibps" });
  }
  return [...out.values()];
}
const ORG = { NABFID: "NaBFID (infrastructure bank)", OICL: "Oriental Insurance", UIICL: "United India Insurance", NIACL: "New India Assurance", NICL: "National Insurance", RCF: "Rashtriya Chemicals and Fertilizers", NABARD: "NABARD", IPPBL: "India Post Payments Bank", BOM: "Bank of Maharashtra", DPA: "Deendayal Port Authority", SBI: "State Bank of India", RBI: "Reserve Bank of India", BOB: "Bank of Baroda", BOI: "Bank of India", PNB: "Punjab National Bank", IOB: "Indian Overseas Bank", CBI: "Central Bank of India", LIC: "Life Insurance Corporation" };

// A day written as 24/12/2026, 06-01-2027, 12-Jan-2027 or 24 Dec 2026, as 2026-12-24. India writes the day first.
const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
export function indianDay(s) {
  let m = /(\d{1,2})(?:st|nd|rd|th)?[\s./-]+([a-z]{3})[a-z]*[\s.,/-]+(20\d\d)/i.exec(s), d, mo, y;
  if (m) { d = +m[1]; mo = MONTHS.indexOf(m[2].toLowerCase()); y = +m[3]; } else if ((m = /(\d{1,2})[./-](\d{1,2})[./-](20\d\d)/.exec(s))) { d = +m[1]; mo = +m[2] - 1; y = +m[3]; } else return "";
  return mo < 0 || mo > 11 || d < 1 || d > 31 ? "" : new Date(Date.UTC(y, mo, d)).toISOString().slice(0, 10);
}
const ago = (today, n) => new Date(Date.parse(today) - n * 864e5).toISOString().slice(0, 10), short = (t, n = 170) => (t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t);
// Only links on the notice's own site, over https, and only number, title, dates and link are kept: the notice itself stays where it is.
const onSite = (href, base, host) => { try { const u = new URL(href, base); if (u.hostname.replace(/^www\./, "") !== host) return ""; u.protocol = "https:"; return u.href; } catch { return ""; } };

/** UPSC's own RSS feed of recruitment advertisements. It gives the number, the day and the notice, not the closing day. */
export function upsc(xml, today) {
  const out = new Map(); for (const [, item] of String(xml).matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const get = (t) => unescapeHtml((new RegExp(`<${t}\\b[^>]*>([\\s\\S]*?)</${t}>`, "i").exec(item)?.[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "")).trim();
    const m = /advertisement\s*no\.?\s*-?\s*(\d{1,3})\s*[-/]\s*(20\d\d)/i.exec(get("guid") + " " + get("description") + " " + get("title")), u = onSite(get("link"), "https://www.upsc.gov.in/", "upsc.gov.in"), t = Date.parse(get("pubDate"));
    if (!m || !u || !(t > 0)) continue; const open = new Date(t + 5.5 * 36e5).toISOString().slice(0, 10); if (open < ago(today, 45)) continue;
    const ref = `Advertisement ${+m[1]}/${m[2]}`; if (!out.has(ref)) out.set(ref, { org: "UPSC", post: "Direct recruitment to several posts; the notice lists them", ref, open, end: "", u, apply: "https://upsconline.nic.in", src: "upsc" });
  }
  return [...out.values()];
}
/** BARC's table of openings: number, title, last date, details. */
export function barc(html, today) {
  const out = []; for (const [, row] of String(html).matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => m[1]); if (cells.length < 3) continue;
    const txt = cells.map((c) => lines(c).join(" ")), i = txt.findIndex((t, k) => k > 1 && t.length < 60 && indianDay(t)); if (i < 0) continue;
    const end = indianDay(txt[i]), post = short(txt[1].replace(/\s*(?:click here|apply online|online application)[\s\S]*$/i, "").trim()); if (end < today || post.length < 12) continue;
    const u = [...row.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map((m) => onSite(m[1], "https://www.barc.gov.in/careers/", "barc.gov.in")).find((h) => /\.pdf$/i.test(h)) || "https://www.barc.gov.in/careers/recruitment.html";
    out.push({ org: "BARC, Department of Atomic Energy", post, ref: txt[0] && txt[0].length < 40 ? txt[0] : "", open: "", end, u, src: "barc" });
  }
  return out;
}
/** BEL's page of notices: a heading, its files, the place and "Last Date to Apply". A notice with no last date isn't listed, because nothing shows when it ends. */
export function bel(html, today) {
  const page = String(html).replace(/<(script|style)[\s\S]*?<\/\1>/gi, ""), heads = [...page.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map((m) => ({ at: m.index, t: lines(m[1]).join(" ") })).filter((h) => h.t.length > 20 && !/last date/i.test(h.t) && /recruit|engage|selection|walk-?in|apprentice|trainee|engineer|officer|manager/i.test(h.t));
  const out = []; heads.forEach((h, k) => {
    const part = page.slice(h.at, heads[k + 1]?.at ?? page.length), text = lines(part).join(" "), m = /last date[^0-9]{0,40}(\d{1,2}[\s./-]+(?:\d{1,2}|[a-z]{3,9})[\s.,/-]+20\d\d)/i.exec(text), end = m ? indianDay(m[1]) : ""; if (!end || end < today) return;
    const u = [...part.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map((x) => onSite(x[1], "https://bel-india.in/", "bel-india.in")).find((x) => /\.pdf$/i.test(x)) || "https://bel-india.in/job-notifications/";
    const post = short(h.t.replace(/^(?:recruitment|selection|engagement)\s+(?:for|of)\s+(?:the\s+)?/i, "").replace(/[.\s]+$/, "")); out.push({ org: "Bharat Electronics (BEL)", post: post[0].toUpperCase() + post.slice(1), ref: "", open: "", end, u, src: "bel" });
  });
  return out;
}
