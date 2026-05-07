import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Link2,
  Eraser,
  Check,
  X,
} from "lucide-react";

const ContactForm = () => {
  const editorRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [hasContent, setHasContent] = useState(false);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target; // ফর্ম এলিমেন্টটি ধরে রাখা

    setIsSending(true);

    // ফেক এপিআই কল (৩ সেকেন্ড ডিলে)
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);

      // ১. সাধারণ ইনপুট ফিল্ড রিসেট (Name, Email, Subject)
      form.reset();

      // ২. রিচ টেক্সট এডিটর (ContentEditable) ক্লিয়ার করা
      if (editorRef.current) {
        editorRef.current.innerHTML = "";
      }

      // ৩. কন্টেন্ট স্ট্যাটাস রিসেট (যাতে Placeholder আবার ফিরে আসে)
      setHasContent(false);

      // ৫ সেকেন্ড পর সাকসেস স্টেট অফ করা
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 3000);
  };

  const [activeStates, setActiveStates] = useState({
    bold: false,
    italic: false,
    underline: false,
    insertUnorderedList: false,
    insertOrderedList: false,
  });

  // ১. একটিভ স্টেট চেক
  const checkActiveStates = () => {
    if (typeof document !== "undefined") {
      setActiveStates({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        insertUnorderedList: document.queryCommandState("insertUnorderedList"),
        insertOrderedList: document.queryCommandState("insertOrderedList"),
      });
    }
  };

  // ২. ফরম্যাটিং কমান্ড এক্সিকিউট
  const handleAction = (e, cmd, value = null) => {
    e.preventDefault();
    if (cmd === "createLink") {
      setShowLinkInput(!showLinkInput);
    } else {
      document.execCommand(cmd, false, value);
      editorRef.current.focus();
      checkActiveStates();
    }
  };

  // ৩. মডার্ন লিঙ্ক অ্যাপ্লাই ফাংশন
  const applyLink = (e) => {
    e.preventDefault();
    if (linkUrl) {
      editorRef.current.focus();
      document.execCommand("createLink", false, linkUrl);
      setLinkUrl("");
      setShowLinkInput(false);
      checkActiveStates();
    }
  };

  const handleInput = () => {
    if (editorRef.current) {
      setHasContent(editorRef.current.innerText.trim().length > 0);
    }
    checkActiveStates();
  };

  return (
    <div className="w-full max-w-2xl bg-white/[0.02] border border-white/5 rounded-[32px] p-4 md:p-10 backdrop-blur-xl shadow-2xl relative">
      <div className="mb-8">
        <h2 className="text-3xl text-center md:text-start font-bold text-white mb-2 tracking-tight">
          Send a Message
        </h2>
        <p className="text-slate-500 text-center md:text-start font-medium text-sm">
          Got a project? Let's talk.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* নাম ও ইমেইল */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
          required
            type="text"
            placeholder="Your Name"
            className="w-full bg-[#050a18]/50 border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-indigo-500/40 transition-all placeholder:text-slate-600 text-sm"
          />
          <input
          required
            type="email"
            placeholder="Email Address"
            className="w-full bg-[#050a18]/50 border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-indigo-500/40 transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        {/* সাবজেক্ট */}
        <input
        required
          type="text"
          placeholder="Subject"
          className="w-full bg-[#050a18]/50 border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-indigo-500/40 transition-all placeholder:text-slate-600 text-sm"
        />

        {/* এডিটর কন্টেইনার */}
        <div
          className={`relative bg-[#050a18]/50 border rounded-[26px] overflow-hidden transition-all duration-500 ${isFocused ? "border-indigo-500/40 ring-4 ring-indigo-500/5" : "border-white/5"}`}
        >
          {/* টুলবার */}
          <div className="p-2 border-b border-white/5 flex flex-wrap gap-1 bg-[#050a18]/70 relative z-30">
            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "bold")}
              icon={<Bold size={16} />}
              isActive={activeStates.bold}
            />
            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "italic")}
              icon={<Italic size={16} />}
              isActive={activeStates.italic}
            />
            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "underline")}
              icon={<Underline size={16} />}
              isActive={activeStates.underline}
            />

            <div className="w-[1px] h-4 bg-white/10 mx-1 self-center" />

            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "insertUnorderedList")}
              icon={<List size={16} />}
              isActive={activeStates.insertUnorderedList}
            />
            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "insertOrderedList")}
              icon={<ListOrdered size={16} />}
              isActive={activeStates.insertOrderedList}
            />

            <div className="w-[1px] h-4 bg-white/10 mx-1 self-center" />

            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "formatBlock", "blockquote")}
              icon={<Quote size={16} />}
            />
            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "createLink")}
              icon={<Link2 size={16} />}
              isActive={showLinkInput}
            />
            <ToolbarButton
              onMouseDown={(e) => handleAction(e, "removeFormat")}
              icon={<Eraser size={16} />}
            />

            {/* মডার্ন ফ্লোটিং লিঙ্ক ইনপুট */}
            <AnimatePresence>
              {showLinkInput && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute top-14 left-2 z-[60] flex items-center gap-2 bg-[#050a18] border border-white/10 p-2 rounded-xl shadow-2xl ring-1 ring-white/5"
                >
                  <input
                    type="text"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="bg-transparent outline-none text-[11px] text-white px-3 w-48 placeholder:text-slate-600"
                    autoFocus
                  />
                  <div className="flex gap-1">
                    <button
                      onClick={applyLink}
                      className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-all"
                    >
                      <Check size={14} />
                    </button>
                    <button
                      onClick={() => setShowLinkInput(false)}
                      className="p-1.5 bg-white/5 text-slate-400 rounded-lg hover:bg-white/10 transition-all"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* এডিটর বডি */}
          <div className="relative min-h-[220px]">
            <div
              ref={editorRef}
              contentEditable
              onInput={handleInput}
              onKeyUp={checkActiveStates}
              onMouseUp={checkActiveStates}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="w-full min-h-[220px] p-6 text-slate-200 outline-none text-[15px] leading-relaxed 
                         prose prose-invert max-w-none
                         [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6 
                         [&_blockquote]:border-l-4 [&_blockquote]:border-indigo-500 [&_blockquote]:pl-4 [&_blockquote]:italic
                         [&_a]:text-indigo-400 [&_a]:underline"
              spellCheck="false"
            ></div>

            {!hasContent && (
              <span className="absolute top-6 left-6 text-slate-600 pointer-events-none text-[15px]">
                Type your message here...
              </span>
            )}
          </div>
        </div>

        {/* সাবমিট বাটন */}
        <motion.button
          disabled={isSending || isSuccess}
          whileTap={{ scale: 0.98 }}
          className={`relative w-full h-[60px] group overflow-hidden rounded-2xl border transition-all duration-500 
      ${isSuccess ? "border-green-500/50 bg-green-500/10" : "bg-[#050a18]/80 border-white/5 hover:border-indigo-500/30"}`}
        >
          {/* ব্যাকগ্রাউন্ড আভা */}
          <div
            className={`absolute inset-0 transition-opacity duration-700 
      ${isSuccess ? "bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.2),transparent)]" : "bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2),transparent)] opacity-0 group-hover:opacity-100"}`}
          />

          <div className="relative z-10 grid grid-cols-1 grid-rows-1 place-items-center h-full w-full pointer-events-none">
            {/* ১. ডিফল্ট স্টেট (Send Message) */}
            {!isSending && !isSuccess && (
              <div className="row-start-1 col-start-1 flex items-center gap-3 transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:-translate-y-[150%] group-hover:opacity-0">
                <span className="text-slate-400 font-medium uppercase tracking-[0.3em] text-[10px] whitespace-nowrap pl-[0.3em]">
                  Send Message
                </span>
                <Send size={14} className="text-slate-500 shrink-0" />
              </div>
            )}

            {/* ২. হোভার স্টেট (Initiate Chat) */}
            {!isSending && !isSuccess && (
              <div className="row-start-1 col-start-1 flex items-center gap-3 translate-y-[150%] opacity-0 transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-white font-black uppercase tracking-[0.3em] text-[10px] whitespace-nowrap pl-[0.3em]">
                  Initiate Chat
                </span>
                <Send
                  size={14}
                  className="text-indigo-400 shrink-0 animate-pulse"
                />
              </div>
            )}

            {/* ৩. সেন্ডিং স্টেট (Loading) */}
            {isSending && (
              <div className="row-start-1 col-start-1 flex items-center gap-3">
                <span className="text-indigo-400 font-bold uppercase tracking-[0.3em] text-[10px] animate-pulse">
                  Sending...
                </span>
              </div>
            )}

            {/* ৪. সাকসেস স্টেট */}
            {isSuccess && (
              <div className="row-start-1 col-start-1 flex items-center gap-3">
                <span className="text-green-400 font-bold uppercase tracking-[0.3em] text-[10px]">
                  Message Sent!
                </span>
                <Check size={16} className="text-green-400" />
              </div>
            )}
          </div>

          {/* বটম এনিমেটেড লাইন */}
          {!isSuccess && (
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          )}
        </motion.button>
      </form>
    </div>
  );
};

const ToolbarButton = ({ onMouseDown, icon, isActive }) => (
  <button
    type="button"
    onMouseDown={onMouseDown}
    className={`p-2.5 rounded-xl transition-all duration-200 ${
      isActive
        ? "text-white bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.3)] scale-95"
        : "text-slate-500 hover:text-slate-200 hover:bg-white/5"
    }`}
  >
    {icon}
  </button>
);

export default ContactForm;
