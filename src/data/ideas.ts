/** The ideas lab: ideas worked on a little at a time, in the open. Newest log line first. Keep "tested" and "guess" honest. */
export interface Source { name: string; url: string }
export interface Idea {
  slug: string; title: string; field: string; line: string;
  status: "Building" | "Researching" | "Idea";
  problem: string; who: string; exists: string; isNew: string; money: string; risks: string; smallest: string;
  steps?: { t: string; done?: boolean }[];
  log: { d: string; t: string }[];
  sources: Source[];
}

export const IDEAS: Idea[] = [
  {
    slug: "learn-from-mistakes", title: "A revision deck made from your own wrong answers", field: "Education", status: "Building",
    line: "Every question you get wrong in a past paper comes back to you later, at the right time, until you get it right.",
    problem: "Students solve past papers, check the answers and move on. The questions they got wrong are the most useful ones to see again, but they rarely come back to them.",
    who: "Anyone preparing for GATE, JEE, NEET, JAM, CAT, UPSC or the other exams on this site, especially those studying alone with no teacher to set revision.",
    exists: "Flashcard apps such as Anki already space out reviews, but you have to type every card yourself. Research on retrieval practice is strong: a review of 217 studies found that practising recall beats re-reading, in classrooms as well as in labs, and helps most when the gap before the test is more than a day.",
    isNew: "The deck builds itself from the solved papers on this site, with the worked solution on the back of each card. It runs on your own device, with no account and nothing to pay.",
    money: "It stays free for students. A school or coaching centre could one day sponsor a version with its own question bank. That is a guess, not a plan, and nothing here will ever charge students.",
    risks: "Cards live only in your browser, so clearing site data deletes them until there is a way to save a copy. Some papers here use unofficial answer keys, so the card says so when that is the case.",
    smallest: "When you answer a question wrongly in any solved paper, it is saved on your device. A new Mistakes deck in Flashcards shows them again after one day, three days, a week and so on.",
    steps: [
      { t: "Save each wrong answer from a past paper on your device" },
      { t: "Show them in a Mistakes deck in Flashcards, spaced out over days" },
      { t: "Show which topics you miss most, week by week" },
      { t: "Let you save the deck to a file and load it on another device" },
    ],
    log: [{ d: "2026-12-31", t: "Chosen as the first idea to build. Plan written in four steps; step 1 is next." }],
    sources: [{ name: "Learning Scientists: summary of Adesope, Trevisan and Sundararajan (2017), 217 retrieval practice studies", url: "https://www.learningscientists.org/blog/2017/2/9-1" }],
  },
  {
    slug: "honest-ai-video", title: "Explainer videos made with AI, and labelled as AI", field: "AI and media", status: "Idea",
    line: "Turn a lesson into a short narrated video, trained only on video that may be used, and always marked as made with AI.",
    problem: "A good explainer video takes days to make, so most topics never get one, and most of those that exist are in English.",
    who: "Teachers and students, and viewers in languages that few explainers are made in.",
    exists: "Several companies now make video from text. Moonvalley says its Marey model was trained only on openly licensed footage, which shows that training without scraping is possible. The C2PA standard, known as Content Credentials, adds a signed record to a file that says how it was made, including whether AI made it.",
    isNew: "The idea started as a model trained on YouTube videos whose output feels made by a person. This version keeps the useful part and drops the risky part: it learns only from openly licensed or permitted video, and every video carries a visible label and Content Credentials. It is for teaching only, never for passing as a real person.",
    money: "Free for learners. Schools and publishers might pay for videos in their own style or language. That is a guess.",
    risks: "Training a video model from scratch needs many expensive graphics chips, far beyond a free project, so the first versions must reuse open models or skip video generation. Realistic fake people can deceive, so no real person's face or voice is copied. Copyright and platform rules both apply.",
    smallest: "A tool in the browser that turns one of this site's lessons into a narrated slideshow, using the browser's own speech, with Made with AI shown on every frame.",
    log: [{ d: "2026-12-31", t: "Idea written up from the owner's suggestion, reworked to use permitted video and clear labels." }],
    sources: [
      { name: "TechCrunch: Moonvalley's Marey model, trained on openly licensed data", url: "https://techcrunch.com/2025/07/08/moonvalleys-ethical-ai-video-model-for-filmmakers-is-now-publicly-available" },
      { name: "C2PA: implementation guidance for Content Credentials", url: "https://spec.c2pa.org/specifications/specifications/2.3/guidance/Guidance.html" },
    ],
  },
  {
    slug: "heat-alerts", title: "Heat risk warnings in Indian languages", field: "Climate and health", status: "Researching",
    line: "A plain page that says how dangerous the next three days' heat is where you are, in your language.",
    problem: "Heatwaves in India can kill. Temperature alone hides the danger, because humid heat stops sweat from cooling the body, and warnings often don't reach people in a language and form they use.",
    who: "Outdoor workers, older people, families without cooling, and the people who look after them.",
    exists: "Open-Meteo gives forecasts free with no key for non-commercial use, up to 10,000 calls a day. CrisisReady at Harvard's Balsari Lab offers a research tool with heat measures such as heat index and wet-bulb globe temperature, using the same kind of data.",
    isNew: "A simple, free page for the public rather than for researchers: your place, the next three days, one clear level, and what to do, in Hindi and other Indian languages.",
    money: "Free for everyone. Local governments or charities might fund text alerts to people without smartphones. That is a guess.",
    risks: "Forecasts can be wrong, so the page says how sure it is. It gives general safety advice from official public-health guidance, and no medical advice for any one person.",
    smallest: "A browser page that reads your location, fetches the next three days from Open-Meteo, works out the heat index, and shows one colour and a few plain lines.",
    log: [{ d: "2026-12-31", t: "Data sources found and checked: Open-Meteo is free with no key, CrisisReady shows the measures to use." }],
    sources: [
      { name: "Open-Meteo: free weather forecasts", url: "https://open-meteo.com/" },
      { name: "CrisisReady Heat Risk, Balsari Lab, Harvard", url: "https://www.crisisready.io/heatrisk/" },
    ],
  },
  {
    slug: "offline-tutor", title: "A study kit that works with no internet", field: "Education", status: "Idea",
    line: "Papers, lessons and a small AI helper that keep working on a phone with no signal.",
    problem: "Many students study where the internet is slow, costly or missing, so online study tools fail them just when they need them.",
    who: "Students in villages and small towns, and anyone on a tight data plan.",
    exists: "This site can already run small AI models on your own device in Ask Poly, and its app can be installed. What is missing is a way to keep the papers and lessons ready offline.",
    isNew: "One download that holds a chosen exam's papers, solutions and lessons, with a small helper that runs on the phone itself.",
    money: "Free. A charity or a state education board might fund printed QR codes or school devices. That is a guess.",
    risks: "Small models make more mistakes, so the helper shows its answers as a guide and points to the worked solution. Phones have little space, so the kit is split by exam.",
    smallest: "A button on each exam folder that saves its papers for reading offline.",
    log: [{ d: "2026-12-31", t: "Idea written up." }],
    sources: [],
  },
];
