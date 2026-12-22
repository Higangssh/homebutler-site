import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { alert, proposal } from "../captures";

type Answer = "approved" | "declined";

/** The alert, and the proposal the Restart button opens. Approve and Decline
    work, and do what the bot does: the outcome goes under the proposal, and the
    buttons go away. Reset is this page's own. */
export default function Chat() {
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

      <div className="bubble">
        <p><b>{alert.title}</b><small>{alert.when}</small></p>
        <p>
          {alert.facts.map(([name, value]) => (
            <span key={name}><b>{name}</b> {value}</span>
          ))}
        </p>
        <p>
          <b>{alert.changesTitle}</b>
          {alert.changes.map((line) => <span key={line}>{line}</span>)}
        </p>
      </div>

      <div className="bubble" aria-live="polite">
        <p><b>{proposal.title}</b></p>
        <pre>{proposal.call}</pre>
        <p>{proposal.details.map((line) => <span key={line}>{line}</span>)}</p>
        {answer && <p className="outcome">{proposal[answer].map((line) => <span key={line}>{line}</span>)}</p>}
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
