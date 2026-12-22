"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const DELAY = 1500;
const PRESS = 180;

export function Develops() {
  const reduced = useReducedMotion();
  const visual = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<"idle" | "pressed" | "approved">("idle");

  // Plays once, the first time the visual scrolls into view.
  useEffect(() => {
    if (reduced || !visual.current) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timers.push(
          setTimeout(() => setStep("pressed"), DELAY),
          setTimeout(() => setStep("approved"), DELAY + PRESS),
        );
      },
      { threshold: 0.6 },
    );
    observer.observe(visual.current);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [reduced]);

  const approved = reduced || step === "approved";
  const box = "rounded-[10px] border border-line bg-bg p-4";
  const fade = "transition-opacity duration-500 motion-reduce:transition-none";

  return (
    <article className="col-span-full grid items-center gap-8 rounded-[14px] border border-line bg-panel p-5 sm:p-8 min-[960px]:grid-cols-[2fr_3fr] min-[960px]:gap-12">
      <div>
        <h2 className="font-heading text-[34px] font-semibold leading-[1.1] tracking-[-0.04em] text-ink">
          It develops itself.
        </h2>
        <p className="mt-3 text-[16px] leading-normal text-ink-2">
          aegos notices patterns in how I work and writes its own updates to the brain. Each one I approve becomes part
          of what it knows.
        </p>
      </div>

      <div
        ref={visual}
        aria-hidden="true"
        className="pointer-events-none grid select-none grid-cols-1 gap-[14px] sm:grid-cols-2"
      >
        <div className={box}>
          <div className="text-[14px] font-medium text-ink">aegos noticed a pattern</div>
          <div className="mt-1.5 text-[13.5px] leading-snug text-ink-2">Long sentences get cut from every draft.</div>
          <div className="mt-3 font-mono text-[12.5px] text-accent">+ Keep sentences short.</div>
          <div className="mt-4 flex gap-2 text-[12.5px] font-medium">
            <span
              className={`min-w-[80px] rounded-md bg-btn px-3 py-1.5 text-center text-[#111] transition-transform duration-150 ${
                step === "pressed" ? "scale-90" : ""
              }`}
            >
              {approved ? "Approved" : "Approve"}
            </span>
            <span className={`rounded-md bg-line px-3 py-1.5 text-ink-2 ${fade} ${approved ? "opacity-0" : ""}`}>
              Reject
            </span>
          </div>
        </div>
        <div className={`${box} font-mono text-[12.5px] leading-[1.9]`}>
          <div className="text-ink">writing-style.md</div>
          <div className="mt-1.5 text-ink-2">- Use plain words.</div>
          <div className="text-ink-2">- No em dashes.</div>
          <div className={`text-accent ${fade} ${approved ? "" : "opacity-0"}`}>- Keep sentences short.</div>
        </div>
      </div>
    </article>
  );
}
