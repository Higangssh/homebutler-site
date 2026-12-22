import { undone, updated } from "../captures";
import { Ask, Output } from "./ui";

export default function Update() {
  return (
    <section className="alt" aria-labelledby="update">
      <div className="wrap">
        <Ask id="update" q="What if an update fails?" a="It goes back.">
          HomeButler copies the app's data first. If the new version does not work, the old version and that data go back together.
        </Ask>
        <div className="pair even">
          <article className="tile">
            <h3><span className="pill warn">Undone</span> Back on 1.32.7, with its data</h3>
            <Output {...undone} />
          </article>
          <article className="tile">
            <h3><span className="pill ok">Updated</span> On 1.38.0 at the next try</h3>
            <Output {...updated} />
          </article>
        </div>
        <ul className="limits">
          <li><b>Only apps it installed</b> With <code>homebutler install</code>, on the same machine.</li>
          <li><b>Down during the copy</b> The app does not run while its data is copied. More data takes longer.</li>
          <li><b>Not a backup</b> The copy is on the same disk, and only stays until the next update.</li>
        </ul>
        <p className="fine">
          When a new version does not answer, or stops within half a minute after it did, HomeButler goes back by itself.
          What was written to the app in between is kept in a folder, and is not in the app.
        </p>
        <p className="fine">
          A real Vaultwarden, with the output shortened. We killed the first update while it checked the new version, and undid it with <code>--undo</code>.
        </p>
      </div>
    </section>
  );
}
