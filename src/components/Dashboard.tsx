import { Ask } from "./ui";

const WIDE = { width: 2400, height: 2082 };
const NARROW = { width: 780, height: 1884 };

// A real screen of `homebutler serve --demo`, in the reader's theme and near
// the reader's width. assets/bake-site-images.mjs in the product repository
// makes the four files.
export default function Dashboard() {
  return (
    <section className="alt" aria-labelledby="read">
      <div className="wrap">
        <Ask id="read" q="Where do I read it?" a="In your browser.">
          One dashboard for servers, containers, backups, Proxmox and apps to install. Start it with <code>homebutler serve</code>.
        </Ask>
        <picture className="shot">
          <source media="(max-width: 699px) and (prefers-color-scheme: dark)" srcSet="/images/dashboard-narrow-dark.webp" {...NARROW} />
          <source media="(max-width: 699px)" srcSet="/images/dashboard-narrow-light.webp" {...NARROW} />
          <source media="(prefers-color-scheme: dark)" srcSet="/images/dashboard-wide-dark.webp" {...WIDE} />
          <img
            src="/images/dashboard-wide-light.webp"
            {...WIDE}
            loading="lazy"
            decoding="async"
            alt="The HomeButler dashboard, with demo data. It opens with: 4 things need you, everything else looks fine. The four things are listed below, each with what to do."
          />
        </picture>
        <p className="fine">Sample data. See the same page with <code>homebutler serve --demo</code>.</p>
      </div>
    </section>
  );
}
