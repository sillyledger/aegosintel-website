import type { ReactNode } from "react";
import { Develops } from "./Develops";

function Card({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <article className="flex flex-col rounded-[14px] border border-line bg-panel p-4">
      <div aria-hidden="true" className="pointer-events-none h-[196px] select-none overflow-hidden">
        {children}
      </div>
      <h2 className="mt-5 font-heading text-[20px] font-semibold tracking-[-0.02em] text-ink">{title}</h2>
      <p className="mt-2 text-[14.5px] leading-snug text-ink-2">{description}</p>
    </article>
  );
}

function Tree() {
  const folder = "text-ink";
  const file = "pl-5 text-ink-2";
  return (
    <div className="h-full rounded-[10px] border border-line bg-bg p-4 font-mono text-[12.5px] leading-[1.7]">
      <div className={folder}>capabilities/</div>
      <div className={file}>skills.md</div>
      <div className={folder}>knowledge/</div>
      <div className={file}>decisions.md</div>
      <div className={file}>lessons-learned.md</div>
      <div className={folder}>preferences/</div>
      <div className={file}>writing-style.md</div>
    </div>
  );
}

function Exchange({ message, reply }: { message: ReactNode; reply: ReactNode }) {
  return (
    <div className="flex h-full flex-col justify-center gap-4 rounded-[10px] border border-line bg-bg p-4 text-[13.5px] leading-snug">
      <div className="max-w-[85%] self-end rounded-[14px] bg-[#303030] px-3.5 py-2.5 text-ink">{message}</div>
      <div className="self-start text-ink-2">{reply}</div>
    </div>
  );
}

export function Cards() {
  return (
    <section className="mx-auto mt-[72px] grid w-full max-w-[1180px] grid-cols-1 gap-[14px] px-5 min-[860px]:grid-cols-3 sm:px-8">
      <Card
        title="Brain"
        description="Markdown files with my skills, decisions, lessons and writing style. I own them and can take them anywhere."
      >
        <Tree />
      </Card>
      <Card title="Chat" description="Where I talk to the brain and update it. Later, I'll give it work to do.">
        <Exchange
          message="What did I learn from my last launch?"
          reply={
            <>
              Reading <span className="font-mono text-[12.5px] text-ink">lessons-learned.md</span>
            </>
          }
        />
      </Card>
      <Card
        title="Anywhere"
        description={'A copy of the brain will live outside my dashboard, so I can tell any AI tool "read this first."'}
      >
        <Exchange
          message={
            <>
              Read this first.
              <span className="mt-2 block w-fit rounded-md border border-[#4a4a4a] px-2 py-1 font-mono text-[12px] text-ink-2">
                aegos brain
              </span>
            </>
          }
          reply="Done. I know how you work now."
        />
      </Card>
      <Develops />
    </section>
  );
}
