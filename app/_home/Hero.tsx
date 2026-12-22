import { ChatBox } from "./ChatBox";

export function Hero() {
  return (
    <section className="mx-auto mt-[7vh] w-full max-w-[864px] px-5 text-center sm:px-8">
      <h1 className="font-heading text-[clamp(38px,5.4vw,72px)] font-semibold leading-[1.03] tracking-[-0.045em]">
        One brain for
        <br />
        every AI I use.
      </h1>
      <p className="mx-auto mt-5 max-w-[800px] text-balance text-[18px] leading-[1.55] text-ink-2">
        {
          "Aegos is a personal experiment, built only for me. It knows how I work, what I've decided and what I've learned, and I can take it to any AI tool instead of starting over."
        }
      </p>

      <div className="mt-10">
        <ChatBox />
      </div>

      <p className="mt-[30px] text-[17px] text-ink">
        Aegos can suggest changes, but nothing is saved until I approve it.
      </p>
    </section>
  );
}
