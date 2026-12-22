import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 },
};

const MCP_CONFIG = `{
  "mcpServers": {
    "homebutler": {
      "command": "homebutler",
      "args": ["mcp", "--max-risk", "read"]
    }
  }
}`;

// What the command prints for a record of these four, taken from v1.15.0.
// Split after the time, so a phone can put the rest on a line of its own: on
// one line, RESULT and VIA are off its screen.
const ACTIONS_OUTPUT = [
  ["TIME               ", 'ACTION          TARGET     RESULT  VIA'],
  ["2026-12-06 09:27:51", 'docker_stop     old-app    failed  mcp'],
  ["2026-12-06 04:02:09", 'docker_restart  gitea      ok      rule "web"'],
  ["2026-12-06 03:11:40", 'docker_restart  nextcloud  ok      chat'],
  ["2026-12-05 23:40:12", 'backup_create   -          ok      cli'],
];

// The product's own words for these are in its README and in
// docs/mcp-server.md, docs/docs/monitoring/chat.mdx and
// docs/docs/cli/actions.mdx. Change them there first.
const DELEGATION = [
  {
    title: "What it may do",
    text: "Every tool is classed read, write or destructive, and --max-risk sets the highest one an agent is offered. Without it, every tool is offered. Over MCP homebutler does not ask first, so the class you set is the limit.",
  },
  {
    title: "What waits for a person",
    text: "In the Telegram chat, a model you choose answers from the same tools, and can only read until you raise max_risk. Above read, it proposes the exact call, which runs only when you approve it. Something destructive asks twice.",
  },
  {
    title: "What is written down",
    text: "homebutler actions lists what homebutler did, how it ended, and which way it was asked for. A command an agent runs in a shell of its own is not in it.",
  },
  {
    title: "What can be put back",
    text: "backup drill boots an archive before you need it. A restore keeps the data it replaced until you delete it, unless you pass --no-keep.",
  },
];

export default function AINative() {
  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-16">
          <p className="text-sm font-medium text-[#00ADD8] tracking-wider uppercase mb-3">
            AI-Native
          </p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">
            Hand over the work. <br className="md:hidden" />
            Set the limit first.
          </h2>
          <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
            homebutler gives an agent typed tools, not a shell. Which class of
            them it is offered is yours to set.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* MCP config. min-w-0, or the longest line widens the page on a phone */}
          <motion.div {...fadeUp} className="min-w-0">
            <p className="text-sm font-medium text-[#a1a1aa] mb-3">
              Add to your MCP config. This one offers only the tools that look:
            </p>
            <div className="terminal">
              <div className="terminal-header">
                <span className="terminal-dot bg-[#ef4444]" />
                <span className="terminal-dot bg-[#f59e0b]" />
                <span className="terminal-dot bg-[#10b981]" />
                <span className="ml-auto text-xs text-[#52525b]">
                  mcp.json
                </span>
              </div>
              <pre className="terminal-body !min-h-0 text-sm whitespace-pre-wrap">
                <code className="text-[#e5e7eb]">{MCP_CONFIG}</code>
              </pre>
            </div>
            <p className="mt-4 text-sm text-[#a1a1aa] leading-relaxed">
              Works with Claude Desktop, ChatGPT, Cursor, Windsurf, and any MCP
              client. Read mode stops changes, not reading: logs and container
              details are still visible to the agent.
            </p>
            <pre className="terminal terminal-body !min-h-0 !p-4 !text-[min(11px,2.9vw)] sm:!text-xs mt-4 overflow-x-auto">
              <code className="text-[#e5e7eb]">
                $ homebutler actions
                {ACTIONS_OUTPUT.map(([time, rest]) => (
                  <span key={time} className="block">
                    <span className="block text-[#a1a1aa] sm:inline sm:text-inherit">
                      {time}
                    </span>
                    <span className="hidden sm:inline">{"  "}</span>
                    {rest}
                  </span>
                ))}
              </code>
            </pre>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {DELEGATION.map((card) => (
              <div
                key={card.title}
                className="bg-[#18181b] border border-[#27272a] rounded-lg p-4"
              >
                <p className="text-[#fafafa] font-medium mb-1">{card.title}</p>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
