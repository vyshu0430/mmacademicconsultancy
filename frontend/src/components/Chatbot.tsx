"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { MessageSquare, Send, X, Bot, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

interface MockResponseConfig {
  reply: string;
  suggestions: string[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).substring(2, 9);

// ─── Local Mock Fallback Logic ────────────────────────────────────────────────
const getMockResponse = (question: string): MockResponseConfig => {
  const q = question.toLowerCase();

  if (
    q.includes("phd") ||
    q.includes("dissertation") ||
    q.includes("thesis") ||
    q.includes("proposal") ||
    q.includes("synopsis")
  ) {
    return {
      reply:
        "We offer comprehensive **PhD Assistance** including topic selection, research proposal (synopsis) development, literature synthesis, simulation setup, and thesis structuring.",
      suggestions: ["Plagiarism Removal Rates", "Book a Consultation", "MATLAB & Python coding"],
    };
  }

  if (
    q.includes("plagiarism") ||
    q.includes("similarity") ||
    q.includes("turnitin")
  ) {
    return {
      reply:
        "We provide professional **Plagiarism Removal** services. We rewrite and restructure your text to reduce similarity scores to under 10% while preserving original technical formulations.",
      suggestions: ["Tell me about PhD Help", "IEEE Project Code", "Book a Consultation"],
    };
  }

  if (q.includes("m.tech") || q.includes("mtech") || q.includes("master")) {
    return {
      reply:
        "Our **M.Tech Projects** guidance covers end-to-end master's level research, simulation setup, coding, verification, and hardware design support.",
      suggestions: ["IEEE Project Code", "AI & Machine Learning", "Book a Consultation"],
    };
  }

  if (q.includes("ieee") || q.includes("transaction") || q.includes("paper")) {
    return {
      reply:
        "We turn the latest **IEEE transaction papers** into functional software implementations, simulations, and working models in emerging engineering branches.",
      suggestions: ["AI & Machine Learning", "MATLAB & Python coding", "Plagiarism Removal Rates"],
    };
  }

  if (
    q.includes("ai") ||
    q.includes("machine learning") ||
    q.includes("ml") ||
    q.includes("deep learning") ||
    q.includes("neural") ||
    q.includes("network") ||
    q.includes("pytorch") ||
    q.includes("tensorflow")
  ) {
    return {
      reply:
        "Our **AI & Machine Learning** expertise includes cognitive modeling, algorithm implementations, regression analysis, feature engineering, and PyTorch/TensorFlow deep learning simulations (CNNs, RNNs, LSTMs, Transformers, GANs).",
      suggestions: ["Deep Learning Simulations", "MATLAB & Python coding", "Book a Consultation"],
    };
  }

  if (
    q.includes("price") ||
    q.includes("pricing") ||
    q.includes("cost") ||
    q.includes("rate") ||
    q.includes("fee") ||
    q.includes("charge")
  ) {
    return {
      reply:
        "Our pricing is entirely **milestone-based, transparent**, and structured according to your custom research requirements. We offer flexible options suitable for research scholar budgets.",
      suggestions: ["Book a Consultation", "Contact Information", "PhD Help"],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("email") ||
    q.includes("call") ||
    q.includes("address") ||
    q.includes("location") ||
    q.includes("office") ||
    q.includes("hours")
  ) {
    return {
      reply:
        "You can contact us via phone at **+91 98765 43210**, email at **info@mmacademicconsultancy.com**, or visit us at **Premium Plaza, Bangalore, Karnataka, India**. We are open Mon - Sat: 9:00 AM - 6:00 PM.",
      suggestions: ["Book a Consultation", "Tell me about PhD Help", "Services Offered"],
    };
  }

  if (
    q.includes("service") ||
    q.includes("help") ||
    q.includes("offer")
  ) {
    return {
      reply:
        "We provide comprehensive **PhD assistance**, **research paper writing**, **M.Tech projects guidance**, **journal publication support** (Scopus, SCI, Web of Science, UGC Care), **IEEE projects**, **plagiarism removal**, and **data analysis** (MATLAB, Python, R).",
      suggestions: ["AI & Machine Learning", "Plagiarism Removal Rates", "Book a Consultation"],
    };
  }

  if (
    q.includes("publish") ||
    q.includes("publication") ||
    q.includes("scopus") ||
    q.includes("sci") ||
    q.includes("journal")
  ) {
    return {
      reply:
        "We help navigate indexing requirements for **Scopus, SCI, Web of Science, IEEE Transactions**, and UGC Care list journals, including formatting alignment, peer-review responses, and editorial correspondence.",
      suggestions: ["Research Paper Writing", "Tell me about PhD Help", "Book a Consultation"],
    };
  }

  if (
    q.includes("matlab") ||
    q.includes("python") ||
    q.includes("simulink") ||
    q.includes("coding") ||
    q.includes("programming") ||
    q.includes("r") ||
    q.includes("spss") ||
    q.includes("ns3")
  ) {
    return {
      reply:
        "We offer expert coding and simulation setup in **MATLAB**, **Python**, **R**, **SPSS**, **AMOS**, and **NS3**.",
      suggestions: ["AI & Machine Learning", "IEEE Project Code", "Book a Consultation"],
    };
  }

  return {
    reply:
      "Sorry! I can only answer questions related to MM Academic Consultancy. Please ask about our services, research support, projects, internships, training, pricing, or contact information.",
    suggestions: [
      "Tell me about PhD Help",
      "Plagiarism Removal Rates",
      "IEEE Project Code",
      "Book a Consultation",
    ],
  };
};

// ─── Component ────────────────────────────────────────────────────────────────
export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! Welcome to **MM Academic Consultancy**. I am your academic research assistant. I can guide you on PhD dissertation planning, research paper writing, simulation coding, plagiarism removal, and publications (SCI/Scopus). How can I assist with your research goals today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([
    "Tell me about PhD Help",
    "Plagiarism Removal Rates",
    "IEEE Project Code",
    "Book a Consultation",
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when the panel opens
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Core send logic
  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      // Append user message immediately
      const userMsg: Message = {
        id: uid(),
        sender: "user",
        text: trimmed,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputValue("");
      setIsTyping(true);

      // Programmatic scroll-to-contact detection
      const isContactTrigger =
        trimmed.toLowerCase().includes("book") ||
        trimmed.toLowerCase().includes("contact") ||
        trimmed.toLowerCase().includes("consultation") ||
        trimmed.toLowerCase().includes("email") ||
        trimmed.toLowerCase().includes("phone");

      try {
        const apiBase =
          process.env.NEXT_PUBLIC_CHATBOT_API_URL ?? "http://localhost:8000";

        const response = await fetch(`${apiBase}/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: trimmed }),
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();

        // Simulate brief "typing" delay for realism
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: uid(),
              sender: "bot",
              text: data.answer,
              timestamp: new Date(),
            },
          ]);

          // Get context-aware suggestions dynamically from client fallback config
          const dynamicConf = getMockResponse(trimmed);
          if (dynamicConf.suggestions.length) {
            setSuggestions(dynamicConf.suggestions);
          }

          setIsTyping(false);

          if (isContactTrigger) {
            setTimeout(() => {
              const section = document.getElementById("contact");
              section?.scrollIntoView({ behavior: "smooth" });
              const nameInput = document.querySelector(
                "#contact input[name='name']"
              ) as HTMLInputElement | null;
              if (nameInput) setTimeout(() => nameInput.focus(), 800);
            }, 1500);
          }
        }, 750);
      } catch (err) {
        console.warn("Chatbot API down. Falling back to local mock responses.", err);
        // Fallback to local keyword-based matching mock responses
        setTimeout(() => {
          const fallbackConfig = getMockResponse(trimmed);
          setMessages((prev) => [
            ...prev,
            {
              id: uid(),
              sender: "bot",
              text: fallbackConfig.reply,
              timestamp: new Date(),
            },
          ]);

          setSuggestions(fallbackConfig.suggestions);
          setIsTyping(false);

          if (isContactTrigger) {
            setTimeout(() => {
              const section = document.getElementById("contact");
              section?.scrollIntoView({ behavior: "smooth" });
              const nameInput = document.querySelector(
                "#contact input[name='name']"
              ) as HTMLInputElement | null;
              if (nameInput) setTimeout(() => nameInput.focus(), 800);
            }, 1500);
          }
        }, 750);
      }
    },
    [isTyping]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage(inputValue);
  };

  // ─── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" aria-live="polite">
      {/* ── Floating Toggle Button ── */}
      <motion.button
        onClick={() => setIsOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close chat assistant" : "Open chat assistant"}
        aria-expanded={isOpen}
        className="w-14 h-14 bg-primary-navy hover:bg-primary-navy-light text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer border border-white/10 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative flex items-center justify-center"
            >
              <MessageSquare size={22} />
              {/* Online indicator */}
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-primary-navy rounded-full" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="MM Academic Consultancy Chat Assistant"
            initial={{ opacity: 0, scale: 0.88, y: 64 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 64 }}
            transition={{ type: "spring", damping: 26, stiffness: 230 }}
            className="absolute bottom-20 right-0 w-[calc(100vw-3rem)] sm:w-[420px] h-[580px] max-h-[calc(100dvh-8rem)] bg-white rounded-2xl shadow-2xl flex flex-col border border-slate-200 overflow-hidden"
          >
            {/* Header */}
            <header className="bg-primary-navy text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 relative">
                  <Bot size={20} className="text-accent-gold" aria-hidden />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-primary-navy rounded-full" />
                </div>
                <div>
                  <p className="text-sm font-bold tracking-wide leading-none">
                    MM Research Advisor
                  </p>
                  <p className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider mt-1">
                    AI Assistant · Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X size={17} />
              </button>
            </header>

            {/* Messages */}
            <div
              className="flex-grow overflow-y-auto p-4 space-y-3 bg-slate-50/60"
              aria-label="Chat messages"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-4 py-3 text-[12.5px] leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-primary-navy text-white rounded-tr-none"
                        : "bg-white text-text-primary border border-slate-100 rounded-tl-none"
                    }`}
                  >
                    {msg.sender === "bot" && (
                      <div className="flex items-center gap-1 mb-1.5 text-[9px] font-bold text-accent-gold uppercase tracking-wider">
                        <Sparkles size={9} aria-hidden />
                        Knowledge Verified
                      </div>
                    )}
                    {/* Simple inline bold parser: **text** → <strong> */}
                    <span>
                      {msg.text.split("**").map((chunk, i) =>
                        i % 2 === 1 ? (
                          <strong
                            key={i}
                            className="font-extrabold text-primary-navy"
                          >
                            {chunk}
                          </strong>
                        ) : (
                          chunk
                        )
                      )}
                    </span>
                  </div>
                </div>
              ))}

              {/* Typing dots */}
              {isTyping && (
                <div className="flex justify-start" aria-label="Bot is typing">
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1">
                    {[0, 150, 300].map((delay) => (
                      <span
                        key={delay}
                        className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion chips */}
            {suggestions.length > 0 && (
              <div
                className="px-4 py-2 border-t border-slate-100 bg-white flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto shrink-0"
                aria-label="Suggested questions"
              >
                {suggestions.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(sug)}
                    className="text-[11px] font-semibold px-3 py-1.5 bg-slate-50 border border-slate-200 text-primary-navy rounded-full hover:bg-accent-gold hover:text-white hover:border-accent-gold transition-colors duration-200 cursor-pointer active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            {/* Input bar */}
            <div className="p-4 border-t border-slate-200 bg-white flex gap-2.5 items-center shrink-0">
              <label htmlFor="chat-input" className="sr-only">
                Message the assistant
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about PhD, publications, services…"
                disabled={isTyping}
                className="flex-grow bg-slate-50 border border-slate-200 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold rounded-full px-4 py-2.5 text-[12.5px] text-text-primary font-medium focus:outline-none transition-all disabled:opacity-60"
              />
              <button
                onClick={() => sendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                aria-label="Send message"
                className="w-9 h-9 bg-primary-navy hover:bg-primary-navy-light text-white rounded-full flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
              >
                <Send size={14} className="ml-0.5" aria-hidden />
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
