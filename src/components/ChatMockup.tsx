import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// The words in these two messages are what homebutler sends, from alertText
// and proposalText in internal/chat, run over a made-up incident. When the
// product changes them, take them from there again rather than editing here.

// What has happened in the chat so far, and when it happens (ms).
const STEPS = [
  { step: 1, at: 600 }, // the alert arrives
  { step: 2, at: 5200 }, // Restart is tapped
  { step: 3, at: 6000 }, // which only opens a proposal
  { step: 4, at: 9600 }, // Approve is tapped
  { step: 5, at: 10400 }, // and the proposal is edited to say it ran
];
const LOOP_MS = 15500;

function Message({ time, children }: { time: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="shrink-0 w-full max-w-[340px]"
    >
      <div className="px-3 py-2 rounded-xl rounded-bl-sm bg-[#182533] text-[#e8e8e8] text-[12.5px] leading-snug">
        {children}
        <div className="text-[11px] text-white/40 text-right mt-1">{time}</div>
      </div>
    </motion.div>
  );
}

function Buttons({ labels, pressed }: { labels: string[]; pressed?: string }) {
  return (
    <div className="flex gap-1 mt-1.5">
      {labels.map((label) => (
        <span
          key={label}
          className={`flex-1 text-center text-[12.5px] font-medium rounded-md py-1.5 transition-colors ${
            pressed === label
              ? "bg-[#6ab2f2] text-[#0e1621]"
              : "bg-[#2b5278]/60 text-[#e8e8e8]"
          }`}
        >
          {label}
        </span>
      ))}
    </div>
  );
}

export default function ChatMockup() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = [];

    const play = () => {
      timers.forEach(clearTimeout);
      timers = STEPS.map(({ step, at }) => setTimeout(() => setStep(step), at));
    };

    play();
    const interval = setInterval(() => {
      setStep(0);
      play();
    }, LOOP_MS);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="A Telegram chat with homebutler: an alert says nextcloud was killed for running out of memory and what changed around it, Restart opens a proposal naming docker_restart, and it runs after Approve"
      className="w-full max-w-[380px] rounded-2xl overflow-hidden border border-[#27272a] bg-[#0e1621] shadow-2xl"
    >
      {/* Chat header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#17212b] border-b border-[#27272a]">
        <div className="w-8 h-8 rounded-full bg-[#00ADD8] flex items-center justify-center text-[11px] font-bold text-white">
          HB
        </div>
        <div>
          <div className="text-[13px] font-semibold text-[#e8e8e8]">homebutler</div>
          <div className="text-[11px] text-[#6ab2f2]">bot</div>
        </div>
      </div>

      {/* Messages. The height is fixed, and older messages scroll off the top
          as they do on a phone, so the page does not move while this plays. */}
      <div className="p-3 h-[446px] flex flex-col justify-end gap-2 overflow-hidden">
        <AnimatePresence>
          {step >= 1 && (
            <Message key="alert" time="3:10 AM">
              <p>
                🔴 <b>nextcloud crashed</b>
              </p>
              <p className="italic">docker · Sun 6 Dec 03:10 UTC</p>
              <p className="mt-2">
                <b>Why:</b> killed for running out of memory (oom, high confidence)
              </p>
              <p>
                <b>Exit code:</b> 137, killed for running out of memory
              </p>
              <p className="mt-2 font-bold">What changed around it</p>
              <p className="italic">between 2026-12-06T00:00:00Z and now</p>
              <p>To it:</p>
              <p>
                • replaced: nextcloud — recreated, 4f2a1c07d9e3 → 9b7e03aa51c8,
                nextcloud:28 → nextcloud:29
              </p>
              <p>Elsewhere:</p>
              <p>• new: redis-cache — now running</p>
              <p className="mt-2 italic text-[#a7b4c0]">
                No snapshot was taken after this incident, so these changes run
                from the snapshot before it to the current state, read now — not
                to the moment of the incident. A change listed here may have come
                after the incident, including whatever fixed it.
              </p>
              <Buttons
                labels={["Restart", "Logs", "Dismiss"]}
                pressed={step === 2 ? "Restart" : undefined}
              />
            </Message>
          )}
          {step >= 3 && (
            <Message key="proposal" time="3:11 AM">
              <p>
                🛠 <b>Approve docker_restart?</b>
              </p>
              <pre className="font-mono text-[12px] text-[#9fd0f5]">
                {'docker_restart\n  name = "nextcloud"'}
              </pre>
              <p>
                Risk: <b>write</b>
              </p>
              <p>
                Asked by <b>Alice (@alice)</b> with the Restart button on the alert
                for nextcloud.
              </p>
              <p className="italic">Only they can answer, within 5 minutes.</p>
              {step >= 5 ? (
                <p className="mt-2">
                  Approved by <b>Alice (@alice)</b>.
                  <br />✅ Restarted <b>nextcloud</b>.
                </p>
              ) : (
                <Buttons
                  labels={["Approve", "Decline"]}
                  pressed={step === 4 ? "Approve" : undefined}
                />
              )}
            </Message>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
