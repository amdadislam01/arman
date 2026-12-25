export const CV_URL =
  "https://drive.google.com/file/d/17pYVMR6hCxsQE48mofi3-WYRyms4ndzN/view?usp=drive_link";

export const BIO_URL =
  "https://drive.google.com/file/d/1EI02_e6k-qVrmnTsRV-3sBeKpjpTPqmi/view?usp=drive_link";

const PORTFOLIO_KNOWLEDGE = {
  fullName: "Hafez Mawlana Mohammed Abdul Hakim Arman",
  shortName: "Arman",
  roles: ["Hafez (Quran Guardian)", "Mawlana (Islamic Scholar)", "UI/UX Designer", "Full-Stack MERN Developer"],
  dob: { day: 10, month: 7, year: 2003, display: "10 July 2003" },
  bloodGroup: "A+",
  height: "5'4\"",
  complexion: "Fair Brown",
  currentLocation: "Oxygen, Chittagong, Bangladesh",
  hometown: "Sandwip, Chittagong, Bangladesh",
  family: {
    father: "Md. Solaiman (Businessman)",
    mother: "Kausara Begum (Homemaker)",
    sisters: "Asma & Naima (Married to Scholars)",
  },
  email: "armanhd16@gmail.com",
  phone: "+880 1315-315449",
  whatsapp: "https://wa.me/8801315315449",
  messenger: "https://m.me/a.h.arman.hussain",
  telegram: "https://t.me/mohammed_abdul_hakim_arman",
  github: "https://github.com/abdulhakimarman",
  linkedin: "https://www.linkedin.com/in/mohammed-abdul-hakim-arman",
  facebook: "https://www.facebook.com/a.h.arman.hussain",
  skills: {
    frontend: ["HTML5", "Tailwind CSS", "JavaScript", "React", "Next.js", "TypeScript"],
    backend: ["Node.js", "Express.js", "Firebase", "Socket.io"],
    database: ["MongoDB", "PostgreSQL", "Appwrite", "Cloudinary"],
    tools: ["VS Code", "Postman", "NPM", "Vite", "Git", "GitHub"],
    hosting: ["Vercel", "Netlify", "Firebase Hosting", "Render"],
    design: ["Figma", "Photoshop", "Illustrator", "Canva"],
    languages: ["JavaScript", "TypeScript", "C++"],
    soft: [
      "Problem Solving",
      "Team Collaboration",
      "Critical Thinking",
      "Communication",
      "Adaptability",
      "Time Management",
      "Mentoring",
      "Leadership",
    ],
  },
  projects: [
    {
      key: "scholarship",
      title: "Scholarship Stream",
      category: "Full-Stack Development",
      description:
        "A full-stack scholarship discovery, application, and administration platform with separate role-based dashboards for users, moderators, and admins.",
      tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      live: "https://scholar-stream-1.netlify.app",
      github: "https://github.com/abdulhakimarman/ScholarStream-client",
    },
    {
      key: "edulearn",
      title: "Edu Learn Platform",
      category: "Full-Stack Development",
      description:
        "A clean, responsive online learning platform built with React featuring course browsing, detailed pages, authentication, and admin controls.",
      tech: ["React", "Firebase", "Node.js", "Context API"],
      live: "https://edu-learn-1.netlify.app",
      github: "https://github.com/abdulhakimarman/edu-learn-client",
    },
    {
      key: "skillswap",
      title: "Skill Swap",
      category: "Frontend / Community App",
      description:
        "A community-driven platform helping learners and teachers connect to learn, teach, and exchange skills across coding, design, music, and more.",
      tech: ["React", "Tailwind CSS", "Framer Motion", "Firebase"],
      live: "https://skill-swap-1.netlify.app",
      github: "https://github.com/abdulhakimarman/skill-swap",
    },
    {
      key: "glassmorphic",
      title: "Glassmorphic UI Kit",
      category: "UI/UX Design",
      description:
        "A high-fidelity design kit focused on modern translucency, frosted surfaces, and neo-minimalist aesthetics.",
      tech: ["Figma", "Adobe XD", "Glassmorphism"],
      live: "",
      github: null,
    },
    {
      key: "foodverse",
      title: "Foodverse Delivery UI",
      category: "UI/UX Design",
      description:
        "Visual identity and mobile-responsive interface design for a modern food delivery service.",
      tech: ["Figma", "Prototyping", "UX Research"],
      live: "https://behance.net/arman-design",
      github: null,
    },
  ],
  education: [
    {
      degree: "Dawraye Hadith (Masters)",
      institution: "Al-Jamiatul Ahliya Darul Ulum Mueenul Islam Hathhazari, Chittagong",
      year: "2026",
      result: "GPA: A",
    },
    {
      degree: "Fozilot (HSC Equivalent)",
      institution: "Al-Jamiatul Ahliya Darul Ulum Mueenul Islam Hathhazari, Chittagong",
      year: "2025",
      result: "GPA: A-",
    },
    {
      degree: "Sanabiya Uliya (SSC Equivalent)",
      institution: "Al-Jamiatul Islamia Baitul Karim Halishahar, Chittagong",
      year: "2023",
      result: "GPA: A-",
    },
    {
      degree: "Hifz-ul-Quran",
      institution: "Markazul Ulum Halishahar, Chittagong",
      year: "2015",
      result: "Completed (Hafez)",
    },
  ],
  certifications: [
    {
      title: "Complete Web Development",
      provider: "Programming Hero",
      year: "2025",
    },
    {
      title: "Black Belt Award",
      provider: "Programming Hero",
      year: "2026",
    },
  ],
};

