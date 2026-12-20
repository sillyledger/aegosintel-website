import { ArrowUp, Chevron } from "./icons";

export function Hero() {
  return (
    <section className="mx-auto mt-[7vh] w-full max-w-[860px] px-5 text-center sm:px-8">
      <h1 className="font-heading text-[clamp(34px,4.2vw,58px)] font-semibold leading-[1.04] tracking-[-0.045em]">
        A personal brain
        <br />
        for the creator.
      </h1>
      <p className="mt-4 text-[18px] text-ink-2">
        Everything I know, decide and prefer, in one place.
      </p>

      <div className="mt-[34px] text-left">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none rounded-[14px] border border-line bg-chat p-5"
        >
          <div className="text-[17px] leading-snug text-ink-3">
            Ask your brain anything,
            <br />
            / for commands, @ for files
          </div>
          <div className="mt-12 flex items-center gap-x-5 gap-y-2 text-[15px] text-ink-2 sm:mt-16">
            <span className="text-[20px] leading-none">+</span>
            <span className="inline-flex items-center gap-1.5">
              Ask <Chevron />
            </span>
            <span className="inline-flex items-center gap-1.5">
              Claude
              <span className="rounded border border-line px-1.5 py-px text-[11px] leading-4">Free</span>
              <Chevron />
            </span>
            <span className="hidden items-center gap-1.5 min-[480px]:inline-flex">
              15 files <Chevron />
            </span>
            <span className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#5a5a5a]">
              <ArrowUp />
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 px-1 text-[14px]">
          <span className="flex items-center gap-2 whitespace-nowrap text-ink-2">
            <span className="flex size-[22px] items-center justify-center rounded-md bg-line font-heading text-[12px] font-semibold text-ink">
              A
            </span>
            Aegos brain
          </span>
          <span className="text-right text-ink-3">Everything I know, decide and prefer</span>
        </div>
      </div>

      <p className="mt-[30px] text-[17px] text-ink">Any AI can read it. Only I can change it.</p>
    </section>
  );
}
