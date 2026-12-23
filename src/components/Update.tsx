import { after, before, undone, updated } from "../captures";
import { Ask, Output } from "./ui";

export default function Update() {
  return (
    <section className="alt" aria-labelledby="update">
      <div className="wrap">
        <Ask id="update" q="What if an update fails?" a="It goes back.">
          HomeButler copies the app's data first. If the new version does not answer, or stops within half a minute, the old version and that data go back together.
        </Ask>
        <div className="pair even">
          <article className="tile">
            <h3><span className="pill warn">Went back</span> Still on 1.32.7, with its data</h3>
            <Output {...undone} />
          </article>
          <article className="tile">
            <h3><span className="pill ok">Updated</span> Now on 1.38.0</h3>
            <Output {...updated} />
          </article>
        </div>
        <ul className="limits">
          <li><b>Worked, but worse?</b> <code>homebutler update &lt;app&gt; --revert</code> goes back to the old version and its data. It shows you what that would undo first.</li>
          <li><b>Only apps it installed</b> With <code>homebutler install</code>, on the same machine. The ones you installed yourself, it checks.</li>
          <li><b>Down for a while</b> The app is off while its data is copied.</li>
          <li><b>Not a backup</b> The copy is on the same disk, and is replaced when the next version comes.</li>
        </ul>
        <p className="fine">
          A real Vaultwarden, with the output shortened. For the first one we damaged its data on purpose, so that the new
          version could not start. Whichever way an app goes back, what was saved in the new version is kept in a folder, not in the app.
        </p>
        <div className="part">
          <h3 id="own-app">Installed it yourself? You update, it checks.</h3>
          <p>For any Docker Compose app, HomeButler says before an update what would keep you from going back. Afterwards it says whether the app still has the volumes and folders it had.</p>
        </div>
        <div className="pair even">
          <article className="tile">
            <h3>Before: what is in the way</h3>
            <Output {...before} />
          </article>
          <article className="tile">
            <h3>After: what to look at</h3>
            <Output {...after} />
          </article>
        </div>
        <p className="fine">
          A real PostgreSQL that came back empty, with the output shortened. The check afterwards needs a backup from before
          the update. Neither changes anything, and neither can see what is in the data, so open the app and look as well.
        </p>
      </div>
    </section>
  );
}
