import { actions } from "../captures";
import { Ask } from "./ui";

export default function Record() {
  return (
    <section className="alt" aria-labelledby="record">
      <div className="wrap">
        <Ask id="record" q="What did it do?" a="It wrote it down.">
          The restarts, backups and restores it ran are on a list, with where each request came from.
        </Ask>
        <code className="term pill-term"><i aria-hidden="true">$ </i>homebutler actions</code>
        <ul className="records">
          {actions.map((a) => (
            <li key={a.time}>
              <b>{a.action} {a.target}</b>
              <span>via {a.via}</span>
              <time>{a.time}</time>
              <span className="pill ok">{a.result}</span>
            </li>
          ))}
        </ul>
        <p className="fine">Sample data, with the times in UTC. The command prints your local time.</p>
      </div>
    </section>
  );
}
