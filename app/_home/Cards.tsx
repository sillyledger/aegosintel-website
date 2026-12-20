import type { ReactNode } from "react";
import { ArrowUp } from "./icons";

function Card({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <article className="flex flex-col rounded-[14px] border border-line bg-panel p-4">
      <div aria-hidden="true" className="pointer-events-none h-[196px] select-none overflow-hidden">
        {children}
      </div>
      <h2 className="mt-5 font-mono text-[19px] font-medium text-ink">{title}</h2>
      <p className="mt-2 text-[14.5px] leading-snug text-ink-2">{description}</p>
    </article>
  );
}

function Tree() {
  const folder = "text-ink";
  const file = "pl-5 text-ink-2";
  return (
    <div className="rounded-[10px] border border-line bg-bg p-4 font-mono text-[12.5px] leading-[1.7]">
      <div className={folder}>capabilities/</div>
      <div className={file}>skills.md</div>
      <div className={file}>strengths.md</div>
      <div className={folder}>knowledge/</div>
      <div className={file}>decisions.md</div>
      <div className={folder}>preferences/</div>
      <div className={file}>writing-style.md</div>
    </div>
  );
}

function MiniChat() {
  return (
    <div className="flex h-full flex-col justify-between rounded-[10px] border border-line bg-chat p-3.5">
      <div className="text-[13px] text-ink-3">Ask your brain anything</div>
      <div className="flex items-center gap-2.5 whitespace-nowrap text-[12px] text-ink-2">
        <span>+</span>
        <span>Ask</span>
        <span>Claude</span>
        <span>15 files</span>
        <span className="ml-auto flex size-6 items-center justify-center rounded-md bg-[#5a5a5a]">
          <ArrowUp size={12} />
        </span>
      </div>
    </div>
  );
}

function Models() {
  return (
    <div className="flex flex-col gap-2">
      {["Claude", "DeepSeek", "Hy4 Flash"].map((name) => (
        <div key={name} className="flex items-center justify-between rounded-[10px] border border-line px-3.5 py-3 text-[13px]">
          <span className="text-ink">{name}</span>
          <span className="text-ink-3">connected</span>
        </div>
      ))}
    </div>
  );
}

function Learns() {
  return (
    <div>
      <div className="rounded-[10px] border border-line border-l-2 border-l-accent bg-bg p-3.5">
        <div className="text-[13px] font-semibold text-ink">Suggested change</div>
        <div className="mt-1 text-[13px] text-ink-2">writing-style.md</div>
        <div className="mt-2 font-mono text-[12px] text-ink-2">Add: short sentences.</div>
      </div>
      <div className="mt-3 flex gap-2 text-[12px] font-medium">
        <span className="rounded-md bg-btn px-3 py-1.5 text-[#111]">Approve</span>
        <span className="rounded-md bg-[#2e2e2e] px-3 py-1.5 text-ink-2">Reject</span>
      </div>
    </div>
  );
}

export function Cards() {
  return (
    <section className="mx-auto mt-[72px] grid w-full max-w-[1180px] grid-cols-1 gap-[14px] px-5 min-[560px]:grid-cols-2 min-[1000px]:grid-cols-4 sm:px-8">
      <Card title="Brain" description="Markdown files I own. Skills, decisions and how I work.">
        <Tree />
      </Card>
      <Card title="Chat" description="Talk to the brain, update it, and hand it work.">
        <MiniChat />
      </Card>
      <Card title="Any AI" description="Swap models freely. Each one starts with the same context.">
        <Models />
      </Card>
      <Card title="Learns" description="It suggests updates from how I work. I approve what it keeps.">
        <Learns />
      </Card>
    </section>
  );
}
