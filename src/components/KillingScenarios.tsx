import { motion } from "framer-motion";
import TerminalSim from "./TerminalSim";
import ChatMockup from "./ChatMockup";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 },
};

const DRILL_SCENES = [
  {
    command: "homebutler backup drill uptime-kuma",
    output: [
      { text: "🔍 {primary:Backup Drill — uptime-kuma}", delay: 300 },
      { text: "", delay: 100 },
      {
        text: "  📦 Backup: ~/.homebutler/backups/backup_2026-04-04_1711.tar.gz",
        delay: 150,
      },
      { text: "  📏 Size: 18.6 MB", delay: 100 },
      { text: "  🔐 Integrity: ✅ {green:tar valid (8 files)}", delay: 200 },
      { text: "", delay: 100 },
      { text: "  🚀 Boot: ✅ {green:container started in 0s}", delay: 400 },
      { text: "  🌐 Health: ✅ {green:HTTP 200 on port 58574}", delay: 300 },
      { text: "  ⏱️  Total: 2s", delay: 150 },
      { text: "", delay: 100 },
      { text: "  ✅ {green:DRILL PASSED}", delay: 200 },
    ],
  },
];

// The two answers are what `homebutler mcp --demo --max-risk read` returns for
// these calls: the changes in incident_context, then the refusal.
const MCP_SCENES = [
  {
    command: 'claude: "Why did nextcloud restart?"',
    output: [
      { text: "", delay: 300 },
      { text: "  {primary:→ incident_context}  nextcloud", delay: 400 },
      { text: "  {dim:about_target}", delay: 250 },
      { text: "    {amber:image}  nextcloud    nextcloud:28 → nextcloud:29", delay: 150 },
      { text: "  {dim:other_changes}", delay: 150 },
      { text: "    {green:new}    redis-cache  now running", delay: 150 },
      { text: "    {amber:disk}   /            +3.2 GB since last report", delay: 150 },
      { text: "", delay: 600 },
      { text: "  {primary:→ docker_restart}  nextcloud", delay: 500 },
      {
        text: '  {red:tool "docker_restart" is not available: this server was started with --max-risk read, and docker_restart is classed write}',
        delay: 300,
      },
    ],
  },
];

const SUPPORTED_APPS = [
  "uptime-kuma",
  "plex",
  "vaultwarden",
  "filebrowser",
  "it-tools",
  "gitea",
  "jellyfin",
  "homepage",
  "stirling-pdf",
  "mealie",
  "pi-hole",
  "adguard-home",
  "portainer",
  "nginx-proxy-manager",
];

export default function KillingScenarios() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div {...fadeUp} className="text-center mb-20">
          <p className="text-sm font-medium text-[#00ADD8] tracking-wider uppercase mb-3">
            Real scenarios
          </p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text">
            Not features. Stories.
          </h2>
        </motion.div>

        {/* Scenario 1: a crash, answered from the phone */}
        <div className="mb-32">
          <motion.div
            {...fadeUp}
            className="grid md:grid-cols-2 gap-12 items-center mb-8"
          >
            <div>
              <p className="text-sm font-medium text-[#f59e0b] tracking-wider uppercase mb-3">
                Scenario 01
              </p>
              <h3 className="text-2xl md:text-4xl font-bold text-[#fafafa] mb-4 leading-tight">
                3 AM. nextcloud ran out of memory.
              </h3>
              <p className="text-[#a1a1aa] text-lg leading-relaxed">
                The alert says why it died and what changed around it. With the
                chat at{" "}
                <code className="text-[#00ADD8] bg-[#18181b] px-1.5 py-0.5 rounded text-sm">
                  max_risk: write
                </code>{" "}
                it carries a{" "}
                <span className="text-[#fafafa] font-medium">Restart</span>{" "}
                button. Tap it and nothing runs yet: homebutler shows the exact
                call and waits for your{" "}
                <span className="text-[#fafafa] font-medium">Approve</span>. The
                chat is off until you turn it on, with your own Telegram bot and
                the user IDs you list.
              </p>
            </div>
            <div className="flex justify-center">
              <ChatMockup />
            </div>
          </motion.div>
        </div>

        {/* Scenario 2: Backup Drill */}
        <div className="mb-32">
          <motion.div
            {...fadeUp}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <p className="text-sm font-medium text-[#10b981] tracking-wider uppercase mb-3">
                Scenario 02
              </p>
              <h3 className="text-2xl md:text-4xl font-bold text-[#fafafa] mb-4 leading-tight">
                Your backup exists.
                <br />
                But does it work?
              </h3>
              <p className="text-[#a1a1aa] text-lg leading-relaxed">
                Having a backup and being able to restore are different things.{" "}
                <span className="text-[#fafafa] font-medium">Backup Drill</span>{" "}
                boots your backup in an isolated container and proves it actually
                responds.
              </p>
            </div>
            <div className="glow-green">
              <TerminalSim scenes={DRILL_SCENES} loop compact />
            </div>
          </motion.div>
        </div>

        {/* Scenario 3: an agent that can look and not touch */}
        <div className="mb-20">
          <motion.div
            {...fadeUp}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <p className="text-sm font-medium text-[#00ADD8] tracking-wider uppercase mb-3">
                Scenario 03
              </p>
              <h3 className="text-2xl md:text-4xl font-bold text-[#fafafa] mb-4 leading-tight">
                "Why did nextcloud
                <br />
                restart?"
              </h3>
              <p className="text-[#a1a1aa] text-lg leading-relaxed">
                Ask your AI in natural language. It calls homebutler's tools and
                gets the incident with the changes around it. Start the server
                with{" "}
                <code className="text-[#00ADD8] bg-[#18181b] px-1.5 py-0.5 rounded text-sm">
                  --max-risk read
                </code>{" "}
                and it can look, not change: tools that change something are not
                offered, and are refused if called by name.
              </p>
            </div>
            <div className="glow-primary">
              <TerminalSim scenes={MCP_SCENES} loop compact />
            </div>
          </motion.div>
        </div>

        {/* App grid */}
        <motion.div {...fadeUp} className="max-w-3xl mx-auto">
          <p className="text-center text-sm text-[#52525b] mb-4">
            Apps ready to deploy with one command
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {SUPPORTED_APPS.map((app) => (
              <span
                key={app}
                className="text-xs text-[#a1a1aa] bg-[#18181b] border border-[#27272a] rounded-md px-3 py-1.5 hover:border-[#3f3f46] hover:text-[#e5e7eb] transition-colors"
              >
                {app}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
