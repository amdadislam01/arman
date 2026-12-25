import React, { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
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
  const savedRangeRef = useRef(null);
  const successTimerRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");

  const [isFocused, setIsFocused] = useState(false);
  const [hasContent, setHasContent] = useState(false);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [activeStates, setActiveStates] = useState({
    bold: false,
    italic: false,
    underline: false,
    insertUnorderedList: false,
    insertOrderedList: false,
  });

  useEffect(() => {
    return () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    };
  }, []);

  const saveSelection = () => {
    const sel = window.getSelection();
    if (
      sel &&
      sel.rangeCount > 0 &&
      editorRef.current?.contains(sel.anchorNode)
    ) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const sel = window.getSelection();
    if (savedRangeRef.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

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

  const handleAction = (e, cmd, value = null) => {
    e.preventDefault();
    saveSelection();

    if (cmd === "createLink") {
      setShowLinkInput((prev) => !prev);
      return;
    }

    editorRef.current?.focus();
    restoreSelection();
    document.execCommand(cmd, false, value);
    handleInput();
  };

  const applyLink = (e) => {
    e.preventDefault();
    const trimmed = linkUrl.trim();
    if (!trimmed) return;

    const safeUrl = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand("createLink", false, safeUrl);
    setLinkUrl("");
    setShowLinkInput(false);
    handleInput();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData?.getData("text/plain") ?? "";
    if (!text) return;
    saveSelection();
    restoreSelection();
    document.execCommand("insertText", false, text);
    handleInput();
  };

  const handleInput = () => {
    if (editorRef.current) {
      setHasContent(editorRef.current.innerText.trim().length > 0);
    }
    saveSelection();
    checkActiveStates();
  };

  const sanitizeHtmlForEmail = (rawHtml) => {
    const container = document.createElement("div");
    container.innerHTML = rawHtml;

    container
      .querySelectorAll("script, style, iframe, object, embed")
      .forEach((el) => el.remove());

    container.querySelectorAll("*").forEach((el) => {
      [...el.attributes].forEach((attr) => {
        const attrName = attr.name.toLowerCase();
        if (attrName.startsWith("on") || attrName === "style") {
          el.removeAttribute(attr.name);
        }
        if (el.tagName === "A" && attrName === "href") {
          const href = attr.value.trim();
          if (!/^https?:\/\//i.test(href) && !/^mailto:/i.test(href)) {
            el.removeAttribute("href");
          } else {
            el.setAttribute("rel", "noopener noreferrer");
            el.setAttribute("target", "_blank");
          }
        }
      });
    });

    return container.innerHTML.trim();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const rawHtml = editorRef.current?.innerHTML?.trim() || "";
    const messageText = editorRef.current?.innerText?.trim() || "";

    if (!messageText) {
      setErrorMsg("Please write a message before sending.");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setErrorMsg("Email service is not configured yet.");
      return;
    }

    const messageHtml = sanitizeHtmlForEmail(rawHtml);

    setIsSending(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name.trim(),
          reply_to: email.trim(),
          subject: subject.trim(),
          message_text: messageText,
          message_html: messageHtml,
        },
        { publicKey },
      );

      setIsSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      if (editorRef.current) {
        editorRef.current.innerHTML = "";
      }
      setHasContent(false);

      if (successTimerRef.current) clearTimeout(successTimerRef.current);
      successTimerRef.current = setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch {
      setErrorMsg("Failed to send message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="w-full max-w-2xl bg-[#fffdf9]/90 border border-[#1c1917]/[0.08] rounded-[32px] p-4 md:p-10 backdrop-blur-xl shadow-[0_24px_60px_-24px_rgba(28,25,23,0.14)] relative">
      <div className="mb-8">
        <h2 className="text-3xl text-center md:text-start font-bold text-[#1c1917] mb-2 tracking-tight">
          Send a Message
        </h2>
        <p className="text-[#78716c] text-center md:text-start font-medium text-sm">
          Got a project? Let&apos;s talk.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full bg-[#faf7f2] border border-[#1c1917]/10 rounded-2xl p-4 text-[#1c1917] outline-none focus:border-[#8b6f4e] transition-all placeholder:text-[#a8a29e] text-sm"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full bg-[#faf7f2] border border-[#1c1917]/10 rounded-2xl p-4 text-[#1c1917] outline-none focus:border-[#8b6f4e] transition-all placeholder:text-[#a8a29e] text-sm"
          />
        </div>

        <input
          required
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject"
          className="w-full bg-[#faf7f2] border border-[#1c1917]/10 rounded-2xl p-4 text-[#1c1917] outline-none focus:border-[#8b6f4e] transition-all placeholder:text-[#a8a29e] text-sm"
        />

        <div
          className={`relative bg-[#faf7f2] border rounded-[26px] overflow-hidden transition-all duration-500 ${
            isFocused
              ? "border-[#8b6f4e] ring-4 ring-[#8b6f4e]/10"
              : "border-[#1c1917]/10"
          }`}
        >
          <div className="p-2 border-b border-[#1c1917]/[0.08] flex flex-wrap gap-1 bg-[#f5efe6]/70 relative z-30">
            <ToolbarButton
              label="Bold"
              onMouseDown={(e) => handleAction(e, "bold")}
              icon={<Bold size={16} />}
              isActive={activeStates.bold}
            />
            <ToolbarButton
              label="Italic"
              onMouseDown={(e) => handleAction(e, "italic")}
              icon={<Italic size={16} />}
              isActive={activeStates.italic}
            />
            <ToolbarButton
              label="Underline"
              onMouseDown={(e) => handleAction(e, "underline")}
              icon={<Underline size={16} />}
              isActive={activeStates.underline}
            />

            <div className="w-[1px] h-4 bg-[#1c1917]/15 mx-1 self-center" />

            <ToolbarButton
              label="Bulleted list"
              onMouseDown={(e) => handleAction(e, "insertUnorderedList")}
              icon={<List size={16} />}
              isActive={activeStates.insertUnorderedList}
            />
            <ToolbarButton
              label="Numbered list"
              onMouseDown={(e) => handleAction(e, "insertOrderedList")}
              icon={<ListOrdered size={16} />}
              isActive={activeStates.insertOrderedList}
            />

            <div className="w-[1px] h-4 bg-[#1c1917]/15 mx-1 self-center" />

            <ToolbarButton
              label="Blockquote"
              onMouseDown={(e) => handleAction(e, "formatBlock", "blockquote")}
              icon={<Quote size={16} />}
            />
            <ToolbarButton
              label="Insert link"
              onMouseDown={(e) => handleAction(e, "createLink")}
              icon={<Link2 size={16} />}
              isActive={showLinkInput}
            />
            <ToolbarButton
              label="Clear formatting"
              onMouseDown={(e) => handleAction(e, "removeFormat")}
              icon={<Eraser size={16} />}
            />

            <AnimatePresence>
              {showLinkInput && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute top-14 left-2 z-[60] flex items-center gap-2 bg-[#fffdf9] border border-[#1c1917]/15 p-2 rounded-xl shadow-xl"
                >
                  <input
                    type="text"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setShowLinkInput(false);
                    }}
                    placeholder="https://example.com"
                    className="bg-transparent outline-none text-[11px] text-[#1c1917] px-3 w-48 placeholder:text-[#a8a29e]"
                    autoFocus
                  />
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={applyLink}
                      aria-label="Apply link"
                      className="p-1.5 bg-[#1c1917] text-[#faf7f2] rounded-lg hover:bg-[#8b6f4e] transition-all"
                    >
                      <Check size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowLinkInput(false)}
                      aria-label="Cancel link"
                      className="p-1.5 bg-[#f5efe6] text-[#57534e] rounded-lg hover:bg-[#e7dfd3] transition-all"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative min-h-[220px]">
            <div
              ref={editorRef}
              contentEditable
              onInput={handleInput}
              onPaste={handlePaste}
              onKeyUp={checkActiveStates}
              onMouseUp={checkActiveStates}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                saveSelection();
                setIsFocused(false);
              }}
              className="w-full min-h-[220px] p-6 text-[#1c1917] outline-none text-[15px] leading-relaxed max-w-none [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6 [&_blockquote]:border-l-4 [&_blockquote]:border-[#8b6f4e] [&_blockquote]:pl-4 [&_blockquote]:italic [&_a]:text-[#8b6f4e] [&_a]:underline"
              spellCheck="false"
            />

            {!hasContent && (
              <span className="absolute top-6 left-6 text-[#a8a29e] pointer-events-none text-[15px]">
                Type your message here...
              </span>
            )}
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-red-600 px-1">{errorMsg}</p>
        )}

        <motion.button
          type="submit"
          disabled={isSending || isSuccess}
          whileTap={{ scale: 0.98 }}
          className={`relative w-full h-[60px] group overflow-hidden rounded-2xl border transition-all duration-500 ${
            isSuccess
              ? "border-emerald-600/40 bg-emerald-50"
              : "bg-[#1c1917] border-[#1c1917] hover:bg-[#8b6f4e] hover:border-[#8b6f4e]"
          }`}
        >
          <div className="relative z-10 grid grid-cols-1 grid-rows-1 place-items-center h-full w-full pointer-events-none">
            {!isSending && !isSuccess && (
              <div className="row-start-1 col-start-1 flex items-center gap-3 transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:-translate-y-[150%] group-hover:opacity-0">
                <span className="text-[#faf7f2] font-medium uppercase tracking-[0.3em] text-[10px] whitespace-nowrap pl-[0.3em]">
                  Send Message
                </span>
                <Send size={14} className="text-[#e6d5bf] shrink-0" />
              </div>
            )}

            {!isSending && !isSuccess && (
              <div className="row-start-1 col-start-1 flex items-center gap-3 translate-y-[150%] opacity-0 transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[#faf7f2] font-black uppercase tracking-[0.3em] text-[10px] whitespace-nowrap pl-[0.3em]">
                  Initiate Chat
                </span>
                <Send
                  size={14}
                  className="text-[#faf7f2] shrink-0 animate-pulse"
                />
              </div>
            )}

            {isSending && (
              <div className="row-start-1 col-start-1 flex items-center gap-3">
                <span className="text-[#faf7f2] font-bold uppercase tracking-[0.3em] text-[10px] animate-pulse">
                  Sending...
                </span>
              </div>
            )}

            {isSuccess && (
              <div className="row-start-1 col-start-1 flex items-center gap-3">
                <span className="text-emerald-700 font-bold uppercase tracking-[0.3em] text-[10px]">
                  Message Sent!
                </span>
                <Check size={16} className="text-emerald-700" />
              </div>
            )}
          </div>
        </motion.button>
      </form>
    </div>
  );
};

const ToolbarButton = ({ label, onMouseDown, icon, isActive }) => (
  <button
    type="button"
    aria-label={label}
    onMouseDown={onMouseDown}
    className={`p-2.5 rounded-xl transition-all duration-200 ${
      isActive
        ? "text-[#faf7f2] bg-[#1c1917] shadow-sm scale-95"
        : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#1c1917]/[0.06]"
    }`}
  >
    {icon}
  </button>
);

export default ContactForm;
