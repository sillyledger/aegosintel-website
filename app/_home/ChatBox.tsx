"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Chevron } from "./icons";
import { useReducedMotion } from "./useReducedMotion";

const COMMANDS = [
  { text: "what did I decide about the new landing page?", model: "Claude" },
  { text: "rewrite this intro in my writing style.", model: "DeepSeek" },
  { text: "remember that I like short sentences.", model: "Hy4 Flash" },
  { text: "plan my week around what's still open.", model: "Claude" },
];

const WAIT = 900;
const HOLD = 1900;
const PRESS = 180;

const START = { index: 0, typed: 0, pressed: false };

export function ChatBox() {
  const reduced = useReducedMotion();
  const [state, setState] = useState(START);

  // Each state schedules the next one: wait, type, hold, press, clear.
  useEffect(() => {
    if (reduced) return;
    const { index, typed, pressed } = state;
    const { length } = COMMANDS[index].text;

    let delay: number;
    let next: typeof state;
    if (pressed) {
      delay = PRESS;
      next = { index: (index + 1) % COMMANDS.length, typed: 0, pressed: false };
    } else if (typed === length) {
      delay = HOLD;
      next = { index, typed, pressed: true };
    } else {
      delay = typed === 0 ? WAIT : 40 + Math.random() * 40;
      next = { index, typed: typed + 1, pressed: false };
    }

    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [state, reduced]);

  const { text, model } = COMMANDS[reduced ? 0 : state.index];
  const typed = reduced ? text.length : state.typed;
  const complete = typed === text.length;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none rounded-[14px] border border-line bg-chat p-5 text-left"
    >
      <div className="min-h-[104px] text-[18px] leading-normal text-ink sm:text-[20px]">
        Hey Aegos, {text.slice(0, typed)}
        {!reduced && <span className="absolute mt-[0.2em] h-[1.15em] w-[2px] bg-accent" />}
        {/* The untyped rest holds its place, so words never jump to the next line. */}
        <span className="invisible">{text.slice(typed)}</span>
      </div>
      <div className="mt-4 flex items-center gap-x-4 whitespace-nowrap text-[15px] text-ink-2 sm:gap-x-5">
        <span className="text-[20px] leading-none">+</span>
        <span className="inline-flex items-center gap-1.5">
          15 files <Chevron />
        </span>
        <span className="inline-flex items-center gap-1.5">
          {model} <Chevron />
        </span>
        <span
          className={`ml-auto flex size-9 shrink-0 items-center justify-center rounded-[10px] transition duration-150 ${
            complete ? "bg-btn text-[#111]" : "bg-[#4a4a4a] text-ink"
          } ${state.pressed && !reduced ? "scale-[0.86]" : ""}`}
        >
          <ArrowUp />
        </span>
      </div>
    </div>
  );
}
