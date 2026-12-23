import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Bot,
  X,
  Send,
  Sparkles,
  Minimize2,
  Volume2,
  Mic,
  Trophy,
  PhoneCall,
} from "lucide-react";
import { Link } from "react-router-dom";
const QUICK_PROMPTS = ["Start Assessment", "AI Voice Demo"];

function getAssistantReply(message) {
  const text = message.toLowerCase();
  if (/list.*brand|brand.*list|register.*brand|franchisor/.test(text)) {
    return "You can introduce your business through our List Your Brand application. It is organised into three steps: Company & Contact, Investment Details, and Support & Setup. Share your brand identity and contact details first, then add your investment model and partner support. Use the List Your Brand page to get started.";
  }
  if (/franchise|invest|business opportunity|business|brand/.test(text)) {
    return "Career Lab Consulting helps businesses connect with prospective franchise partners. You can explore franchise opportunities, review investment ranges and learn about each brand's support model. Tell me your preferred industry or investment range and I can point you to the right next step.";
  }
  if (/career|job|resume|interview|guidance|training|internship/.test(text)) {
    return "Career Lab Consulting works across career development, practical learning and technology programmes. Tell me the role or skill you want to build, and I can help you find a relevant service or connect you with the team.";
  }
  if (/service|consult|technology|ai|engineering|software|product/.test(text)) {
    return "Career Lab Consulting works across AI & Agentic Systems Engineering, Intelligent Application Development, AI & Digital Transformation Consulting, Blockchain & Web3, Security & Compliance, Managed Technology Operations, and Talent & Dedicated Teams. Which area are you interested in?";
  }
  if (/contact|email|phone|reach|advisor|human|team/.test(text)) {
    return "You can speak with the Career Lab Consulting team through the Contact page. Share your name, email and requirement, or call +91 870023 6923. The team can help with business enquiries, brand listing and service questions.";
  }
  return "Welcome to Career Lab Consulting. I can guide you through listing your brand, exploring franchise opportunities, career development and our AI and technology services. What would you like help with?";
}

export default function FloatingCareerAdvice() {
  const [open, setOpen] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Haan hello! Main Manee baat kar rahi hoon, aapki AI Consultant. Aaj main aapki kaise help kar sakti hoon?",
    },
  ]);
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (!greetingVisible) return undefined;
    const greetingTimer = window.setTimeout(
      () => setGreetingVisible(false),
      3000,
    );
    return () => window.clearTimeout(greetingTimer);
  }, [greetingVisible]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    messageEndRef.current?.scrollIntoView?.({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, open]);

  useEffect(() => {
    if (open) {
      const focusTimer = window.setTimeout(
        () => inputRef.current?.focus(),
        180,
      );
      return () => window.clearTimeout(focusTimer);
    }
    return undefined;
  }, [open]);

  const sendMessage = (value = draft) => {
    const message = value.trim();
    if (!message) return;
    setMessages((current) => [
      ...current,
      { from: "user", text: message },
      { from: "bot", text: getAssistantReply(message) },
    ]);
    setDraft("");
  };

  // Render into document.body so app-level stacking contexts and overflow clipping
  // can never hide the fixed assistant on inner pages or smaller screens.
  if (typeof document === "undefined") return null;

  return createPortal(
    <aside
      className={`career-ai ${open ? "is-open" : ""}`}
      aria-label="Career Lab AI assistant"
    >
      {!open && greetingVisible && (
        <div className="career-ai-greeting" role="status" aria-live="polite">
          <span>Hii, how may I help you?</span>
          <button
            type="button"
            onClick={() => setGreetingVisible(false)}
            aria-label="Close greeting message"
          >
            <X size={14} />
          </button>
        </div>
      )}
      {open && (
        <section
          className="career-ai-panel"
          role="dialog"
          aria-label="Career Lab AI chat"
          aria-modal="false"
        >
          <div className="career-ai-panel-head">
            <span className="career-ai-avatar">
              <Bot size={25} />
              <i />
            </span>
            <div>
              <strong>Manee AI</strong>
              <small>AUTONOMOUS ENTERPRISE AGENT</small>
            </div>
            <button
              type="button"
              className="career-ai-voice"
              aria-label="Play assistant greeting"
              onClick={() => {
                if ("speechSynthesis" in window) {
                  window.speechSynthesis.cancel();
                  const utterance = new SpeechSynthesisUtterance(
                    messages[0]?.text || "Hello, how can I help you today?",
                  );
                  utterance.lang = "hi-IN";
                  window.speechSynthesis.speak(utterance);
                }
              }}
            >
              <Volume2 size={19} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize chat"
            >
              <Minimize2 size={19} />
            </button>
          </div>
          <div className="career-ai-chat-body" aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`career-ai-row ${message.from}`}
                key={`${index}-${message.from}`}
              >
                {message.from === "bot" && (
                  <span className="career-ai-mini-avatar">
                    <Bot size={14} />
                  </span>
                )}
                <p>{message.text}</p>
              </div>
            ))}
            <div ref={messageEndRef} />
          </div>
          {messages.length === 1 && (
            <div className="career-ai-quick-prompts">
              <button
                type="button"
                className="assessment"
                onClick={() => sendMessage("Start Assessment")}
              >
                <Trophy size={13} /> Start Assessment
              </button>
              <button
                type="button"
                className="voice-demo"
                onClick={() => sendMessage("AI Voice Demo")}
              >
                <PhoneCall size={13} /> AI Voice Demo
              </button>
            </div>
          )}
          <form
            className="career-ai-compose"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <button
              type="button"
              className="career-ai-mic"
              aria-label="Voice input"
            >
              <Mic size={19} />
            </button>
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="How can I help you today?"
              aria-label="Type your message"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      <button
        className="career-ai-trigger"
        type="button"
        onClick={() => {
          setGreetingVisible(false);
          setOpen((value) => !value);
        }}
        aria-expanded={open}
        aria-label={
          open ? "Close Career Lab AI chat" : "Open Career Lab AI chat"
        }
      >
        <span className="career-ai-icon">
          <Bot size={25} />
          <span className="career-ai-spark">
            <Sparkles size={11} />
          </span>
        </span>
        {!open && (
          <>
            <span className="career-ai-trigger-copy">
              <strong>Chat with us</strong>
              <small>Career Lab Assistant</small>
            </span>
            <span className="career-ai-online" />{" "}
          </>
        )}
      </button>
    </aside>,
    document.body,
  );
}
