// What HomeButler printed. Every piece of sample output on the page is in this
// file, and nowhere else. To change a word, run the product again and copy what
// it says.
//
// From v1.15.0. Read against the code of v1.16.0, which still gives
// these words for this data; not run again:
//
//   report    homebutler serve --demo, the "What changed" card on the Report
//             tab. Its suggested actions are left out, and so is its button.
//   drill     homebutler serve --demo --token <any>, Backup tab, Run drill. The
//             hint is the 1.16.0 wording, from BackupCard.svelte.
//   answers   homebutler mcp --demo --max-risk <level>, calling the tool named.
//             The demo says "stopped" for docker_stop. The "ok" is what a real
//             one says.
//   actions   homebutler mcp --demo, the actions_history tool, in the words
//             printActions (cmd/actions.go) gives the same records, in UTC.
//
// From v1.16.0 on a Raspberry Pi, with a real Vaultwarden:
//
//   undone    homebutler update vaultwarden, from 1.32.7 to 1.38.0. A column
//             the new version adds was put into the database beforehand, so
//             that its own upgrade of the data fails and it does not start.
//   updated   homebutler update vaultwarden, the same update without that. Of
//             both, the progress, the image digests and the paths are left
//             out, and the page says so.
//
// From v1.20.0 on the same Raspberry Pi, with a real Vaultwarden:
//
//   backup    homebutler backup --to /bk1. Complete.
//
// From the code of v1.21.0, just before its release, on the same Raspberry Pi:
//
//   overdue   What homebutler watch start sent when alert_after was 1h and the
//             backup folder had been taken away. The time of the last backup in
//             it was set by hand.
//
// From the code of v1.17.0, just before its release:
//
//   approval  homebutler mcp with an mcp.approval block, asked for
//             docker_restart by a client that calls itself claude-code 2.1.0.
//             Telegram and docker were stand-ins. The name of the machine and
//             the times are changed. "Running now.", which the message says
//             while the call runs, is left out.
//
// From the code of v1.18.0, just before its release, and the line that names the
// machine from v1.20.0:
//
//   alert     The Telegram bot's messages for the demo server's crash, from
//   proposal  internal/chat's own test bot (alertText, proposalText and
//             outcomeText), with the person named Alice. The alert's comparison
//             window, the changes to other things and its closing note are left
//             out, and the page says so.
//
// From the code of v1.19.0, just before its release, on a Raspberry Pi with a
// real PostgreSQL whose folder was mounted one level too high, as the Compose
// file in the docs of Nginx Proxy Manager had it for some months:
//
//   before    homebutler update recipes --check, before anything was changed.
//   after     homebutler update recipes --check --since-backup, after docker
//             compose pull, down and up. The table that was in the database was
//             gone. Of both, the lists of images and data, the notes and the
//             way back are left out, and the page says so.

export const report = {
  window: "compared with the snapshot from 6 hours ago",
  attention: [
    "backup was recreated and is exited, not running — the deploy did not come back",
    "Port :8080/tcp is answered by caddy now, and was not at the last report",
  ],
  // The tones are the dashboard's own: ReportCard.svelte, kindTone.
  changes: [
    { kind: "replaced", tone: "info", target: "vaultwarden", detail: "recreated, 4f2a1c → 9b7e03, vaultwarden:1.32 → vaultwarden:1.33, running → running" },
    { kind: "port", tone: "", target: ":8080/tcp", detail: "nginx → caddy" },
    { kind: "gone", tone: "", target: "redis", detail: "" },
    { kind: "new", tone: "info", target: "valkey", detail: "" },
    { kind: "disk", tone: "", target: "/mnt/data", detail: "1.6 TB → 1.7 TB" },
    { kind: "skipped", tone: "warn", target: "processes", detail: "not compared — the process collector did not answer" },
  ],
};

export const alert = {
  title: "🔴 homeserver: nextcloud crashed",
  when: "docker · Thu 30 Apr 12:00 UTC",
  facts: [
    ["🔎 Why:", "killed for running out of memory (oom, high confidence)"],
    ["🔢 Exit code:", "137"],
  ],
  changesTitle: "🔄 What changed around it",
  changes: ["To it:", "• image: nextcloud — nextcloud:28 → nextcloud:29"],
};

