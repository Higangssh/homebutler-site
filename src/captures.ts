// What HomeButler v1.15.0 printed. Every piece of sample output on the page is
// in this file, and nowhere else. To change a word, run the product again and
// copy what it says:
//
//   report    homebutler serve --demo, the "What changed" card on the Report
//             tab. Its suggested actions are left out, and so is its button.
//   drill     homebutler serve --demo --token <any>, Backup tab, Run drill.
//   answers   homebutler mcp --demo --max-risk <level>, calling the tool named.
//   actions   homebutler mcp --demo, the actions_history tool, in the words
//             printActions (cmd/actions.go) gives the same records, in UTC.
//   alert     The Telegram bot's messages for the demo server's crash, from
//   proposal  internal/chat's own test bot (alertText, proposalText and
//             outcomeText), with the person named Alice. The alert's comparison
//             window, the changes to other things and its closing note are left
//             out, and the page says so.
//   restore   The one thing here that is put together, not printed: the demo
//             restores nothing. A kept volume is named <volume>.before-restore-
//             <time>-<id> (internal/backup/restore_volume.go).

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
  title: "🔴 nextcloud crashed",
  when: "docker · Thu 30 Apr 12:00 UTC",
  facts: [
    ["Why:", "killed for running out of memory (oom, high confidence)"],
    ["Exit code:", "137"],
  ],
  changesTitle: "What changed around it",
  changes: ["To it:", "• image: nextcloud — nextcloud:28 → nextcloud:29"],
};

export const proposal = {
  title: "🛠 Approve docker_restart?",
  call: 'docker_restart\n  name = "nextcloud"',
  details: [
    "Risk: write",
    "Asked by Alice with the Restart button on the alert for nextcloud.",
    "Only they can answer, within 5 minutes.",
  ],
  approved: ["Approved by Alice.", "✅ Restarted nextcloud."],
  declined: ["🚫 Declined by Alice. Nothing was run."],
};

export const drill = {
  verdict: "Passed",
  title: "3 of 3 apps came back from the Dec 22, 14:59 archive",
  apps: ["vaultwarden", "gitea", "uptime-kuma"],
  checks: "1240 files read back · booted in 4s · answered 200",
  hint: "A pass means the archive is not corrupt and the app starts on it, not that every row is there. The copy that ran is removed either way.",
};

export const restore = {
  volume: "vaultwarden_data",
  kept: "vaultwarden_data.before-restore-20261222-174210-3f9c",
};

// One call at each level of --max-risk, and what came back.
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
    text: '{"action":"stop","container":"nextcloud","status":"stopped"}',
  },
};

export const actions = [
  { time: "2026-04-30 11:58:40", action: "docker_restart", target: "nextcloud", result: "ok", via: 'mcp (client says it is "claude-code 2.1.0")' },
  { time: "2026-04-30 03:00:01", action: "backup_create", target: "", result: "ok", via: "cli" },
  { time: "2026-04-28 06:41:55", action: "docker_restart", target: "plex", result: "ok", via: 'rule "container"' },
];
