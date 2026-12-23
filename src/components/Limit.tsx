import { useState } from "react";
import { answers, approval } from "../captures";
import { DOCS } from "../links";
import Chat from "./Chat";
import { Ask, Check, Segmented } from "./ui";

type Level = keyof typeof answers;

const LEVELS: { id: Level; label: string; text: string }[] = [
  { id: "read", label: "Read", text: "It can look. It cannot change anything." },
  { id: "write", label: "Write", text: "It can also do what you could undo, such as a restart." },
  { id: "destructive", label: "Everything", text: "It can also update apps and delete data. The default." },
];

// Examples of each class, not the whole list, so nothing has to be counted.
// Checked against tools/list at each level. report is classed write, because
// it saves a snapshot; at read it is still offered and saves nothing.
// install_update is classed destructive, and below that it is offered too, but
// only says whether there is an update. That is why the text above the list
// speaks of what an agent can do and not of which tools it sees.
const TOOLS = [
  { label: "See what changed", tool: "report", from: 0 },
  { label: "Read container logs", tool: "docker_logs", from: 0 },
  { label: "Restart a container", tool: "docker_restart", from: 1 },
  { label: "Make a backup", tool: "backup_create", from: 1 },
  { label: "Stop a container", tool: "docker_stop", from: 2 },
  { label: "Restore a backup", tool: "backup_restore", from: 2 },
];

export default function Limit() {
  const [level, setLevel] = useState<Level>("read");
  const at = LEVELS.findIndex((l) => l.id === level);
  const answer = answers[level];

  return (
    <section className="alt" aria-labelledby="agent">
      <div className="wrap">
        <Ask id="agent" q="What can an agent do?" a="You set the limit.">
          An AI agent gets named tools instead of a shell, and can do nothing with them above the level you pick.
        </Ask>
        <div className="tile limit">
          <div className="limit-set">
            <h3>How far may it go?</h3>
            <Segmented name="max-risk" legend="Highest risk an agent may use" options={LEVELS} value={level} onChange={setLevel} />
            <p aria-live="polite">{LEVELS[at].text}</p>
          </div>
          <ul className="tools">
            {TOOLS.map(({ label, tool, from }) => {
              const offered = from <= at;
              return (
                <li key={tool} data-offered={offered}>
                  <span className="mark">{offered && <Check />}</span>
                  <span className="what">
                    <b>{label}</b>
                    <small>{tool}{tool === "report" && at === 0 && ", unsaved"}</small>
                  </span>
                  <b>{offered ? "Offered" : "Refused"}</b>
                </li>
              );
            })}
          </ul>
          <div className="limit-set">
            <code className="term"><i aria-hidden="true">$ </i>homebutler mcp --max-risk <b>{level}</b></code>
            <code className="term answer"><i>{answer.call}</i> {answer.text}</code>
            <p className="fine">
              What an agent reads can hold secrets.
            </p>
          </div>
        </div>
        <div className="tile asks">
          <div>
            <h3>And have it ask you first.</h3>
            <p>Before an agent changes something, HomeButler can ask on your phone. Approve runs exactly that call, once. Looking needs no approval.</p>
            <p className="fine">
              Off until you set it up, with a Telegram bot of its own. Until then HomeButler asks nobody over MCP. The level above holds either way, and an agent with a shell of its own goes around both.
            </p>
            <a className="btn quiet" href={`${DOCS}/agents/phone-approval`}>Set up phone approval</a>
          </div>
          <Chat question={approval} />
        </div>
        <p className="more"><a className="btn quiet" href={`${DOCS}/agents/mcp-server`}>Connect your agent</a></p>
      </div>
    </section>
  );
}
