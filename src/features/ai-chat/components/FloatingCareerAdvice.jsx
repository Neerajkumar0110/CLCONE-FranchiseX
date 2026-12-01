import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bot, X, Send, Sparkles, Minimize2 } from "lucide-react";
import { Link } from "react-router-dom";
const QUICK_PROMPTS = ["Explore franchises", "Career guidance", "Our services"];

function getAssistantReply(message) {
  const text = message.toLowerCase();
  if (/franchise|invest|business|brand/.test(text)) {
    return "We can help you explore franchise opportunities, compare investment ranges and understand the support offered by different brands. Start with our franchise page, or share your preferred industry and budget.";
  }
  if (/career|job|resume|interview|guidance/.test(text)) {
    return "Career Lab Consulting can help you explore career guidance and professional development options. Tell us your target role or the kind of support you need, and our team can guide you further.";
  }
  if (/service|consult|training|product/.test(text)) {
    return "We offer consulting, training and business-focused services. You can browse our Services page, open Products from the top navigation, or send us your requirements through the contact form.";
  }
  if (/contact|email|phone|reach/.test(text)) {
    return "You can reach the Career Lab Consulting team through the Contact page. Share your name, email and requirement there, and the team can follow up with you.";
  }
  return "Thanks for your message! I can help you explore franchise opportunities, career guidance, products and services. Could you tell me a little more about what you are looking for?";
}

export default function FloatingCareerAdvice() {
  const [open, setOpen] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(true);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hello! Welcome to Career Lab Consulting. I’m here to help you explore franchise opportunities, career guidance and our services. What would you like to know?",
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
              <Bot size={21} />
            </span>
            <div>
              <strong>Career Lab AI</strong>
              <small>
                <i /> Online · Ready to help
              </small>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize chat"
            >
              <Minimize2 size={17} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>
          <div className="career-ai-chat-body" aria-live="polite">
            <div className="career-ai-date">TODAY</div>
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
            {messages.length === 1 && (
              <div className="career-ai-quick-prompts">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    type="button"
                    key={prompt}
                    onClick={() => sendMessage(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
            <div ref={messageEndRef} />
          </div>
          <form
            className="career-ai-compose"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type your message..."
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
          <div className="career-ai-footnote">
            <Sparkles size={11} /> Instant guidance ·{" "}
            <Link to="/contact" onClick={() => setOpen(false)}>
              Contact our team
            </Link>
          </div>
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
              <small>Career Lab AI</small>
            </span>
            <span className="career-ai-online" />{" "}
          </>
        )}
      </button>
    </aside>,
    document.body,
  );
}