export const proposal = {
  title: "🛠 Approve docker_restart?",
  call: '  name = "nextcloud"',
  details: [
    "🖥 Runs on: homeserver",
    "🟡 Risk: write",
    "👤 Asked by: Alice with the Restart button on the alert for nextcloud",
  ],
  open: "⏳ Only they can answer, within 5 minutes.",
  approved: ["👍 Approved by Alice.", "✅ Restarted nextcloud."],
  declined: ["🚫 Declined by Alice. Nothing was run."],
};

export const approval = {
  title: "🤖 An agent asks to run docker_restart",
  call: '  name = "nextcloud"',
  details: [
    "Restart a Docker container by name.",
    "🖥 Runs on: homeserver",
    "🟡 Risk: write",
    '👤 Asked by: "claude-code 2.1.0" (not verified)',
  ],
  open: "⏳ Answer within 5 minutes, by 14:05 UTC.",
  approved: ["✅ Approved 14:01 UTC. It ended: ok."],
  declined: ["❌ Declined 14:01 UTC. Nothing was run."],
};

export const drill = {
  verdict: "Passed",
  title: "3 of 3 apps came back from the Dec 22, 14:59 archive",
  apps: ["vaultwarden", "gitea", "uptime-kuma"],
  checks: "1240 files read back · booted in 4s · answered 200",
  hint: "A pass means the archive is not corrupt, the app starts on it, and any SQLite database in it is sound unless a note says it was not checked. It does not mean that every row is there. The copy that ran is removed either way.",
};

export const undone = {
  command: "homebutler update vaultwarden",
  output: `⚠️  vaultwarden was not updated. The old version runs again, on the data from before.
  Why:  the new version did not work: container vaultwarden keeps restarting, last with exit code 101
    runs 1.32.7
    new  1.38.0
  It was away for 6s, and answers its health check again.`,
};

export const updated = {
  command: "homebutler update vaultwarden",
  output: `✅ vaultwarden was updated.
    was 1.32.7
    now 1.38.0
  It was down for 4s.
  It answers its health check. That does not show that everything in it works, so have a look.`,
};

export const before = {
  command: "homebutler update recipes --check",
  output: `⚠️  recipes: something is in the way of taking an update back.

In the way of going back
  • db keeps /var/lib/postgresql/data in a volume without a name, which a new container may not get`,
};

export const after = {
  command: "homebutler update recipes --check --since-backup",
  output: `⚠️  recipes: 1 thing to look at, compared with the backup of 2026-12-23 16:28 (just now).

Look at this
  • db has another volume without a name at /var/lib/postgresql/data than at the backup, so it may have started without its data.`,
};

export const backup = {
  command: "homebutler backup --to /bk1",
  output: `Backup complete: /bk1/backup_2026-12-24_112355.180.tar.gz
  Services: vaultwarden
  Volumes:  1
  Size:     9.7 KB
  Paused:   vaultwarden for 0.1s
            Docker can call a container that was paused unhealthy until its next health check, a minute or so. That passes by itself.`,
};

// One call at each level of --max-risk, and what came back.
export const overdue = {
  title: "backup overdue",
  text: "The last backup seen in /srv/backups was from Wed 30 Dec 07:00, 2h 8m ago. You asked to be told after 1h. /srv/backups is not there. If it is on another disk or a NAS, check that it is connected.",
};

export const answers = {
  read: {
    call: "docker_restart",
    text: 'tool "docker_restart" is not available: this server was started with --max-risk read, and docker_restart is classed write',
  },
  write: {
    call: "docker_stop",
    text: 'tool "docker_stop" is not available: this server was started with --max-risk write, and docker_stop is classed destructive',
  },
  destructive: {
    call: "docker_stop",
    text: '{"action":"stop","container":"nextcloud","status":"ok"}',
  },
};

export const actions = [
  { time: "2026-04-30 11:58:40", action: "docker_restart", target: "nextcloud", result: "ok", via: 'mcp (client says it is "claude-code 2.1.0")' },
  { time: "2026-04-30 03:00:01", action: "backup_create", target: "", result: "ok", via: "cli" },
  { time: "2026-04-28 06:41:55", action: "docker_restart", target: "plex", result: "ok", via: 'rule "container"' },
];
