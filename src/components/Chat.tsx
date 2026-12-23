import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

type Answer = "approved" | "declined";

type Question = {
  title: string;
  call: string;
  details: string[];
  /** Said for as long as it can be answered. */
  open?: string;
  approved: string[];
  declined: string[];
};

/** A question of the bot's, under whatever came before it. Approve and Decline
    work, and do what the bot does: the outcome goes under the question, and the
    buttons go away. Reset is this page's own. */
export default function Chat({ question, children }: { question: Question; children?: ReactNode }) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  // The button that was pressed goes away, so the focus moves to the one that
  // comes: Reset, or Approve.
  const reply = (next: Answer | null) => {
    flushSync(() => setAnswer(next));
    button.current?.focus();
  };

  return (
    <div className="card chat">
      <div className="chat-top">
        <img src="/images/butler-mark.webp" width="128" height="128" alt="" />
        <span><b>HomeButler</b><small>your Telegram bot</small></span>
        {answer && <button ref={button} className="btn quiet" onClick={() => reply(null)}>Reset</button>}
      </div>

      {children}

      <div className="bubble" aria-live="polite">
        <p><b>{question.title}</b></p>
        <pre>{question.call}</pre>
        <p>{question.details.map((line) => <span key={line}>{line}</span>)}</p>
        {!answer && question.open && <p>{question.open}</p>}
        {answer && <p className="outcome">{question[answer].map((line) => <span key={line}>{line}</span>)}</p>}
      </div>

      {!answer && (
        <div className="chat-actions">
          <button ref={button} className="btn dark" onClick={() => reply("approved")}>Approve</button>
          <button className="btn quiet" onClick={() => reply("declined")}>Decline</button>
        </div>
      )}
    </div>
  );
}
