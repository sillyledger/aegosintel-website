"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    title: "Brain",
    text: "Markdown files with my skills, decisions, lessons and writing style. I own them and can take them anywhere.",
  },
  { title: "Chat", text: "Where I talk to the brain and update it. Later, I'll give it work to do." },
  {
    title: "Anywhere",
    text: 'A copy of the brain will live outside my dashboard, so I can tell any AI tool "read this first."',
  },
  {
    title: "It develops itself.",
    text: "aegos notices patterns in how I work and writes its own updates to the brain. Each one I approve becomes part of what it knows.",
  },
];

export function Scene() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const el = section.current!;

    // Imported here so three.js only ever loads in the browser.
    import("@/lib/brickBrain")
      .then(({ brickBrain }) => {
        if (cancelled) return;
        cleanup = brickBrain(canvas.current!, el, Array.from(el.querySelectorAll<HTMLElement>(".step")));
      })
      .catch((error) => {
        console.warn(error);
        el.classList.add("flat");
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section ref={section} className="scene">
      <div className="pin">
        <canvas ref={canvas} role="img" aria-label="A brain built from bricks that separates into four parts" />
        {STEPS.map(({ title, text }, i) => (
          <article key={title} className={`step s${i}`}>
            <i />
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
