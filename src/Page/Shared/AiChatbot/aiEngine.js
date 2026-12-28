export const CV_URL =
  "https://drive.google.com/file/d/17pYVMR6hCxsQE48mofi3-WYRyms4ndzN/view?usp=drive_link";

export const BIO_URL =
  "https://drive.google.com/file/d/1EI02_e6k-qVrmnTsRV-3sBeKpjpTPqmi/view?usp=drive_link";

// const AI_API_URL = "http://localhost:5000/api/arman-ai";
const AI_API_URL = "https://arman-ai-backend.onrender.com/api/arman-ai";

export const getAiMode = () => "serverless";

const getContextualActions = (query = "") => {
  const q = query.toLowerCase();
  const actions = [];

  if (/scholar|scholarship|scholar stream/.test(q)) {
    actions.push(
      {
        label: "Scholarship Stream",
        href: "https://scholar-stream-1.netlify.app",
      },
      {
        label: "GitHub Source",
        href: "https://github.com/abdulhakimarman/ScholarStream-client",
      },
    );
  } else if (/edu\s?learn|learning platform/.test(q)) {
    actions.push(
      {
        label: "Edu Learn Live",
        href: "https://edu-learn-1.netlify.app",
      },
      {
        label: "GitHub Source",
        href: "https://github.com/abdulhakimarman/edu-learn-client",
      },
    );
  } else if (/skill\s?swap/.test(q)) {
    actions.push(
      {
        label: "Skill Swap Live",
        href: "https://skill-swap-1.netlify.app",
      },
      {
        label: "GitHub Source",
        href: "https://github.com/abdulhakimarman/skill-swap",
      },
    );
  } else if (/project|portfolio|work/.test(q)) {
    actions.push({
      label: "All Projects",
      to: "/projects",
    });
  }

  if (/cv|resume/.test(q)) {
    actions.push({
      label: "Download CV",
      href: CV_URL,
    });
  }

  if (/contact|email|hire|freelance|whatsapp/.test(q)) {
    actions.push(
      {
        label: "Contact Arman",
        to: "/contact",
      },
      {
        label: "WhatsApp",
        href: "https://wa.me/8801315315449",
      },
    );
  }

  if (/education|study|degree|hadith/.test(q)) {
    actions.push({
      label: "About Arman",
      to: "/about",
    });
  }

  return actions.slice(0, 2);
};

export const askArmanAI = async ({
  history = [],
  userText = "",
  lastTopic = null,
}) => {
  const message = String(userText).trim();

  if (!message) {
    throw new Error("Please enter a message.");
  }

  const conversationHistory = history
    .filter(
      (item) =>
        item &&
        item.id !== "welcome" &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.text === "string" &&
        item.text.trim(),
    )
    .slice(-16)
    .map((item) => ({
      role: item.role,
      text: item.text.slice(0, 5000),
    }));

  let response;

  try {
    response = await fetch(AI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        userText: message,
        history: conversationHistory,
        lastTopic,
      }),
    });
  } catch (error) {
    throw new Error(
      "Unable to connect to Arman AI. Please check your server connection.",
    );
  }

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    if (response.status === 404) {
      throw new Error(
        "API endpoint not found (404). Please check your Vercel Serverless Function setup.",
      );
    }

    throw new Error(
      `Invalid server response (${response.status}). Please check your API configuration.`,
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data?.error || `AI service unavailable (${response.status}).`,
    );
  }

  const answer = String(data?.text || "").trim();

  if (!answer) {
    throw new Error("The AI returned an empty response.");
  }

  return {
    source: data?.source || "gemini",
    topic: data?.topic || "ai",
    text: answer,
    actions: getContextualActions(message),
    suggestions: [
      "Tell me about Arman's projects",
      "What technologies does Arman use?",
      "How can I contact Arman?",
    ],
  };
};