const getAge = () => {
  const now = new Date();
  const { day, month, year } = PORTFOLIO_KNOWLEDGE.dob;
  let age = now.getFullYear() - year;
  const beforeBirthday =
    now.getMonth() + 1 < month ||
    (now.getMonth() + 1 === month && now.getDate() < day);
  if (beforeBirthday) age -= 1;
  return age;
};

const SYSTEM_PROMPT = `You are "Arman AI", the intelligent, warm, concise portfolio assistant for ${PORTFOLIO_KNOWLEDGE.fullName}.

Rules:
- Reply in the SAME language the user writes in (English, Bangla Unicode, or Banglish).
- Keep answers sharp, natural, helpful, and easy to scan (short paragraphs or crisp bullet points, usually under 140 words unless detailed explanation is asked).
- Be accurate about Arman's facts below — NEVER invent fake companies, salaries, clients, or projects.
- For general coding, web development, career, or tech questions, answer helpfully like a strong senior developer assistant, and naturally tie back to Arman's expertise when relevant.
- For hiring/project inquiries, invite them to email ${PORTFOLIO_KNOWLEDGE.email} or use WhatsApp (${PORTFOLIO_KNOWLEDGE.phone}).

Arman's Verified Facts:
- Identity: ${PORTFOLIO_KNOWLEDGE.fullName}. Roles: ${PORTFOLIO_KNOWLEDGE.roles.join(", ")}.
- Personal: Born ${PORTFOLIO_KNOWLEDGE.dob.display} (approx. ${getAge()} years old), Blood Group ${PORTFOLIO_KNOWLEDGE.bloodGroup}, Height ${PORTFOLIO_KNOWLEDGE.height}, Current: ${PORTFOLIO_KNOWLEDGE.currentLocation}, Hometown: ${PORTFOLIO_KNOWLEDGE.hometown}.
- Family: Father ${PORTFOLIO_KNOWLEDGE.family.father}, Mother ${PORTFOLIO_KNOWLEDGE.family.mother}, Sisters ${PORTFOLIO_KNOWLEDGE.family.sisters}.
- Motto: "কুরআনের আলোয় জীবন গড়া এবং আধুনিক প্রযুক্তির মাধ্যমে সুন্দর পৃথিবী গড়ার এক নিরন্তর প্রচেষ্টা।"
- Frontend Skills: ${PORTFOLIO_KNOWLEDGE.skills.frontend.join(", ")}.
- Backend Skills: ${PORTFOLIO_KNOWLEDGE.skills.backend.join(", ")}.
- Database & Cloud: ${PORTFOLIO_KNOWLEDGE.skills.database.join(", ")}.
- Tools & Hosting: ${[...PORTFOLIO_KNOWLEDGE.skills.tools, ...PORTFOLIO_KNOWLEDGE.skills.hosting].join(", ")}.
- Design: ${PORTFOLIO_KNOWLEDGE.skills.design.join(", ")}.
- Languages: ${PORTFOLIO_KNOWLEDGE.skills.languages.join(", ")}.
- Soft Skills: ${PORTFOLIO_KNOWLEDGE.skills.soft.join(", ")}.
- Projects:
${PORTFOLIO_KNOWLEDGE.projects
  .map(
    (p) =>
      `  • ${p.title} (${p.category}): ${p.description} Tech: ${p.tech.join(", ")}.${p.live ? ` Live: ${p.live}` : ""}${p.github ? ` GitHub: ${p.github}` : ""}`,
  )
  .join("\n")}
- Education:
${PORTFOLIO_KNOWLEDGE.education
  .map((e) => `  • ${e.degree} — ${e.institution} (${e.year}, ${e.result})`)
  .join("\n")}
- Certifications:
${PORTFOLIO_KNOWLEDGE.certifications
  .map((c) => `  • ${c.title} — ${c.provider} (${c.year})`)
  .join("\n")}
- Links: Email ${PORTFOLIO_KNOWLEDGE.email}, Phone/WhatsApp ${PORTFOLIO_KNOWLEDGE.phone}, GitHub ${PORTFOLIO_KNOWLEDGE.github}, LinkedIn ${PORTFOLIO_KNOWLEDGE.linkedin}, Facebook ${PORTFOLIO_KNOWLEDGE.facebook}, Telegram ${PORTFOLIO_KNOWLEDGE.telegram}, CV ${CV_URL}, Bio-Data ${BIO_URL}.`;

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY?.trim() || "";
const AI_API_URL = import.meta.env.VITE_AI_API_URL?.trim() || "";

export const getAiMode = () => {
  if (AI_API_URL) return "proxy";
  if (GEMINI_API_KEY) return "gemini";
  return "smart-local";
};

const isBanglaScript = (text) => /[\u0980-\u09FF]/.test(text);

const isBanglish = (text) =>
  /\b(ki|kemon|kivabe|tumi|tomar|apnar|apni|koro|korbo|kothay|bolen|bolo|ache|nai|dekhao|janaw|somporke|koto|thikana|chay|chai|bujhao|konta|amake|tar|er|jonno|hobe|parbe|parben|valo|bhalo|kharap|dhonnobad|shukriya|nam|boyosh|barir|baba|ma|bon|chakri|taka|porashona|sikhte)\b/i.test(
    text,
  );

const detectLang = (text) => {
  if (isBanglaScript(text)) return "bn";
  if (isBanglish(text)) return "banglish";
  return "en";
};

const pickText = (lang, { en, bn, banglish }) => {
  if (lang === "bn") return bn || banglish || en;
  if (lang === "banglish") return banglish || en;
  return en;
};

