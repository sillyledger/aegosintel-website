import { LogoMark } from "./icons";

export function TopBar() {
  return (
    <header className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-3 px-5 py-5 sm:px-8 sm:py-[26px]">
      <span className="inline-flex items-baseline gap-2 font-heading text-[22px] font-semibold tracking-[-0.03em]">
        <LogoMark />
        aegos
      </span>
      <a
        href="https://www.point7.be"
        className="whitespace-nowrap text-[15px] text-ink-2 underline underline-offset-4"
      >
        A Point7 experiment
      </a>
    </header>
  );
}
