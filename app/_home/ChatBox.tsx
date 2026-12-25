"use client";

import { useEffect, useState } from "react";

const PREFIX = "Hey aegos, ";

const COMMANDS = [
  { text: "plan my week around what's still open.", model: "Claude" },
  { text: "rewrite this intro in my writing style.", model: "DeepSeek" },
  { text: "remember that I like short sentences.", model: "Hy4 Flash" },
];

const TYPE = 48;
const DELETE = 18;
const HOLD = 2200;
const PAUSE = 400;

export function ChatBox() {
  const [state, setState] = useState({ index: 0, typed: 0, deleting: false });
  const [stopped, setStopped] = useState(false);

  // Each state schedules the next one: type, hold, delete, pause.
  useEffect(() => {
    if (stopped) return;
    const { index, typed, deleting } = state;
    const full = COMMANDS[index].text.length;

    let delay: number;
    let next: typeof state;
    if (deleting) {
      delay = DELETE;
      next =
        typed > 1
          ? { index, typed: typed - 1, deleting: true }
          : { index: (index + 1) % COMMANDS.length, typed: 0, deleting: false };
    } else if (typed === full) {
      delay = HOLD;
      next = { index, typed: typed - 1, deleting: true };
    } else {
      delay = typed === 0 ? PAUSE : TYPE;
      next = { index, typed: typed + 1, deleting: false };
    }

    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [state, stopped]);

  const { text, model } = COMMANDS[state.index];

  return (
    <div className="box">
      <textarea
        aria-label="Message aegos"
        placeholder={stopped ? PREFIX : PREFIX + text.slice(0, state.typed)}
        onFocus={() => setStopped(true)}
      />
      <div className="bar">
        <button type="button">+</button>
        <button type="button">15 files ⌄</button>
        <button type="button">{model} ⌄</button>
        <button type="button" className="send" aria-label="Send">
          ↑
        </button>
      </div>
    </div>
  );
}
