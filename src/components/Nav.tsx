import { useEffect, useState } from "react";
import { DOCS, GITHUB } from "../links";

// Install is a plain word in the bar while the hero's button or the install
// section is on screen, and the filled button in between: one thing to press
// at a time. Only its colour changes, so nothing moves.
export default function Nav() {
  const [install, setInstall] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setInstall(visible.size === 0);
    }, { rootMargin: "-64px 0px 0px 0px" });
    document.querySelectorAll(".hero .btn, #get").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="top" aria-label="Main">
      <div className="wrap">
        <a className="brand" href="#main">
          <img src="/images/butler-mark.webp" width="128" height="128" alt="" />
          HomeButler
        </a>
        <span className="links">
          <a href={DOCS}>Docs</a>
          <a href={GITHUB}>GitHub</a>
          <a className={install ? "btn primary" : "btn"} href="#get">Install</a>
        </span>
      </div>
    </nav>
  );
}
