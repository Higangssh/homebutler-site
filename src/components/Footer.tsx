import { DEMO_VIDEO, DOCS, GITHUB } from "../links";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p>HomeButler is free and open source, under the MIT License.</p>
        <nav className="links" aria-label="Footer">
          <a href={DOCS}>Docs</a>
          <a href={GITHUB}>GitHub</a>
          <a href={`${GITHUB}/releases`}>Releases</a>
          <a href={DEMO_VIDEO}>Demo video</a>
        </nav>
      </div>
    </footer>
  );
}
