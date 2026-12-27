import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router";
import {
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  MessageCircle,
  Plus,
  Send,
  Sparkles,
  Trash2,
  X,
  PanelLeft,
  Zap,
  Star,
} from "lucide-react";

import { askArmanAI } from "./aiEngine";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const STORAGE_KEY = "arman-ai-chat-sessions-v2";
const AVATAR_URL = "/arman.jpg";

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  text: `Assalamu Alaikum! 👋

I'm **Arman AI**, your personal AI assistant.

✨ **Introducing a new feature on Arman's Portfolio!**

You can now chat directly with Arman AI to explore the portfolio, discover projects and technical skills, ask programming questions, and discuss general technology topics.

I'm here to help. What would you like to know?`,
  time: Date.now(),
};

const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const createSession = () => ({
  id: makeId(),
  title: "New conversation",
  messages: [{ ...INITIAL_MESSAGE, time: Date.now() }],
  lastTopic: null,
  updatedAt: Date.now(),
});

const getStoredSessions = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (session) =>
        session &&
        typeof session.id === "string" &&
        Array.isArray(session.messages),
    );
  } catch {
    return [];
  }
};

const formatTime = (timestamp) =>
  new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp || Date.now()));

const formatDate = (timestamp) => {
  const date = new Date(timestamp || Date.now());
  const today = new Date();

  if (date.toDateString() === today.toDateString()) return "Today";

  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }

  return date.toLocaleDateString();
};

/* =========================================
   FUTURISTIC AI AVATAR
========================================= */