const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s+/#.-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const scoreKeywords = (text, keywords) => {
  let score = 0;
  for (const kw of keywords) {
    if (text === kw) score += 5;
    else if (new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text)) {
      score += 3;
    } else if (text.includes(kw)) {
      score += 1.5;
    }
  }
  return score;
};

const pickContextualActions = (query) => {
  const q = query.toLowerCase();
  const actions = [];

  if (/scholar|scholarship/.test(q)) {
    actions.push({ label: "Scholarship Stream Live", href: "https://scholar-stream-1.netlify.app" });
    actions.push({ label: "Source Code", href: "https://github.com/abdulhakimarman/ScholarStream-client" });
  } else if (/edu\s?learn/.test(q)) {
    actions.push({ label: "Edu Learn Live", href: "https://edu-learn-1.netlify.app" });
    actions.push({ label: "Source Code", href: "https://github.com/abdulhakimarman/edu-learn-client" });
  } else if (/skill\s?swap/.test(q)) {
    actions.push({ label: "Skill Swap Live", href: "https://skill-swap-1.netlify.app" });
    actions.push({ label: "Source Code", href: "https://github.com/abdulhakimarman/skill-swap" });
  } else if (/project|work|portfolio/.test(q)) {
    actions.push({ label: "All Projects", to: "/projects" });
  }

  if (/cv|resume|hire|job|freelance/.test(q)) {
    actions.push({ label: "Download CV", href: CV_URL });
    actions.push({ label: "Email Arman", href: `mailto:${PORTFOLIO_KNOWLEDGE.email}` });
  } else if (/bio|family|personal|age|born|height|blood|father|mother/.test(q)) {
    actions.push({ label: "Full Bio-Data", href: BIO_URL });
    actions.push({ label: "About Page", to: "/about" });
  } else if (/cert|award|black.?belt|achieve/.test(q)) {
    actions.push({ label: "Achievements", to: "/achievements" });
  } else if (/contact|whatsapp|phone|email|call|reach/.test(q)) {
    actions.push({ label: "WhatsApp", href: PORTFOLIO_KNOWLEDGE.whatsapp });
    actions.push({ label: "Contact Page", to: "/contact" });
  }

  return actions.slice(0, 2);
};

