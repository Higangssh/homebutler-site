import { drill, restore } from "../captures";
import { Ask, Check } from "./ui";

export default function Backup() {
  return (
    <section className="alt" aria-labelledby="backup">
      <div className="wrap">
        <Ask id="backup" q="Is my backup any good?" a="Run a drill and see.">
          A drill starts a copy of the app from the backup, and checks that it answers. The app you run is not touched.
        </Ask>
        <div className="pair">
          <article className="tile" aria-label="A drill result">
            <h3><span className="pill ok">{drill.verdict}</span> {drill.title}</h3>
            <ul className="drill">
              {drill.apps.map((app) => (
                <li key={app}>
                  <span className="mark ok"><Check /></span>
                  <span><b>{app}</b><small>{drill.checks.replace(/· /g, "·\u00a0")}</small></span>
                </li>
              ))}
            </ul>
            <p className="fine">{drill.hint}</p>
          </article>
          <article className="tile">
            <h3>Restore keeps what it replaced</h3>
            <div className="layers">
              <p><b>{restore.volume}</b><small>from the backup</small></p>
              <p><b>{restore.kept}</b><small>what was there, kept until you delete it</small></p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