function AIAvatar({ size = "md", showStatus = false }) {
  const sizes = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-16 w-16",
    xl: "h-24 w-24",
  };

  return (
    <div className={`ai-avatar relative shrink-0 ${sizes[size] || sizes.md}`}>
      <motion.div
        className="absolute -inset-[5px] rounded-full border border-cyan-300/50"
        animate={{ rotate: 360 }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
      </motion.div>

      <motion.div
        className="absolute -inset-[9px] rounded-full border border-dashed border-blue-400/25"
        animate={{ rotate: -360 }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="ai-avatar-core relative h-full w-full overflow-hidden rounded-full border border-cyan-300/60 bg-[#071321] shadow-[0_0_25px_rgba(34,211,238,.28)]">
        <img
          src={AVATAR_URL}
          alt="Arman AI"
          draggable="false"
          className="ai-avatar-image h-full w-full object-cover object-top"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071321]/25 via-cyan-900/45 to-[#020713]/90" />

        <div className="ai-avatar-tint pointer-events-none absolute inset-0" />
        <div className="ai-avatar-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="ai-scan-line pointer-events-none absolute inset-x-0 h-[3px]" />

        <motion.div
          className="pointer-events-none absolute inset-0 rounded-full"
          animate={{
            boxShadow: [
              "inset 0 0 10px rgba(34,211,238,.15)",
              "inset 0 0 28px rgba(34,211,238,.55)",
              "inset 0 0 10px rgba(34,211,238,.15)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              opacity: [0.65, 1, 0.65],
              scale: [0.92, 1.08, 0.92],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="flex h-[38%] w-[38%] items-center justify-center rounded-full border border-cyan-200/70 bg-[#071321]/75 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,.5)] backdrop-blur-md"
          >
            <Sparkles className="h-[60%] w-[60%]" />
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-full border border-white/20" />
      </div>

      <motion.span
        className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#11151c] bg-gradient-to-br from-cyan-300 to-blue-600 text-white shadow-lg"
        animate={{
          boxShadow: [
            "0 0 5px rgba(34,211,238,.3)",
            "0 0 17px rgba(34,211,238,.9)",
            "0 0 5px rgba(34,211,238,.3)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Sparkles size={10} />
      </motion.span>

      {showStatus && (
        <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-[#11151c] bg-emerald-400" />
      )}
    </div>
  );
}

/* =========================================
   NEW FEATURE BADGE
========================================= */

function NewBadge({ small = false }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{
        opacity: 1,
        scale: [1, 1.06, 1],
      }}
      transition={{
        opacity: { duration: 0.4 },
        scale: { duration: 2, repeat: Infinity },
      }}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 font-bold uppercase tracking-wider text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,.08)] ${
        small ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-1 text-[9px]"
      }`}
    >
      <Star size={small ? 8 : 10} fill="currentColor" />
      NEW
    </motion.span>
  );
}

/* =========================================
   MARKDOWN RENDERER
========================================= */

function MarkdownContent({ content, onCopyCode }) {
  return (
    <div className="arman-markdown min-w-0 break-words text-[13px] leading-7">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mb-3 mt-5 text-xl font-bold text-[#fff1d8] first:mt-0">
              {children}
            </h1>
          ),

          h2: ({ children }) => (
            <h2 className="mb-3 mt-5 border-b border-white/10 pb-2 text-lg font-bold text-[#f1d5a6] first:mt-0">
              {children}
            </h2>
          ),

          h3: ({ children }) => (
            <h3 className="mb-2 mt-4 text-[15px] font-bold text-[#e9c99a] first:mt-0">
              {children}
            </h3>
          ),

          p: ({ children }) => (
            <p className="my-2.5 whitespace-pre-wrap first:mt-0 last:mb-0">
              {children}
            </p>
          ),

          strong: ({ children }) => (
            <strong className="font-bold text-[#fff1d8]">{children}</strong>
          ),

          em: ({ children }) => (
            <em className="italic text-[#e7cda7]">{children}</em>
          ),

          ul: ({ children }) => (
            <ul className="my-3 list-disc space-y-1 pl-5 marker:text-[#c6a16c]">
              {children}
            </ul>
          ),

          ol: ({ children }) => (
            <ol className="my-3 list-decimal space-y-1 pl-5 marker:text-[#c6a16c]">
              {children}
            </ol>
          ),

          li: ({ children }) => <li className="pl-1 leading-7">{children}</li>,

          blockquote: ({ children }) => (
            <blockquote className="my-3 border-l-[3px] border-[#c6a16c] bg-[#c6a16c]/[0.06] py-2 pl-4 pr-3 text-[#cbbda9]">
              {children}
            </blockquote>
          ),

          a: ({ href, children }) => {
            const safeHref =
              href && /^(https?:\/\/|mailto:|tel:)/i.test(href)
                ? href
                : undefined;

            return (
              <a
                href={safeHref}
                target={safeHref?.startsWith("http") ? "_blank" : undefined}
                rel={
                  safeHref?.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="font-medium text-[#e3bc83] underline underline-offset-4 hover:text-cyan-300"
              >
                {children}
              </a>
            );
          },

          hr: () => <hr className="my-4 border-white/10" />,

          table: ({ children }) => (
            <div className="my-4 max-w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full border-collapse text-left text-xs">
                {children}
              </table>
            </div>
          ),

          th: ({ children }) => (
            <th className="whitespace-nowrap bg-[#c6a16c]/10 px-3 py-2.5 font-semibold text-[#f0d3a6]">
              {children}
            </th>
          ),

          td: ({ children }) => (
            <td className="border-t border-white/[0.07] px-3 py-2.5 text-[#d8cfc2]">
              {children}
            </td>
          ),

          code: ({ children, className }) => (
            <code
              className={
                className
                  ? "block whitespace-pre font-mono text-[12px] leading-6 text-[#e8dfd2]"
                  : "rounded-md border border-[#c6a16c]/15 bg-[#c6a16c]/10 px-1.5 py-0.5 font-mono text-[12px] text-[#edc991]"
              }
            >
              {children}
            </code>
          ),

          pre: ({ children }) => {
            const codeText = String(children?.props?.children || "");

            return (
              <div className="my-4 min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#10141c]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-[10px] text-[#8d8376]">
                      Code
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCopyCode(codeText)}
                    className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] text-[#a69b8e] transition hover:bg-white/10 hover:text-white"
                  >
                    <Copy size={11} />
                    Copy code
                  </button>
                </div>

                <div className="max-w-full overflow-x-auto p-4">{children}</div>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

/* =========================================
   DELETE MODAL
========================================= */

function DeleteConfirmationModal({ open, type, onCancel, onConfirm }) {
  const isAll = type === "all";

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCancel();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onCancel();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-[390px] overflow-hidden rounded-[26px] border border-white/10 bg-[#211e1a] shadow-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
          >
            <div className="p-6">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/20 bg-red-400/10 text-red-300">
                <Trash2 size={25} />
              </div>

              <h3 className="text-xl font-semibold text-[#fffaf2]">
                {isAll ? "Delete all conversations?" : "Delete conversation?"}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#aaa198]">
                {isAll
                  ? "All saved conversations will be permanently removed from this browser."
                  : "This conversation will be permanently removed from your chat history."}
              </p>
            </div>

            <div className="flex gap-3 border-t border-white/[0.07] p-5">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm text-[#e8dfd4] hover:bg-white/[0.06]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={onConfirm}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white hover:bg-red-400"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================
   MAIN CHATBOT
========================================= */

export default function AiChatbot() {
  const navigate = useNavigate();

  const [sessions, setSessions] = useState(getStoredSessions);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [messages, setMessages] = useState([{ ...INITIAL_MESSAGE }]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);
  const [lastTopic, setLastTopic] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const activeSessionRef = useRef(null);
  const loadingRef = useRef(false);

  const activeSession = useMemo(
    () => sessions.find((session) => session.id === activeSessionId),
    [sessions, activeSessionId],
  );

  const sortedSessions = useMemo(
    () => [...sessions].sort((a, b) => b.updatedAt - a.updatedAt),
    [sessions],
  );

  useEffect(() => {
    activeSessionRef.current = activeSessionId;
  }, [activeSessionId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch (error) {
      console.error("Unable to save chat history:", error);
    }
  }, [sessions]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => inputRef.current?.focus(), 250);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const updateSession = (sessionId, updates) => {
    setSessions((previous) =>
      previous.map((session) =>
        session.id === sessionId
          ? { ...session, ...updates, updatedAt: Date.now() }
          : session,
      ),
    );
  };

  const startNewChat = () => {
    activeSessionRef.current = null;
    setActiveSessionId(null);
    setMessages([{ ...INITIAL_MESSAGE, time: Date.now() }]);
    setLastTopic(null);
    setInput("");
    setSidebarOpen(false);
    inputRef.current?.focus();
  };

  const openSession = (session) => {
    activeSessionRef.current = session.id;
    setActiveSessionId(session.id);
    setMessages(session.messages || [{ ...INITIAL_MESSAGE }]);
    setLastTopic(session.lastTopic || null);
    setSidebarOpen(false);
  };

  const handleDeleteSession = (event, sessionId) => {
    event?.stopPropagation();
    setDeleteDialog({ type: "single", sessionId });
  };

  const handleClearAllChats = () => {
    if (!sessions.length) return;
    setDeleteDialog({ type: "all", sessionId: null });
  };

  const confirmDelete = () => {
    if (!deleteDialog) return;

    if (deleteDialog.type === "all") {
      setSessions([]);
      activeSessionRef.current = null;
      setActiveSessionId(null);
      setMessages([{ ...INITIAL_MESSAGE, time: Date.now() }]);
      setLastTopic(null);

      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        console.error(error);
      }
    } else {
      const sessionId = deleteDialog.sessionId;

      setSessions((previous) =>
        previous.filter((session) => session.id !== sessionId),
      );

      if (activeSessionRef.current === sessionId) {
        activeSessionRef.current = null;
        setActiveSessionId(null);
        setMessages([{ ...INITIAL_MESSAGE, time: Date.now() }]);
        setLastTopic(null);
      }
    }

    setDeleteDialog(null);
  };

  const handleCopy = async (text, messageId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(messageId);

      setTimeout(() => {
        setCopiedId((current) => (current === messageId ? null : current));
      }, 1600);
    } catch {
      setCopiedId(null);
    }
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  const sendMessage = async (value = input) => {
    const trimmed = String(value).trim();

    if (!trimmed || loadingRef.current) return;

    loadingRef.current = true;

    const userMessage = {
      id: makeId(),
      role: "user",
      text: trimmed,
      time: Date.now(),
    };

    const previousMessages = messages;
    const updatedMessages = [...previousMessages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    let sessionId = activeSessionRef.current;

    if (!sessionId) {
      const newSession = {
        ...createSession(),
        title: trimmed.length > 35 ? `${trimmed.slice(0, 35)}...` : trimmed,
        messages: updatedMessages,
      };

      sessionId = newSession.id;
      activeSessionRef.current = sessionId;
      setActiveSessionId(sessionId);
      setSessions((previous) => [newSession, ...previous]);
    } else {
      updateSession(sessionId, {
        messages: updatedMessages,
        title:
          activeSession?.title === "New conversation"
            ? trimmed.slice(0, 35)
            : activeSession?.title,
      });
    }

    const requestSessionId = sessionId;
    const requestLastTopic = lastTopic;

    try {
      const history = previousMessages
        .filter((message) => message.id !== "welcome" && !message.isError)
        .map((message) => ({
          role: message.role,
          text: message.text,
        }));

      const reply = await askArmanAI({
        history,
        userText: trimmed,
        lastTopic: requestLastTopic,
      });

      const assistantMessage = {
        id: makeId(),
        role: "assistant",
        text: reply.text || "I couldn't generate a response.",
        time: Date.now(),
        actions: reply.actions || [],
        suggestions: reply.suggestions || [],
        source: reply.source || "gemini",
        topic: reply.topic || null,
      };

      setSessions((previous) => {
        const existing = previous.find((item) => item.id === requestSessionId);

        const finalMessages = [
          ...(existing?.messages || updatedMessages),
          assistantMessage,
        ];

        const nextSession = {
          ...(existing || createSession()),
          id: requestSessionId,
          title: existing?.title || trimmed.slice(0, 35),
          messages: finalMessages,
          lastTopic: reply.topic || null,
          updatedAt: Date.now(),
        };

        return [
          nextSession,
          ...previous.filter((item) => item.id !== requestSessionId),
        ];
      });

      if (activeSessionRef.current === requestSessionId) {
        setMessages((previous) => [...previous, assistantMessage]);
        setLastTopic(reply.topic || null);
      }
    } catch (error) {
      const errorMessage = {
        id: makeId(),
        role: "assistant",
        text: `I'm sorry, I couldn't process your message.

${error.message || "Please try again."}`,
        time: Date.now(),
        isError: true,
      };

      setSessions((previous) => {
        const existing = previous.find((item) => item.id === requestSessionId);

        const nextSession = {
          ...(existing || createSession()),
          id: requestSessionId,
          messages: [...(existing?.messages || updatedMessages), errorMessage],
          updatedAt: Date.now(),
        };

        return [
          nextSession,
          ...previous.filter((item) => item.id !== requestSessionId),
        ];
      });

      if (activeSessionRef.current === requestSessionId) {
        setMessages((previous) => [...previous, errorMessage]);
      }
    } finally {
      loadingRef.current = false;
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleAction = (action) => {
    if (action.href) {
      try {
        const url = new URL(action.href, window.location.origin);

        if (url.protocol === "https:" || url.protocol === "http:") {
          window.open(url.href, "_blank", "noopener,noreferrer");
        }
      } catch {
        console.error("Invalid action URL");
      }

      return;
    }

    if (action.to) {
      navigate(action.to);
      setIsOpen(false);
    }
  };

  const quickPrompts = [
    {
      title: "Explore Projects",
      description: "Discover Arman's work",
      prompt: "Tell me about Arman's projects",
      icon: Bot,
    },
    {
      title: "Technical Skills",
      description: "Explore technologies",
      prompt: "What are Arman's technical skills?",
      icon: Zap,
    },
    {
      title: "About Arman",
      description: "Profile and education",
      prompt: "Tell me about Arman's background",
      icon: MessageCircle,
    },
    {
      title: "Get in Touch",
      description: "Contact information",
      prompt: "How can I contact Arman?",
      icon: ArrowUpRight,
    },
  ];

  return (
    <>
      <style>{`
        .ai-avatar-image {
          filter:
            grayscale(.75)
            sepia(.2)
            hue-rotate(145deg)
            saturate(1.8)
            contrast(1.35)
            brightness(.55)
            blur(1.8px);
          transform: scale(1.18);
          opacity: .78;
        }

        .ai-avatar-tint {
          background:
            linear-gradient(145deg,
              rgba(6, 182, 212, .48),
              rgba(30, 64, 175, .42),
              rgba(2, 6, 23, .75)
            );
          mix-blend-mode: color;
        }

        .ai-avatar-grid {
          background-image:
            linear-gradient(rgba(34,211,238,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,.12) 1px, transparent 1px);
          background-size: 9px 9px;
          mask-image: linear-gradient(to bottom, black, transparent);
        }

        .ai-scan-line {
          top: -5%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(34,211,238,.1),
            rgba(103,232,249,.95),
            rgba(34,211,238,.1),
            transparent
          );
          box-shadow: 0 0 14px rgba(34,211,238,.8);
          animation: aiScan 3s ease-in-out infinite;
        }

        @keyframes aiScan {
          0% { top: -5%; opacity: 0; }
          15% { opacity: .9; }
          80% { opacity: .8; }
          100% { top: 105%; opacity: 0; }
        }

        .ai-chat-scroll::-webkit-scrollbar {
          width: 5px;
        }

        .ai-chat-scroll::-webkit-scrollbar-thumb {
          background: rgba(198,161,108,.25);
          border-radius: 20px;
        }

        .ai-chat-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>

      {/* Floating AI Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open Arman AI - New feature"
            className="group fixed bottom-6 left-6 z-[1000] flex h-[58px] w-[58px] items-center justify-center rounded-full border border-cyan-300/50 bg-[#071321] shadow-[0_0_25px_rgba(34,211,238,.2),0_10px_35px_rgba(0,0,0,.5)]"
          >
            <motion.div
              className="absolute -inset-2 rounded-full border border-cyan-400/30"
              animate={{
                rotate: 360,
                scale: [1, 1.08, 1],
              }}
              transition={{
                rotate: {
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                },
              }}
            />

            <AIAvatar size="sm" />

            {/* NEW badge on launcher */}
            <motion.span
              initial={{ scale: 0 }}
              animate={{
                scale: [1, 1.12, 1],
                boxShadow: [
                  "0 0 5px rgba(52,211,153,.2)",
                  "0 0 14px rgba(52,211,153,.65)",
                  "0 0 5px rgba(52,211,153,.2)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute -right-3 -top-2 rounded-full border border-cyan-900/40 text-cyan-700 bg-cyan-300/40 px-2 py-1 text-[9px] font-extrabold tracking-wider"
            >
              NEW
            </motion.span>

            <span className="absolute bottom-[78px] left-0 whitespace-nowrap rounded-xl border border-cyan-400/20 bg-[#111923] px-3 py-2 text-xs font-medium text-cyan-100 opacity-0 shadow-xl transition group-hover:opacity-100">
              Try the new Arman AI
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-4 right-4 z-[1000] flex h-[min(760px,calc(100dvh-32px))] w-[min(1050px,calc(100vw-32px))] overflow-hidden rounded-[26px] border border-[#c5a878]/20 bg-[#11151c] text-[#f7f1e8] shadow-[0_25px_100px_rgba(0,0,0,.65)] sm:bottom-6 sm:right-6"
          >
            {/* Sidebar */}
            <AnimatePresence>
              {sidebarOpen && (
                <motion.aside
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 260, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="absolute inset-y-0 left-0 z-20 flex w-[260px] flex-col border-r border-white/[0.07] bg-[#191d24] sm:relative"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.07] p-4">
                    <div className="flex items-center gap-2">
                      <MessageCircle size={17} className="text-[#e6b866]" />
                      <span className="text-sm font-semibold text-[#e9d5b3]">
                        Conversations
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSidebarOpen(false)}
                      aria-label="Close history"
                      className="rounded-lg p-2 text-[#aaa198] hover:bg-white/10 hover:text-white"
                    >
                      <X size={17} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={startNewChat}
                    className="mx-3 mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c18e42] to-[#e4b45e] px-3 py-3 text-sm font-semibold text-[#21180d] shadow-lg transition hover:brightness-110"
                  >
                    <Plus size={17} />
                    New conversation
                  </button>

                  <div className="ai-chat-scroll mt-4 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
                    {sortedSessions.length === 0 ? (
                      <p className="px-2 py-8 text-center text-xs leading-5 text-[#827a70]">
                        Your conversations will appear here.
                      </p>
                    ) : (
                      sortedSessions.map((session) => (
                        <div
                          key={session.id}
                          onClick={() => openSession(session)}
                          className={`group flex cursor-pointer items-center gap-2 rounded-xl px-3 py-3 transition ${
                            activeSessionId === session.id
                              ? "border border-[#c6a16c]/20 bg-[#c6a16c]/10"
                              : "hover:bg-white/[0.05]"
                          }`}
                        >
                          <MessageCircle
                            size={15}
                            className="shrink-0 text-[#b99a70]"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-medium text-[#e8dfd4]">
                              {session.title || "Conversation"}
                            </p>
                            <p className="mt-1 text-[10px] text-[#827a70]">
                              {formatDate(session.updatedAt)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={(event) =>
                              handleDeleteSession(event, session.id)
                            }
                            aria-label="Delete conversation"
                            className="rounded-lg p-1.5 text-[#81776b] transition hover:bg-red-500/10 hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="border-t border-white/[0.07] p-3">
                    <button
                      type="button"
                      onClick={handleClearAllChats}
                      disabled={!sessions.length}
                      className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs text-[#a69b8e] transition hover:bg-red-500/10 hover:text-red-300 disabled:opacity-40"
                    >
                      <Trash2 size={14} />
                      Delete all conversations
                    </button>
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>

            {/* Main Area */}
            <div className="flex min-w-0 flex-1 flex-col">
              {/* Header */}
              <header className="relative flex items-center justify-between border-b border-white/[0.07] bg-[#191d24]/95 px-4 py-3.5 backdrop-blur-xl sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSidebarOpen((value) => !value)}
                    aria-label="Toggle conversation history"
                    className="rounded-xl p-2 text-[#b9aa98] transition hover:bg-white/[0.07] hover:text-white"
                  >
                    <PanelLeft size={19} />
                  </button>

                  <AIAvatar size="lg" showStatus />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-[15px] font-semibold tracking-wide text-[#fff8ed]">
                        Arman AI
                        <span className="ml-1.5 text-cyan-300">✦</span>
                      </h2>

                      <NewBadge />
                    </div>

                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[10px] text-[#a69b8e]">
                        Online · Intelligent AI Assistant
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={startNewChat}
                    aria-label="New conversation"
                    title="New conversation"
                    className="rounded-xl p-2.5 text-[#b9aa98] transition hover:bg-white/[0.07] hover:text-white"
                  >
                    <Plus size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chatbot"
                    className="rounded-xl p-2.5 text-[#b9aa98] transition hover:bg-white/[0.07] hover:text-white"
                  >
                    <X size={19} />
                  </button>
                </div>

                <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c6a16c]/50 to-transparent" />
              </header>

              {/* Messages */}
              <div className="ai-chat-scroll flex-1 space-y-5 overflow-y-auto bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,.045),transparent_45%),radial-gradient(ellipse_at_bottom,rgba(185,145,92,.05),transparent_50%)] px-4 py-5 sm:px-6">
                {messages.map((message) => {
                  const isUser = message.role === "user";

                  return (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 9 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-2.5 ${
                        isUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isUser && (
                        <div className="mt-1">
                          <AIAvatar size="sm" />
                        </div>
                      )}

                      <div
                        className={`flex min-w-0 flex-col ${
                          isUser ? "items-end" : "items-start"
                        } max-w-[90%] sm:max-w-[82%]`}
                      >
                        <div
                          className={`min-w-0 max-w-full overflow-hidden rounded-2xl px-4 py-3 text-[13px] leading-[1.8] ${
                            isUser
                              ? "rounded-br-md bg-gradient-to-br from-[#b68b4f] to-[#8f693b] text-[#fffaf3]"
                              : message.isError
                                ? "rounded-bl-md border border-red-400/20 bg-red-400/[0.07] text-[#e8b9ae]"
                                : "rounded-bl-md border border-white/[0.07] bg-[#222832] text-[#e6ded3] shadow-[0_5px_20px_rgba(0,0,0,.12)]"
                          }`}
                        >
                          {isUser || message.isError ? (
                            <p className="whitespace-pre-wrap break-words">
                              {message.text}
                            </p>
                          ) : (
                            <MarkdownContent
                              content={message.text}
                              onCopyCode={handleCopyCode}
                            />
                          )}
                        </div>

                        {!isUser && (
                          <>
                            {message.actions?.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-2">
                                {message.actions.map((action, index) => (
                                  <button
                                    key={`${action.label}-${index}`}
                                    type="button"
                                    onClick={() => handleAction(action)}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[#c6a16c]/25 bg-[#b9915c]/10 px-3 py-2 text-[11px] font-medium text-[#e3c18e] transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                                  >
                                    {action.label}
                                    <ArrowUpRight size={12} />
                                  </button>
                                ))}
                              </div>
                            )}

                            <div className="mt-1.5 flex items-center gap-3 px-1">
                              <span className="text-[10px] text-[#766e64]">
                                {formatTime(message.time)}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy(message.text, message.id)
                                }
                                aria-label="Copy response"
                                className="inline-flex items-center gap-1 text-[10px] text-[#8f8578] transition hover:text-[#e2c18f]"
                              >
                                {copiedId === message.id ? (
                                  <>
                                    <Check size={12} />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy size={12} />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>

                            {message.suggestions?.length > 0 &&
                              message.id ===
                                messages[messages.length - 1]?.id && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {message.suggestions.map((suggestion) => (
                                    <button
                                      key={suggestion}
                                      type="button"
                                      disabled={isLoading}
                                      onClick={() => sendMessage(suggestion)}
                                      className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-[#b9aa98] transition hover:border-[#c6a16c]/40 hover:bg-[#b9915c]/10 hover:text-[#e4c18e] disabled:opacity-50"
                                    >
                                      {suggestion}
                                    </button>
                                  ))}
                                </div>
                              )}
                          </>
                        )}

                        {isUser && (
                          <span className="mt-1.5 px-1 text-[10px] text-[#766e64]">
                            {formatTime(message.time)}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}

                {/* AI Typing */}
                {isLoading && (
                  <div className="flex items-center gap-2.5">
                    <AIAvatar size="sm" />

                    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/[0.07] bg-[#222832] px-4 py-4">
                      {[0, 1, 2].map((item) => (
                        <motion.span
                          key={item}
                          className="h-1.5 w-1.5 rounded-full bg-cyan-300"
                          animate={{
                            opacity: [0.3, 1, 0.3],
                            y: [0, -3, 0],
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: item * 0.15,
                          }}
                        />
                      ))}

                      <span className="ml-1 text-[10px] text-[#a69b8e]">
                        Arman AI is thinking
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Welcome Suggestions */}
              {messages.length === 1 && (
                <div className="border-t border-white/[0.05] px-4 pb-4 pt-4 sm:px-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Sparkles size={13} className="text-[#e6b866]" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#a69b8e]">
                      Explore Arman AI
                    </p>
                    <NewBadge small />
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {quickPrompts.map((item) => {
                      const Icon = item.icon;

                      return (
                        <button
                          key={item.title}
                          type="button"
                          disabled={isLoading}
                          onClick={() => sendMessage(item.prompt)}
                          className="group rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 text-left transition hover:border-[#c6a16c]/40 hover:bg-[#c6a16c]/[0.08] disabled:opacity-50"
                        >
                          <Icon
                            size={17}
                            className="mb-2 text-[#d7ad6e] transition group-hover:text-cyan-300"
                          />

                          <p className="text-[11px] font-semibold text-[#e9ddcc]">
                            {item.title}
                          </p>

                          <p className="mt-1 text-[9px] text-[#827a70]">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Input */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage();
                }}
                className="border-t border-white/[0.07] bg-[#191d24] p-3.5 sm:px-5 sm:py-4"
              >
                <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-[#11151c] p-2 transition focus-within:border-cyan-400/30 focus-within:shadow-[0_0_20px_rgba(34,211,238,.05)]">
                  <div className="flex h-10 w-9 shrink-0 items-center justify-center text-[#9b9184]">
                    <Sparkles size={17} />
                  </div>

                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
                        event.preventDefault();
                        sendMessage();
                      }
                    }}
                    rows={1}
                    maxLength={5000}
                    placeholder="Ask Arman AI anything..."
                    aria-label="Your message"
                    className="max-h-28 min-h-[42px] flex-1 resize-none bg-transparent px-2 py-3 text-[13px] leading-5 text-[#f2e9dc] outline-none placeholder:text-[#71695f]"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    aria-label="Send message"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e6bd75] to-[#b78a4a] text-[#211b13] shadow-lg transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send size={17} />
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between px-1">
                  <span className="text-[9px] text-[#746c61]">
                    Enter to send · Shift + Enter for new line
                  </span>

                  <span className="flex items-center gap-1 text-[9px] text-[#746c61]">
                    <Zap size={10} className="text-[#e6b866]" />
                    Powered by Arman AI
                  </span>
                </div>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <DeleteConfirmationModal
        open={Boolean(deleteDialog)}
        type={deleteDialog?.type}
        onCancel={() => setDeleteDialog(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