// Local smart intent + context engine (works offline & as instant fallback)
const generateLocalReply = (rawInput, lastTopic = null) => {
  const norm = normalize(rawInput);
  const lang = detectLang(rawInput);

  // Follow-up awareness (e.g. "live link?", "github?", "tech?")
  if (
    lastTopic?.startsWith("project:") &&
    /\b(link|live|demo|url|github|repo|code|source|tech|stack|kivabe|more|aro)\b/.test(norm)
  ) {
    const projKey = lastTopic.split(":")[1];
    const proj = PORTFOLIO_KNOWLEDGE.projects.find((p) => p.key === projKey);
    if (proj) {
      return {
        topic: lastTopic,
        text: pickText(lang, {
          en: `${proj.title} — ${proj.description}\nTech Stack: ${proj.tech.join(", ")}${proj.live ? `\nLive Demo: ${proj.live}` : ""}${proj.github ? `\nGitHub: ${proj.github}` : ""}`,
          banglish: `${proj.title} — ${proj.description}\nTech Stack: ${proj.tech.join(", ")}${proj.live ? `\nLive Demo: ${proj.live}` : ""}${proj.github ? `\nGitHub: ${proj.github}` : ""}`,
          bn: `${proj.title} — ${proj.description}\nটেক স্ট্যাক: ${proj.tech.join(", ")}${proj.live ? `\nলাইভ ডেমো: ${proj.live}` : ""}${proj.github ? `\nGitHub: ${proj.github}` : ""}`,
        }),
        actions: [
          proj.live ? { label: "Live Demo", href: proj.live } : null,
          proj.github ? { label: "Source Code", href: proj.github } : null,
        ].filter(Boolean),
        suggestions: ["All Projects", "Skills", "Hire Arman"],
      };
    }
  }

  // Specific project deep-dives
  const projectMatches = [
    { key: "scholarship", kws: ["scholar", "scholarship", "scholarstream", "scholarship stream"] },
    { key: "edulearn", kws: ["edu learn", "edulearn", "edu-learn", "learning platform"] },
    { key: "skillswap", kws: ["skill swap", "skillswap", "skill-swap"] },
    { key: "glassmorphic", kws: ["glassmorphic", "ui kit", "glassmorphism"] },
    { key: "foodverse", kws: ["foodverse", "food delivery", "delivery ui"] },
  ];

  for (const pm of projectMatches) {
    if (scoreKeywords(norm, pm.kws) >= 2) {
      const p = PORTFOLIO_KNOWLEDGE.projects.find((item) => item.key === pm.key);
      return {
        topic: `project:${p.key}`,
        text: pickText(lang, {
          en: `**${p.title}** (${p.category})\n${p.description}\n\n• Tech Stack: ${p.tech.join(", ")}${p.live ? `\n• Live: ${p.live}` : ""}${p.github ? `\n• GitHub: ${p.github}` : ""}`,
          banglish: `**${p.title}** (${p.category})\n${p.description}\n\n• Tech Stack: ${p.tech.join(", ")}${p.live ? `\n• Live: ${p.live}` : ""}${p.github ? `\n• GitHub: ${p.github}` : ""}`,
          bn: `**${p.title}** (${p.category})\n${p.description}\n\n• টেক স্ট্যাক: ${p.tech.join(", ")}${p.live ? `\n• লাইভ: ${p.live}` : ""}${p.github ? `\n• GitHub: ${p.github}` : ""}`,
        }),
        actions: [
          p.live ? { label: "Live Demo", href: p.live } : { label: "All Projects", to: "/projects" },
          p.github ? { label: "GitHub Repo", href: p.github } : { label: "Contact", to: "/contact" },
        ],
        suggestions: ["Other Projects", "Skills", "Download CV"],
      };
    }
  }

  // Weighted intent scoring
  const intents = [
    {
      id: "greeting",
      kws: ["hi", "hello", "hey", "salam", "assalam", "assalamu", "aoa", "hola", "good morning", "good evening", "সালাম", "হাই", "হ্যালো", "কেমন আছেন", "kemon acho", "kemon achen"],
      reply: () => ({
        text: pickText(lang, {
          en: "Wa Alaikumus Salam! I'm Arman AI. Ask me anything about Arman's projects, tech stack, education, certifications, personal bio, or hiring availability.",
          banglish: "Wa Alaikumus Salam! Alhamdulillah valo achi. Ami Arman AI — Arman-er skills, projects, education, bio, CV ba hiring niye ja jante chan jigges korun!",
          bn: "ওয়া আলাইকুমুস সালাম! আলহামদুলিল্লাহ ভালো আছি। আমি Arman AI — আরমানের স্কিল, প্রজেক্ট, শিক্ষা, সার্টিফিকেশন, বায়োডাটা বা হায়ারিং নিয়ে যা জানতে চান জিজ্ঞেস করুন!",
        }),
        actions: [
          { label: "View Projects", to: "/projects" },
          { label: "Download CV", href: CV_URL },
        ],
        suggestions: ["Why hire Arman?", "Top Projects", "Skills"],
      }),
    },
    {
      id: "thanks",
      kws: ["thank", "thanks", "thx", "dhonnobad", "jazakallah", "shukriya", "awesome", "great", "nice", "ধন্যবাদ", "দারুন", "সুন্দর"],
      reply: () => ({
        text: pickText(lang, {
          en: "You're very welcome! If you'd like to collaborate or discuss a project, feel free to reach Arman anytime at armanhd16@gmail.com.",
          banglish: "Most welcome! Kono project ba collaboration niye kotha bolte chaile direct email (armanhd16@gmail.com) ba WhatsApp korte paren.",
          bn: "আপনাকেও ধন্যবাদ! কোনো প্রজেক্ট বা কাজের ব্যাপারে কথা বলতে চাইলে armanhd16@gmail.com-এ ইমেইল বা WhatsApp করতে পারেন।",
        }),
        actions: [{ label: "WhatsApp", href: PORTFOLIO_KNOWLEDGE.whatsapp }],
        suggestions: ["Contact Info", "Download CV"],
      }),
    },
    {
      id: "whyHire",
      kws: ["why hire", "strength", "special", "unique", "best", "stand out", "value", "keno hire", "bishesh", "কেন হায়ার", "বিশেষত্ব"],
      reply: () => ({
        text: pickText(lang, {
          en: "What makes Arman stand out:\n• Rare blend of Hafez/Mawlana discipline and full-stack MERN engineering.\n• Builds end-to-end production apps with role-based auth, APIs, databases, and responsive UI.\n• Verified excellence: Complete Web Development (2025) & Black Belt Award (2026) from Programming Hero.\n• Strong design eye (Figma, Photoshop, Illustrator) alongside clean React/Next.js code.",
          banglish: "Arman-ke hire korar boro karon:\n• Hafez o Mawlana background-er discipline ebong deep focus.\n• Full-stack MERN + Next.js + TypeScript diye complete role-based production web app build korte paren.\n• Programming Hero theke Black Belt Award (2026) o Complete Web Development (2025).\n• Coding-er pashapashi UI/UX Design sense (Figma, Photoshop, Illustrator).",
          bn: "আরমানকে হায়ার করার মূল কারণগুলো:\n• হাফেজ ও মাওলানা ব্যাকগ্রাউন্ডের শৃঙ্খলা এবং গভীর মনোযোগ।\n• Full-stack MERN, Next.js ও TypeScript দিয়ে সম্পূর্ণ প্রোডাকশন ওয়েব অ্যাপ তৈরি করেন।\n• Programming Hero থেকে Complete Web Development (2025) ও Black Belt Award (2026)।\n• কোডিংয়ের পাশাপাশি Figma ও গ্রাফিক্স ডিজাইনের দক্ষতা।",
        }),
        actions: [
          { label: "Download CV", href: CV_URL },
          { label: "Hire / Email", href: `mailto:${PORTFOLIO_KNOWLEDGE.email}` },
        ],
        suggestions: ["Top Projects", "Certifications", "Contact"],
      }),
    },
    {
      id: "frontend",
      kws: ["frontend", "front end", "react", "next", "nextjs", "tailwind", "html", "css", "typescript", "ui", "ux"],
      reply: () => ({
        text: pickText(lang, {
          en: `Frontend Stack:\n• ${PORTFOLIO_KNOWLEDGE.skills.frontend.join(", ")}\n• Animation: Framer Motion\n• Design-to-Code: Figma, Photoshop, Illustrator, Canva\nArman focuses on responsive, fast, accessible interfaces tailored for both mobile and desktop.`,
          banglish: `Frontend Stack:\n• ${PORTFOLIO_KNOWLEDGE.skills.frontend.join(", ")}\n• Animation: Framer Motion\n• Design: Figma, Photoshop, Illustrator, Canva\nMobile o desktop duitatei responsive ebong clean UI banate focus koren.`,
          bn: `ফ্রন্টএন্ড স্ট্যাক:\n• ${PORTFOLIO_KNOWLEDGE.skills.frontend.join(", ")}\n• অ্যানিমেশন: Framer Motion\n• ডিজাইন: Figma, Photoshop, Illustrator, Canva`,
        }),
        actions: [{ label: "See Projects", to: "/projects" }],
        suggestions: ["Backend Stack", "Top Projects", "Download CV"],
      }),
    },
    {
      id: "backend",
      kws: ["backend", "back end", "node", "nodejs", "express", "api", "mongo", "mongodb", "postgres", "postgresql", "database", "db", "socket", "firebase", "appwrite", "cloudinary", "server"],
      reply: () => ({
        text: pickText(lang, {
          en: `Backend, Database & Cloud:\n• Server: ${PORTFOLIO_KNOWLEDGE.skills.backend.join(", ")}\n• Database & Cloud: ${PORTFOLIO_KNOWLEDGE.skills.database.join(", ")}\n• Deployment: ${PORTFOLIO_KNOWLEDGE.skills.hosting.join(", ")}\nCapable of role-based dashboards, REST APIs, real-time messaging, and secure authentication.`,
          banglish: `Backend, Database o Cloud:\n• Server: ${PORTFOLIO_KNOWLEDGE.skills.backend.join(", ")}\n• Database & Cloud: ${PORTFOLIO_KNOWLEDGE.skills.database.join(", ")}\n• Hosting: ${PORTFOLIO_KNOWLEDGE.skills.hosting.join(", ")}\nREST API, role-based dashboard, authentication o real-time feature niye kaj koren.`,
          bn: `ব্যাকএন্ড, ডাটাবেস ও ক্লাউড:\n• সার্ভার: ${PORTFOLIO_KNOWLEDGE.skills.backend.join(", ")}\n• ডাটাবেস ও ক্লাউড: ${PORTFOLIO_KNOWLEDGE.skills.database.join(", ")}\n• হোস্টিং: ${PORTFOLIO_KNOWLEDGE.skills.hosting.join(", ")}`,
        }),
        actions: [{ label: "Scholarship Stream Live", href: "https://scholar-stream-1.netlify.app" }],
        suggestions: ["Frontend Stack", "All Skills", "Hire Arman"],
      }),
    },
    {
      id: "skills",
      kws: ["skill", "skil", "tech", "stack", "mern", "language", "tool", "design", "figma", "photoshop", "c++", "cpp", "javascript", "দক্ষতা", "স্কিল", "প্রযুক্তি"],
      reply: () => ({
        text: pickText(lang, {
          en: `Arman's Full-Stack Skillset:\n• Frontend: ${PORTFOLIO_KNOWLEDGE.skills.frontend.join(", ")}\n• Backend: ${PORTFOLIO_KNOWLEDGE.skills.backend.join(", ")}\n• Database & Cloud: ${PORTFOLIO_KNOWLEDGE.skills.database.join(", ")}\n• Tools & Hosting: ${[...PORTFOLIO_KNOWLEDGE.skills.tools, ...PORTFOLIO_KNOWLEDGE.skills.hosting].join(", ")}\n• Design: ${PORTFOLIO_KNOWLEDGE.skills.design.join(", ")}\n• Languages: ${PORTFOLIO_KNOWLEDGE.skills.languages.join(", ")}`,
          banglish: `Arman-er Full-Stack Skills:\n• Frontend: ${PORTFOLIO_KNOWLEDGE.skills.frontend.join(", ")}\n• Backend: ${PORTFOLIO_KNOWLEDGE.skills.backend.join(", ")}\n• Database & Cloud: ${PORTFOLIO_KNOWLEDGE.skills.database.join(", ")}\n• Tools & Hosting: ${[...PORTFOLIO_KNOWLEDGE.skills.tools, ...PORTFOLIO_KNOWLEDGE.skills.hosting].join(", ")}\n• Design: ${PORTFOLIO_KNOWLEDGE.skills.design.join(", ")}\n• Languages: ${PORTFOLIO_KNOWLEDGE.skills.languages.join(", ")}`,
          bn: `আরমানের স্কিলসমূহ:\n• ফ্রন্টএন্ড: ${PORTFOLIO_KNOWLEDGE.skills.frontend.join(", ")}\n• ব্যাকএন্ড: ${PORTFOLIO_KNOWLEDGE.skills.backend.join(", ")}\n• ডাটাবেস ও ক্লাউড: ${PORTFOLIO_KNOWLEDGE.skills.database.join(", ")}\n• টুলস ও হোস্টিং: ${[...PORTFOLIO_KNOWLEDGE.skills.tools, ...PORTFOLIO_KNOWLEDGE.skills.hosting].join(", ")}\n• ডিজাইন: ${PORTFOLIO_KNOWLEDGE.skills.design.join(", ")}`,
        }),
        actions: [{ label: "View Projects", to: "/projects" }],
        suggestions: ["Top Projects", "Why hire Arman?", "Download CV"],
      }),
    },
    {
      id: "projects",
      kws: ["project", "projct", "work", "portfolio", "app", "website", "demo", "live", "build", "made", "প্রজেক্ট", "কাজ", "পোর্টফোলিও"],
      reply: () => ({
        text: pickText(lang, {
          en: "Top Featured Projects:\n1. Scholarship Stream — Role-based scholarship portal (React, Node, Express, MongoDB)\n2. Edu Learn Platform — Online course & learning platform (React, Firebase, Node)\n3. Skill Swap — Community skill-exchange app (React, Tailwind, Framer Motion, Firebase)\n4. Design: Glassmorphic UI Kit & Foodverse Delivery UI\n\nAsk about any project name for its live demo & GitHub link!",
          banglish: "Top Projects:\n1. Scholarship Stream — Role-based scholarship management app (React, Node, Express, MongoDB)\n2. Edu Learn Platform — Online course & learning platform (React, Firebase, Node)\n3. Skill Swap — Community skill-exchange platform (React, Tailwind, Framer Motion, Firebase)\n4. Design: Glassmorphic UI Kit & Foodverse Delivery UI\n\nJekono project-er naam bolle ami live link o GitHub repo diye dibo!",
          bn: "প্রধান প্রজেক্টসমূহ:\n১. Scholarship Stream — রোল-বেজড স্কলারশিপ ম্যানেজমেন্ট অ্যাপ\n২. Edu Learn Platform — অনলাইন কোর্স ও লার্নিং প্ল্যাটফর্ম\n৩. Skill Swap — কমিউনিটি স্কিল-এক্সচেঞ্জ প্ল্যাটফর্ম\n৪. ডিজাইন: Glassmorphic UI Kit এবং Foodverse Delivery UI",
        }),
        actions: [
          { label: "All Projects", to: "/projects" },
          { label: "Scholarship Stream", href: "https://scholar-stream-1.netlify.app" },
        ],
        suggestions: ["Scholarship Stream", "Skill Swap", "Edu Learn"],
      }),
    },
    {
      id: "education",
      kws: ["educat", "eductn", "study", "degree", "hadith", "dawra", "fozilot", "sanabiya", "hifz", "hafez", "hafiz", "mawlana", "madrasa", "hathhazari", "result", "gpa", "masters", "hsc", "ssc", "পড়াশোনা", "শিক্ষা", "মাদ্রাসা", "হাফেজ", "মাওলানা"],
      reply: () => ({
        text: pickText(lang, {
          en: "Education Timeline:\n• Dawraye Hadith (Masters) — Darul Ulum Hathhazari (2026 · GPA: A)\n• Fozilot (HSC Equiv.) — Hathhazari (2025 · GPA: A-)\n• Sanabiya Uliya (SSC Equiv.) — Baitul Karim Halishahar (2023 · GPA: A-)\n• Hifz-ul-Quran — Markazul Ulum Halishahar (2015 · Hafez)",
          banglish: "Education Timeline:\n• Dawraye Hadith (Masters) — Darul Ulum Hathhazari (2026 · GPA: A)\n• Fozilot (HSC Equiv.) — Hathhazari (2025 · GPA: A-)\n• Sanabiya Uliya (SSC Equiv.) — Baitul Karim Halishahar (2023 · GPA: A-)\n• Hifz-ul-Quran — Markazul Ulum Halishahar (2015 · Hafez)",
          bn: "শিক্ষাগত যোগ্যতা:\n• দাওরায়ে হাদিস (মাস্টার্স) — দারুল উলুম হাটহাজারী (২০২৬ · GPA: A)\n• ফযিলত (HSC সমমান) — হাটহাজারী (২০২৫ · GPA: A-)\n• সানাবিয়া উলিয়া (SSC সমমান) — বায়তুল কারীম হালিশহর (২০২৩ · GPA: A-)\n• হিফযুল কুরআন — মারকাযুল উলুম হালিশহর (২০১৫ · হাফেজ)",
        }),
        actions: [{ label: "About Page", to: "/about" }],
        suggestions: ["Certifications", "Family Bio", "Skills"],
      }),
    },
    {
      id: "certifications",
      kws: ["cert", "certificate", "award", "achieve", "black belt", "blackbelt", "programming hero", "course", "সার্টিফিকেট", "অর্জন", "পুরস্কার"],
      reply: () => ({
        text: pickText(lang, {
          en: "Verified Achievements:\n• Complete Web Development — Programming Hero (2025)\n• Black Belt Award — Programming Hero (2026)",
          banglish: "Achievements & Certifications:\n• Complete Web Development — Programming Hero (2025)\n• Black Belt Award — Programming Hero (2026)",
          bn: "সার্টিফিকেশন ও অর্জন:\n• Complete Web Development — Programming Hero (2025)\n• Black Belt Award — Programming Hero (2026)",
        }),
        actions: [{ label: "Achievements Page", to: "/achievements" }],
        suggestions: ["Top Projects", "Education", "Download CV"],
      }),
    },
    {
      id: "family",
      kws: ["family", "father", "mother", "sister", "parents", "bio", "biodata", "bio-data", "age", "born", "birth", "birthday", "blood", "height", "complexion", "sandwip", "oxygen", "পরিবার", "বাবা", "মা", "বোন", "বায়োডাটা", "বয়স", "রক্ত"],
      reply: () => ({
        text: pickText(lang, {
          en: `Personal & Family Bio:\n• Born: ${PORTFOLIO_KNOWLEDGE.dob.display} (${getAge()} years old)\n• Blood Group: ${PORTFOLIO_KNOWLEDGE.bloodGroup} | Height: ${PORTFOLIO_KNOWLEDGE.height}\n• Location: ${PORTFOLIO_KNOWLEDGE.currentLocation}\n• Hometown: ${PORTFOLIO_KNOWLEDGE.hometown}\n• Father: ${PORTFOLIO_KNOWLEDGE.family.father}\n• Mother: ${PORTFOLIO_KNOWLEDGE.family.mother}\n• Sisters: ${PORTFOLIO_KNOWLEDGE.family.sisters}`,
          banglish: `Personal & Family Bio:\n• Born: ${PORTFOLIO_KNOWLEDGE.dob.display} (boyosh ~${getAge()})\n• Blood: ${PORTFOLIO_KNOWLEDGE.bloodGroup} | Height: ${PORTFOLIO_KNOWLEDGE.height}\n• Current: ${PORTFOLIO_KNOWLEDGE.currentLocation}\n• Home: ${PORTFOLIO_KNOWLEDGE.hometown}\n• Father: ${PORTFOLIO_KNOWLEDGE.family.father}\n• Mother: ${PORTFOLIO_KNOWLEDGE.family.mother}\n• Sisters: ${PORTFOLIO_KNOWLEDGE.family.sisters}`,
          bn: `ব্যক্তিগত ও পারিবারিক তথ্য:\n• জন্ম: ১০ জুলাই ২০০৩ (বয়স ~${getAge()})\n• রক্তের গ্রুপ: ${PORTFOLIO_KNOWLEDGE.bloodGroup} | উচ্চতা: ${PORTFOLIO_KNOWLEDGE.height}\n• বর্তমান ঠিকানা: ${PORTFOLIO_KNOWLEDGE.currentLocation}\n• স্থায়ী ঠিকানা: ${PORTFOLIO_KNOWLEDGE.hometown}\n• পিতা: ${PORTFOLIO_KNOWLEDGE.family.father}\n• মাতা: ${PORTFOLIO_KNOWLEDGE.family.mother}\n• বোন: ${PORTFOLIO_KNOWLEDGE.family.sisters}`,
        }),
        actions: [
          { label: "Full Bio-Data", href: BIO_URL },
          { label: "About Page", to: "/about" },
        ],
        suggestions: ["Education", "Skills", "Contact"],
      }),
    },
    {
      id: "hire",
      kws: ["hire", "cv", "resume", "job", "freelance", "available", "rate", "price", "cost", "salary", "budget", "timeline", "collaborat", "হায়ার", "সিভি", "চাকরি", "ফ্রিল্যান্স", "খরচ", "বাজেট"],
      reply: () => ({
        text: pickText(lang, {
          en: `Arman is open to full-stack/frontend roles, freelance websites, and UI collaborations!\n• Project cost & timeline depend on scope — share a quick brief via email (${PORTFOLIO_KNOWLEDGE.email}) or WhatsApp (${PORTFOLIO_KNOWLEDGE.phone}) for an accurate quote.`,
          banglish: `Arman full-stack/frontend job, freelance website o UI design-er jonno available!\n• Budget o timeline project scope-er upor depend kore — direct email (${PORTFOLIO_KNOWLEDGE.email}) ba WhatsApp (${PORTFOLIO_KNOWLEDGE.phone})-e details pathale quick reply paben.`,
          bn: `আরমান ফুল-স্ট্যাক/ফ্রন্টএন্ড জব, ফ্রিল্যান্স প্রজেক্ট ও UI কাজের জন্য অ্যাভেইলেবল!\n• বাজেট ও সময়সীমা কাজের পরিধির ওপর নির্ভর করে — বিস্তারিত ইমেইল (${PORTFOLIO_KNOWLEDGE.email}) বা WhatsApp (${PORTFOLIO_KNOWLEDGE.phone})-এ পাঠাতে পারেন।`,
        }),
        actions: [
          { label: "Download CV", href: CV_URL },
          { label: "WhatsApp", href: PORTFOLIO_KNOWLEDGE.whatsapp },
        ],
        suggestions: ["Why hire Arman?", "Top Projects", "Contact"],
      }),
    },
    {
      id: "contact",
      kws: ["contact", "contct", "email", "mail", "phone", "call", "number", "whatsapp", "messenger", "telegram", "linkedin", "github", "facebook", "social", "location", "address", "যোগাযোগ", "নম্বর", "ইমেইল", "ঠিকানা", "ফোন"],
      reply: () => ({
        text: pickText(lang, {
          en: `Direct Contact Details:\n• Email: ${PORTFOLIO_KNOWLEDGE.email}\n• Phone / WhatsApp: ${PORTFOLIO_KNOWLEDGE.phone}\n• LinkedIn: linkedin.com/in/mohammed-abdul-hakim-arman\n• GitHub: github.com/abdulhakimarman\n• Location: ${PORTFOLIO_KNOWLEDGE.currentLocation}`,
          banglish: `Direct Jogajog:\n• Email: ${PORTFOLIO_KNOWLEDGE.email}\n• Phone / WhatsApp: ${PORTFOLIO_KNOWLEDGE.phone}\n• LinkedIn: linkedin.com/in/mohammed-abdul-hakim-arman\n• GitHub: github.com/abdulhakimarman\n• Location: ${PORTFOLIO_KNOWLEDGE.currentLocation}\n\n(Right-bottom Contact button thekeo direct WhatsApp/Messenger korte parben!)`,
          bn: `সরাসরি যোগাযোগ:\n• ইমেইল: ${PORTFOLIO_KNOWLEDGE.email}\n• ফোন / WhatsApp: ${PORTFOLIO_KNOWLEDGE.phone}\n• LinkedIn: linkedin.com/in/mohammed-abdul-hakim-arman\n• GitHub: github.com/abdulhakimarman\n• ঠিকানা: ${PORTFOLIO_KNOWLEDGE.currentLocation}`,
        }),
        actions: [
          { label: "WhatsApp", href: PORTFOLIO_KNOWLEDGE.whatsapp },
          { label: "Contact Page", to: "/contact" },
        ],
        suggestions: ["Download CV", "Top Projects", "About Arman"],
      }),
    },
    {
      id: "about",
      kws: ["who", "about", "arman", "name", "intro", "yourself", "bot", "ai", "পরিচয়", "নাম", "কে তুমি"],
      reply: () => ({
        text: pickText(lang, {
          en: `${PORTFOLIO_KNOWLEDGE.fullName} is a Hafez, Islamic Scholar (Mawlana), Designer, and Full-Stack MERN Developer based in Chittagong, Bangladesh.\n\nHis mission: combining timeless values & discipline with clean modern software engineering.`,
          banglish: `${PORTFOLIO_KNOWLEDGE.fullName} — Chittagong, Bangladesh theke ekjon Hafez, Mawlana, Designer ebong Full-Stack MERN Developer.\n\nGoal: "কুরআনের আলোয় জীবন গড়া এবং আধুনিক প্রযুক্তির মাধ্যমে সুন্দর পৃথিবী গড়ার এক নিরন্তর প্রচেষ্টা।"`,
          bn: `${PORTFOLIO_KNOWLEDGE.fullName} — চট্টগ্রাম, বাংলাদেশের একজন হাফেজ, মাওলানা, ডিজাইনার এবং ফুল-স্ট্যাক MERN ডেভেলপার।\n\nলক্ষ্য: "কুরআনের আলোয় জীবন গড়া এবং আধুনিক প্রযুক্তির মাধ্যমে সুন্দর পৃথিবী গড়ার এক নিরন্তর প্রচেষ্টা।"`,
        }),
        actions: [
          { label: "About Me", to: "/about" },
          { label: "Download CV", href: CV_URL },
        ],
        suggestions: ["Education", "Skills", "Top Projects"],
      }),
    },
  ];

  let bestIntent = null;
  let bestScore = 0;

  for (const intent of intents) {
    const sc = scoreKeywords(norm, intent.kws);
    if (sc > bestScore) {
      bestScore = sc;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore >= 1.5) {
    return { topic: bestIntent.id, ...bestIntent.reply() };
  }

  return {
    topic: "fallback",
    text: pickText(lang, {
      en: "I didn't fully catch that — I can answer detailed questions about Arman's projects (Scholarship Stream, Edu Learn, Skill Swap), tech stack, education, certifications, bio-data, or hiring.\n\nTry picking a topic below!",
      banglish: "Ei proshno-ta puro bujhte parini — ami Arman-er projects (Scholarship Stream, Edu Learn, Skill Swap), skills, education, bio-data, certifications, CV o contact niye বিস্তারিত bolte pari!\n\nNiche theke ekta topic select korun:",
      bn: "প্রশ্নটি পুরোপুরি বুঝতে পারিনি — আমি আরমানের প্রজেক্ট, স্কিল, শিক্ষা, সার্টিফিকেশন, বায়োডাটা, সিভি বা যোগাযোগ নিয়ে বিস্তারিত তথ্য দিতে পারি।",
    }),
    actions: [
      { label: "View Projects", to: "/projects" },
      { label: "Contact Page", to: "/contact" },
    ],
    suggestions: ["Why hire Arman?", "Top Projects", "Skills", "Education"],
  };
};

// Optional custom secure backend proxy (recommended for production)
const callProxyApi = async (history, userText) => {
  const response = await fetch(AI_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemPrompt: SYSTEM_PROMPT,
      messages: [
        ...history.slice(-10).map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.text,
        })),
        { role: "user", content: userText },
      ],
    }),
  });

  if (!response.ok) throw new Error(`Proxy API error: ${response.status}`);
  const data = await response.json();
  const replyText = data?.reply || data?.text || data?.message;
  if (!replyText) throw new Error("Empty proxy response");
  return replyText.trim();
};

