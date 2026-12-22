import { useEffect, useState } from "react";

// Baked in at build time from the newest release — see vite.config.ts. It is
// the starting value, not the final one: a build only happens when somebody
// pushes to this repository, so a release shipped between two site changes
// would leave this behind. 0.38.0 shipped and the page kept offering 0.37.0.
declare const __HOMEBUTLER_VERSION__: string;
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 },
};

interface Method {
  id: string;
  label: string;
  command: string;
  prompt?: string;
  note?: string;
}

function methods(version: string): Method[] {
  // Release archives drop the "v" from the tag: v1.8.0 ships
  // homebutler_1.8.0_windows_amd64.zip.
  const windowsZip = `https://github.com/Higangssh/homebutler/releases/download/${version}/homebutler_${version.replace(/^v/, "")}_windows_amd64.zip`;

  return [
  {
    id: "curl",
    label: "curl",
    command:
      "curl -fsSL https://raw.githubusercontent.com/Higangssh/homebutler/main/install.sh | sh",
  },
  {
    id: "brew",
    label: "Homebrew",
    command: "brew install Higangssh/homebutler/homebutler",
  },
  {
    // curl | sh and Homebrew are macOS and Linux only, and the npm package
    // installs the MCP server, not the CLI, so Windows gets the release zip.
    id: "windows",
    label: "Windows",
    prompt: "PS>",
    command: `Invoke-WebRequest ${windowsZip} -OutFile homebutler.zip; Expand-Archive homebutler.zip -DestinationPath homebutler -Force; .\\homebutler\\homebutler.exe version`,
  },
  {
    // The npm package publishes one command, homebutler-mcp, which starts the
    // MCP server. It does not put the homebutler CLI on the PATH.
    id: "npm",
    label: "MCP (npm)",
    command: "npm install -g homebutler",
    note: "Installs the MCP server for AI agents as homebutler-mcp, not the homebutler CLI.",
  },
  {
    // The same command as the README's Quick Start. The token is not optional:
    // the image refuses to serve without one.
    id: "docker",
    label: "Docker",
    command:
      'docker run -d --name homebutler -p 8080:8080 -v ~/.config/homebutler:/config -v homebutler-state:/root/.homebutler -v ~/.ssh:/root/.ssh:ro -e HOMEBUTLER_TOKEN="$(openssl rand -hex 16)" ghcr.io/higangssh/homebutler',
    note: "The hub that reaches your machines over SSH. It opens at http://localhost:8080 and asks for the token, which this prints: docker exec homebutler printenv HOMEBUTLER_TOKEN",
  },
    {
      id: "go",
      label: "Go",
      command: `go install github.com/Higangssh/homebutler@${version}`,
      note: "Without the web dashboard; the release binaries ship it.",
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

export default function Install() {
  const [active, setActive] = useState("curl");
  const [copied, setCopied] = useState(false);
  const METHODS = methods(useLatestVersion());

  const current = METHODS.find((m) => m.id === active)!;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(current.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="install" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-12">
          <p className="text-sm font-medium text-[#00ADD8] tracking-wider uppercase mb-3">
            Install
          </p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">
            Up and running in seconds.
          </h2>
        </motion.div>

        <motion.div {...fadeUp} className="max-w-2xl mx-auto">
          {/* Tabs */}
          <div className="grid grid-cols-3 sm:flex gap-1 mb-4 bg-[#18181b] rounded-lg p-1 border border-[#27272a]">
            {METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setActive(m.id);
                  setCopied(false);
                }}
                className={`flex-1 text-sm py-2 px-1 sm:px-3 whitespace-nowrap rounded-md transition-all font-medium ${
                  active === m.id
                    ? "bg-[#27272a] text-[#fafafa]"
                    : "text-[#a1a1aa] hover:text-[#e5e7eb]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Command block */}
          <div className="terminal">
            <div className="terminal-header">
              <span className="terminal-dot bg-[#ef4444]" />
              <span className="terminal-dot bg-[#f59e0b]" />
              <span className="terminal-dot bg-[#10b981]" />
              <span className="ml-auto">
                <button
                  onClick={handleCopy}
                  className="text-xs text-[#52525b] hover:text-[#a1a1aa] transition-colors flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1.5"
                      >
                        <path d="M3 7l3 3 5-6" />
                      </svg>
                      Copied
                    </>
                  ) : (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <rect x="4" y="4" width="8" height="8" rx="1.5" />
                        <path d="M10 4V2.5A1.5 1.5 0 008.5 1h-6A1.5 1.5 0 001 2.5v6A1.5 1.5 0 002.5 10H4" />
                      </svg>
                      Copy
                    </>
                  )}
                </button>
              </span>
            </div>
            <div className="terminal-body !min-h-0">
              <div className="flex">
                <span className="text-[#00ADD8] select-none">{current.prompt ?? "$"} </span>
                <code className="text-[#e5e7eb] ml-2 break-all">
                  {current.command}
                </code>
              </div>
            </div>
          </div>
          {current.note && (
            <p className="mt-3 text-sm text-[#a1a1aa] text-center">{current.note}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
