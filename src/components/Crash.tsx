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
          <Chat />
        </div>
        <p className="fine">
          Shortened: the real alert also lists what changed elsewhere, names the two reports it compared, and says that a change may have come after the crash.
          It needs <code>homebutler watch</code> running and a Telegram bot of your own.
        </p>
      </div>
    </section>
  );
}
