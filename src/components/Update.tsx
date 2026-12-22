import { undone, updated } from "../captures";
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
          <li><b>Only apps it installed</b> With <code>homebutler install</code>, on the same machine.</li>
          <li><b>Down for a while</b> The app is off while its data is copied.</li>
          <li><b>Not a backup</b> The copy is on the same disk, and only stays until the next update.</li>
        </ul>
        <p className="fine">
          A real Vaultwarden, with the output shortened. For the first one we damaged its data on purpose, so that the new
          version could not start. After that half minute an update stays, and you would put the copy back by hand. What was saved in a version that
          failed is kept in a folder, not in the app.
        </p>
      </div>
    </section>
  );
}
