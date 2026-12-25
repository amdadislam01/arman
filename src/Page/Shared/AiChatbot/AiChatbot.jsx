import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router";
import {
  ArrowUpRight,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { askArmanAI, getAiMode } from "./aiEngine";

const DEFAULT_SUGGESTIONS = [
  "Why hire Arman?",
  "Top Projects",
  "Skills",
  "Education",
  "Download CV",
  "Contact",
];

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  text: "Assalamu Alaikum! I'm Arman AI — ask me anything about Arman's projects, full-stack skills, education, certifications, or how to hire him.",
  actions: [
    { label: "View Projects", to: "/projects" },
    { label: "About Arman", to: "/about" },
  ],
};

// Lightweight safe inline bold (**text**) formatter without dangerouslySetInnerHTML
const renderFormattedText = (text) => {
  return text.split("\n").map((line, lineIdx) => {
    const segments = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className={lineIdx > 0 ? "block mt-1" : "block"}>
        {segments.map((seg, segIdx) => {
          if (seg.startsWith("**") && seg.endsWith("**")) {
            return (
              <strong key={segIdx} className="font-bold text-[#1c1917]">
                {seg.slice(2, -2)}
              </strong>
            );
          }
          return <span key={segIdx}>{seg}</span>;
        })}
      </span>
    );
  });
};

const AiChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [suggestions, setSuggestions] = useState(DEFAULT_SUGGESTIONS);
  const [lastTopic, setLastTopic] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const aiMode = getAiMode();
  const isLiveAi = aiMode === "gemini" || aiMode === "proxy";

  const navigate = useNavigate();
  const containerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 180);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInputValue("");
    setIsTyping(true);

    try {
      const reply = await askArmanAI({
        history: messages,
        userText: trimmed,
        lastTopic,
      });

      setLastTopic(reply.topic || null);
      if (reply.suggestions?.length) {
        setSuggestions(reply.suggestions);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          text: reply.text,
          actions: reply.actions,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleReset = () => {
    setIsTyping(false);
    setLastTopic(null);
    setSuggestions(DEFAULT_SUGGESTIONS);
    setMessages([INITIAL_MESSAGE]);
  };

  const handleAction = (action) => {
    if (action.to) {
      navigate(action.to);
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 left-4 sm:left-6 md:bottom-8 md:left-8 z-[96] flex flex-col items-start gap-3"
    >
      {/* AI Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Arman AI Portfolio Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="origin-bottom-left w-[calc(100vw-2rem)] sm:w-[376px] h-[500px] max-h-[72svh] flex flex-col rounded-[1.75rem] bg-[#fffdf9]/96 backdrop-blur-2xl border border-[#8b6f4e]/30 shadow-[0_28px_70px_-18px_rgba(28,25,23,0.28)] overflow-hidden"
          >
            {/* Header */}
            <div className="relative px-4 py-3.5 bg-gradient-to-r from-[#1c1917] via-[#292524] to-[#1c1917] text-[#faf7f2] flex items-center justify-between shrink-0">
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#d6b78c]/70 to-transparent" />
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#c9a87c] via-[#8b6f4e] to-[#5e472d] flex items-center justify-center shadow-[0_0_20px_rgba(214,183,140,0.35)]">
                  <Sparkles size={16} className="text-[#fffdf9]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-black tracking-wide uppercase">
                      Arman AI
                    </h3>
                    <span className="px-1.5 py-0.5 rounded-md bg-[#d6b78c]/20 border border-[#d6b78c]/40 text-[8px] font-black uppercase tracking-widest text-[#e9d2b0]">
                      {isLiveAi ? "Gemini" : "Pro"}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#faf7f2]/65 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {isLiveAi
                      ? "Live AI · EN / বাংলা / Banglish"
                      : "Smart Assistant · EN / বাংলা / Banglish"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset chat"
                  className="p-2 rounded-xl text-[#faf7f2]/60 hover:text-[#faf7f2] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI chatbot"
                  className="p-2 rounded-xl text-[#faf7f2]/60 hover:text-[#faf7f2] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-gradient-to-b from-[#faf7f2]/60 to-[#fffdf9]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#1c1917] text-[#faf7f2] rounded-br-sm shadow-sm whitespace-pre-line"
                        : "bg-[#f5efe6] text-[#1c1917] border border-[#1c1917]/[0.07] rounded-bl-sm"
                    }`}
                  >
                    {msg.role === "assistant"
                      ? renderFormattedText(msg.text)
                      : msg.text}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((action) =>
                        action.href ? (
                          <a
                            key={action.label}
                            href={action.href}
                            target={
                              action.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              action.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fffdf9] border border-[#8b6f4e]/35 text-[10px] font-bold text-[#1c1917] hover:bg-[#1c1917] hover:text-[#faf7f2] hover:border-[#1c1917] transition-colors"
                          >
                            {action.label}
                            <ArrowUpRight size={11} />
                          </a>
                        ) : (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => handleAction(action)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fffdf9] border border-[#8b6f4e]/35 text-[10px] font-bold text-[#1c1917] hover:bg-[#1c1917] hover:text-[#faf7f2] hover:border-[#1c1917] transition-colors cursor-pointer"
                          >
                            {action.label}
                            <ArrowUpRight size={11} />
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="bg-[#f5efe6] border border-[#1c1917]/[0.07] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: dot * 0.16,
                        }}
                        className="w-1.5 h-1.5 rounded-full bg-[#8b6f4e]"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Dynamic Follow-up Suggestion Chips */}
            <div className="px-3 py-2 border-t border-[#1c1917]/[0.07] bg-[#faf7f2]/80 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {suggestions.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="shrink-0 px-3 py-1 rounded-full bg-[#fffdf9] border border-[#1c1917]/10 text-[10px] font-bold text-[#57534e] hover:text-[#1c1917] hover:border-[#8b6f4e]/50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-[#1c1917]/[0.08] bg-[#fffdf9] flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask anything in EN / বাংলা / Banglish..."
                className="flex-1 bg-[#faf7f2] border border-[#1c1917]/10 rounded-xl px-3.5 py-2.5 text-xs text-[#1c1917] placeholder:text-[#a8a29e] outline-none focus:border-[#8b6f4e] transition-colors"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                aria-label="Send message"
                className="w-10 h-10 rounded-xl bg-[#1c1917] text-[#faf7f2] hover:bg-[#8b6f4e] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXTRA-HIGHLIGHTED Standalone AI Trigger Button (Bottom-Left, separate from Contact) */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Arman AI chatbot" : "Open Arman AI chatbot"}
        aria-expanded={isOpen}
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96 }}
        className="group relative flex items-center p-[2px] rounded-full cursor-pointer shadow-[0_12px_32px_-6px_rgba(139,111,78,0.5),0_4px_12px_rgba(28,25,23,0.18)]"
      >
        {/* Subtle pulsing outer aura */}
        {!isOpen && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.72, 0.35], scale: [1, 1.08, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#8b6f4e]/45 via-[#d6b78c]/55 to-[#8b6f4e]/45 blur-md -z-10"
          />
        )}

        {/* Glowing bronze border ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8b6f4e] via-[#f0d9b5] to-[#8b6f4e]"
        />

        {/* Inner Pill Content (mobile: compact pill at top, icon-only when scrolled/open) */}
        <span
          className={`relative flex items-center rounded-full bg-[#1c1917] text-[#faf7f2] overflow-hidden transition-all duration-300 ${
            isScrolled || isOpen
              ? "p-1.5 sm:pl-2 sm:pr-4 sm:py-2 sm:gap-2.5"
              : "pl-1.5 pr-3 py-1.5 gap-2 sm:pl-2 sm:pr-4 sm:py-2 sm:gap-2.5"
          }`}
        >
          {!isOpen && (
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-130%", "220%"] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#f0d9b5]/25 to-transparent skew-x-[-20deg]"
            />
          )}

          {/* Highlighted Sparkle Avatar */}
          <span className="relative w-8 h-8 rounded-full bg-gradient-to-br from-[#e2c290] via-[#a68358] to-[#6b5031] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(226,194,144,0.5)]">
            {isOpen ? (
              <X size={16} className="text-[#1c1917]" />
            ) : (
              <Sparkles size={15} className="text-[#1c1917]" />
            )}
          </span>

          <span
            className={`relative flex-col items-start leading-none transition-all duration-300 ${
              isScrolled || isOpen ? "hidden sm:flex" : "flex"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="text-[10px] sm:text-[11px] font-black tracking-wide uppercase whitespace-nowrap">
                {isOpen ? "Close AI" : "Ask AI"}
              </span>
              {!isOpen && (
                <span className="hidden sm:inline-flex px-1.5 py-[2px] rounded-full bg-[#d6b78c]/20 border border-[#d6b78c]/45 text-[7px] font-black tracking-widest uppercase text-[#f0d9b5]">
                  {isLiveAi ? "LIVE" : "AI"}
                </span>
              )}
            </span>
            {!isOpen && (
              <span className="hidden sm:block text-[9px] font-medium text-[#faf7f2]/65 mt-0.5 whitespace-nowrap">
                {isLiveAi ? "Powered by Gemini" : "Arman Assistant"}
              </span>
            )}
          </span>
        </span>
      </motion.button>
    </div>
  );
};

export default AiChatbot;
