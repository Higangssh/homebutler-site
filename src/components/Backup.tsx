import { backup, drill, overdue } from "../captures";
import { DOCS } from "../links";
import { Ask, Check, Output } from "./ui";

export default function Backup() {
  return (
    <section aria-labelledby="backup">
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
            <h3>Apps stand still while they are copied</h3>
            <p>A database copied in the middle of a write can be damaged. So a backup pauses the app, for a minute at most.</p>
            <Output {...backup} />
            <p className="fine">What does not fit in the minute is copied while the app runs, and the backup names it.</p>
          </article>
        </div>
        <div className="tile asks">
          <div>
            <h3>If the backups stop, you hear of it.</h3>
            <p>HomeButler tells your phone when a backup failed, or when the newest one is too old because the job no longer runs or the drive is gone.</p>
            <p className="fine">
              Off until you say how old a backup may get, with <code>backup.alert_after</code>. It needs a notification channel, and <code>homebutler watch</code> running.
            </p>
            <a className="btn quiet" href={`${DOCS}/backups/scheduled`}>Schedule your backups</a>
          </div>
          <div className="card chat">
            <div className="chat-top">
              <img src="/images/butler-mark.webp" width="128" height="128" alt="" />
              <span><b>HomeButler</b><small>a notification</small></span>
            </div>
            <div className="bubble">
              <p><b>{overdue.title}</b></p>
              <p>{overdue.text}</p>
            </div>
          </div>
        </div>
        <p className="fine">
          The drill is sample data. The backup is a real one, of a very small Vaultwarden, and the message is from a test with the folder taken away. Drills are for the apps <code>homebutler install</code> offers.
          A restore keeps the data it replaced until you delete it.
        </p>
      </div>
    </section>
  );
}