// Live Google Gemini API (set VITE_GEMINI_API_KEY in .env)
const callGeminiApi = async (history, userText) => {
  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];

  // Gemini requires contents to start with a "user" turn (skip leading welcome message)
  const rawTurns = history
    .slice(-10)
    .filter((m) => m.id !== "welcome")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }],
    }));

  while (rawTurns.length > 0 && rawTurns[0].role !== "user") {
    rawTurns.shift();
  }

  const contents = [...rawTurns, { role: "user", parts: [{ text: userText }] }];

  let lastError = null;
  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              temperature: 0.65,
              maxOutputTokens: 500,
            },
          }),
        },
      );

      if (!response.ok) {
        lastError = new Error(`Gemini ${model} HTTP ${response.status}`);
        continue;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim();

      if (text) return text;
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Gemini API unavailable");
};

export const askArmanAI = async ({ history, userText, lastTopic }) => {
  const mode = getAiMode();

  if (mode === "proxy") {
    try {
      const text = await callProxyApi(history, userText);
      return {
        source: "live",
        topic: "llm",
        text,
        actions: pickContextualActions(userText),
        suggestions: ["Top Projects", "Why hire Arman?", "Download CV"],
      };
    } catch {
      // Fall through cleanly to smart local engine
    }
  }

  if (mode === "gemini") {
    try {
      const text = await callGeminiApi(history, userText);
      return {
        source: "gemini",
        topic: "llm",
        text,
        actions: pickContextualActions(userText),
        suggestions: ["Top Projects", "Why hire Arman?", "Download CV"],
      };
    } catch {
      // Fall through cleanly to smart local engine
    }
  }

  // Strong local fallback engine
  await new Promise((resolve) => setTimeout(resolve, 380));
  return {
    source: "local",
    ...generateLocalReply(userText, lastTopic),
  };
};
