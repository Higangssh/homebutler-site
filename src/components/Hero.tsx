import { report } from "../captures";
import { Butler } from "./ui";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>Know what changed <br />before you fix it.</h1>
        <p className="lead">HomeButler remembers how your server looked last time, and tells you what is different now.</p>
        <a className="btn primary big" href="#get">Install HomeButler</a>
        <div className="stage">
          <Butler first alt="The HomeButler mascot, a butler holding a small server on a tray" />
          <Report />
        </div>
        <p className="fine">
          A sample report, without its suggested commands. <b>replaced</b> is the same name with a different container behind it.
          {" "}<b>skipped</b> could not be compared, so the report does not call it unchanged.
        </p>
      </div>
    </section>
  );
}

/** The dashboard's "What changed" card, in its own layout. */
function Report() {
  return (
    <article className="card report" aria-label="A report from HomeButler">
      <h2>What changed <small>{report.window}</small></h2>

      <h3>Needs attention</h3>
      <ul>
        {report.attention.map((text) => (
          <li key={text}>
            <i className="bang" aria-hidden="true">!</i>
            <b>{text}</b>
          </li>
        ))}
      </ul>

      <h3>Notable changes</h3>
      <ul className="changes">
        {report.changes.map((c) => (
          <li key={c.kind}>
            <span className={`pill ${c.tone}`}>{c.kind}</span>
            <span><b>{c.target}</b> {c.detail}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
