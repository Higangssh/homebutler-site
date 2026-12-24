import { Fragment, useEffect, useState, type ReactNode } from "react";
import { DOCS, GITHUB } from "../links";
import { Ask, Butler, Segmented } from "./ui";

// Baked in at build time from the newest release — see vite.config.ts. It is
// the starting value, not the final one: a build only happens when somebody
// pushes to this repository, so a release shipped between two site changes
// would leave this behind. 0.38.0 shipped and the page kept offering 0.37.0.
declare const __HOMEBUTLER_VERSION__: string;

interface Method {
  id: string;
  label: string;
  command: string;
  prompt?: string;
  next: ReactNode;
}

const REPORT = <>Then run <code>homebutler report</code>. The first run saves a snapshot, and the next one tells you what changed. <code>homebutler doctor</code> looks for common problems right away.</>;

function methods(version: string): Method[] {
  // Release archives drop the "v" from the tag: v1.8.0 ships
  // homebutler_1.8.0_windows_amd64.zip.
  const windowsZip = `${GITHUB}/releases/download/${version}/homebutler_${version.replace(/^v/, "")}_windows_amd64.zip`;

  return [
    {
      id: "curl",
      label: "curl",
      command: "curl -fsSL https://raw.githubusercontent.com/Higangssh/homebutler/main/install.sh | sh",
      next: REPORT,
    },
    {
      id: "brew",
      label: "Homebrew",
      command: "brew install Higangssh/homebutler/homebutler",
      next: REPORT,
    },
    {
      // curl | sh and Homebrew are macOS and Linux only, and the npm package
      // installs the MCP server, not the CLI, so Windows gets the release zip.
      id: "windows",
      label: "Windows",
      prompt: "PS>",
      command: `Invoke-WebRequest ${windowsZip} -OutFile homebutler.zip; Expand-Archive homebutler.zip -DestinationPath homebutler -Force; .\\homebutler\\homebutler.exe version`,
      next: "Best for reaching other machines over SSH. On Windows itself it cannot read ports and processes.",
    },
    {
      // The npm package publishes one command, homebutler-mcp, which starts
      // the MCP server. It does not put the homebutler CLI on the PATH.
      id: "npm",
      label: "MCP (npm)",
      command: "npm install -g homebutler",
      next: <>This is the MCP server for AI agents, started with <code>homebutler-mcp</code>. It is not the <code>homebutler</code> command.</>,
    },
    {
      // The command in the product's docs/docker.md. The token is not
      // optional: the image refuses to serve without one.
      id: "docker",
      label: "Docker",
      command: 'docker run -d --name homebutler -p 8080:8080 -v ~/.config/homebutler:/config -v homebutler-state:/root/.homebutler -v ~/.ssh:/root/.ssh:ro -e HOMEBUTLER_TOKEN="$(openssl rand -hex 16)" ghcr.io/higangssh/homebutler',
      next: <>For watching other machines over SSH: a container cannot see its own host. Open localhost:8080 and sign in with what <code>docker exec homebutler printenv HOMEBUTLER_TOKEN</code> prints.</>,
    },
    {
      id: "go",
      label: "Go",
      command: `go install github.com/Higangssh/homebutler@${version}`,
      next: "Needs Go. This build has every command but not the web dashboard.",
    },
  ];
}

// Ask GitHub what the newest release is, and keep the baked value when the
// answer does not arrive or does not look like a tag. Being one release behind
// installs fine; showing something that is not a version does not.
function useLatestVersion(): string {
  const [version, setVersion] = useState(__HOMEBUTLER_VERSION__);

  useEffect(() => {
    const cancel = new AbortController();
    fetch("https://api.github.com/repos/Higangssh/homebutler/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
      signal: cancel.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((body: { tag_name?: string }) => {
        if (body.tag_name && /^v\d+\.\d+\.\d+$/.test(body.tag_name)) {
          setVersion(body.tag_name);
        }
      })
      .catch(() => {
        /* the baked version stands */
      });
    return () => cancel.abort();
  }, []);

  return version;
}

// Lets a long address break after a slash and not inside a name, and keeps a
// flag with its dash. What is copied or selected stays the same.
function breakable(command: string): ReactNode {
  return command.split(/( -{1,2}\w+)/).map((part, i) =>
    i % 2 ? <Fragment key={i}> <span className="flag">{part.trim()}</span></Fragment>
      : (part.match(/[^/]+\/*|\/+/g) ?? []).map((piece, j) => <Fragment key={`${i}-${j}`}>{piece}<wbr /></Fragment>));
}

export default function Install() {
  const [active, setActive] = useState("curl");
  const [copied, setCopied] = useState(false);
  const options = methods(useLatestVersion());
  const { command, prompt = "$", next } = options.find((m) => m.id === active)!;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      return; // the command is on the page and selects in one tap
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="get" aria-labelledby="how">
      <div className="wrap">
        <div className="door" id="get">
          <Ask id="how" q="How do I get it?" a="One command." />
          <Butler />
        </div>
        <div className="card install">
          <Segmented
            name="method"
            legend="How to install"
            options={options}
            value={active}
            onChange={(id) => {
              setActive(id);
              setCopied(false);
            }}
          />
          <code className="term command"><i aria-hidden="true">{prompt} </i><span>{breakable(command)}</span></code>
          <button className="btn primary big" onClick={copy}>
            <span aria-live="polite">{copied ? "Copied" : "Copy the command"}</span>
          </button>
          <p className="fine next">{next}</p>
          <p className="fine">One binary, no database, no account. It sends no telemetry, and opens no port until you start the dashboard. Nothing stays running on the servers it reaches over SSH.</p>
        </div>
        <p className="more">
          <a className="btn quiet" href={`${DOCS}/#what-it-does`}>Everything it does</a>
          <a className="btn quiet" href={`${DOCS}/installation`}>Other ways to install</a>
          <a className="btn quiet" href={`${DOCS}/how-it-works#what-leaves-the-machine`}>What it sends, and to whom</a>
        </p>
      </div>
    </section>
  );
}
