import { useEffect, useRef, useState } from "react";
import Markdown from "markdown-to-jsx";
import { FiSend, FiAlertCircle } from "react-icons/fi";
import { askAnika, SUGGESTED_QUESTIONS, type AskAnikaMessage } from "@/services/askAnika";
import { PageHeader } from "@/components/PageHeader";
import "./Pages.css";

interface Entry extends AskAnikaMessage {
  id: string;
  offline?: boolean;
}

export default function AskAnika() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [entries, loading]);

  const submit = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setFailed(false);
    setQuestion("");
    const history = entries.map(({ role, content }) => ({ role, content }));
    setEntries((prev) => [
      ...prev,
      { id: `${prev.length}-q`, role: "user", content: trimmed },
    ]);
    setLoading(true);

    try {
      const { answer, offline } = await askAnika(trimmed, history);
      setEntries((prev) => [
        ...prev,
        { id: `${prev.length}-a`, role: "assistant", content: answer, offline },
      ]);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit(question);
    }
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Assistant"
        title="Ask Anika"
        lede="Ask about commercial growth, OTA distribution, paid media, leadership or availability. Answers come only from this portfolio — if something isn't covered, it will say so."
      />

      <div className="ama">
        <div
          className="ama__log"
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label="Conversation"
        >
          {entries.length === 0 && !loading && (
            <p className="ama__empty">
              Pick a question below, or type your own.
            </p>
          )}

          {entries.map((e) => (
            <div
              key={e.id}
              className={`bubble bubble--${e.role === "user" ? "user" : "bot"}`}
            >
              <span className="bubble__who">
                {e.role === "user" ? "You" : "Ask Anika"}
              </span>
              <div className="bubble__body">
                {e.role === "assistant" ? (
                  <Markdown options={{ forceBlock: true }}>{e.content}</Markdown>
                ) : (
                  e.content
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="bubble bubble--bot">
              <span className="bubble__who">Ask Anika</span>
              <div className="bubble__body typing" aria-label="Thinking">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}

          {failed && (
            <p className="ama__error" role="alert">
              <FiAlertCircle aria-hidden="true" /> Something went wrong. Please try again,
              or email anikamehendiratta02@gmail.com.
            </p>
          )}
        </div>

        <ul className="ama__suggestions">
          {SUGGESTED_QUESTIONS.map((q) => (
            <li key={q}>
              <button
                type="button"
                className="ama__chip"
                onClick={() => submit(q)}
                disabled={loading}
              >
                {q}
              </button>
            </li>
          ))}
        </ul>

        <form
          className="ama__form"
          onSubmit={(e) => {
            e.preventDefault();
            submit(question);
          }}
        >
          <label htmlFor="ama-input" className="visually-hidden">
            Ask a question about Anika&apos;s portfolio
          </label>
          <textarea
            id="ama-input"
            ref={inputRef}
            className="ama__input"
            rows={1}
            value={question}
            placeholder="Ask about OTA distribution, paid media, leadership…"
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <button
            type="submit"
            className="btn btn--accent ama__send"
            disabled={loading || !question.trim()}
          >
            <FiSend aria-hidden="true" />
            <span className="visually-hidden">Send</span>
          </button>
        </form>

        <p className="ama__note">
          Grounded in the CV only. Press Enter to send, Shift+Enter for a new line.
        </p>
      </div>
    </div>
  );
}
