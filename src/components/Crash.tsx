import { alert, proposal } from "../captures";
import { DOCS } from "../links";
import Chat from "./Chat";
import { Ask, Butler } from "./ui";

export default function Crash() {
  return (
    <section aria-labelledby="crash">
      <div className="wrap">
        <Ask id="crash" q="What if an app crashes?" a="It tells you why.">
          The alert in Telegram gives the reason and what changed around it. A restart from that chat runs only when you approve it.
        </Ask>
        <div className="stage">
          <Butler />
          <Chat question={proposal}>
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
          </Chat>
        </div>
        <p className="fine">
          Shortened: the real alert also lists what changed elsewhere, names the two reports it compared, and says that a change may have come after the crash.
        </p>
        <p className="fine">
          No internet at that moment? The alert is kept for up to 7 days, and arrives marked as late once the connection is back.
        </p>
        <p className="fine">
          It needs <code>homebutler watch start</code> running with crash notifications on, and the chat turned on with your own Telegram bot and user ID.
          The Restart button also needs <code>chat.max_risk: write</code>.
        </p>
        <p className="more"><a className="btn quiet" href={`${DOCS}/monitoring/chat`}>Set up the chat</a></p>
      </div>
    </section>
  );
}
