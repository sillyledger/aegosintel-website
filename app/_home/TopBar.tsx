const LINK = "https://www.point7.be";

export function TopBar() {
  return (
    <header className="flex items-center justify-between gap-3 px-4 py-5 sm:px-11 sm:py-[26px]">
      <span className="font-heading text-[22px] font-semibold tracking-[-0.03em]">Aegos</span>
      <div className="flex items-center gap-2.5 sm:gap-5">
        <a
          href={LINK}
          className="whitespace-nowrap text-[12px] text-ink-2 underline underline-offset-4 sm:text-[15px]"
        >
          A Point7 experiment
        </a>
        <a
          href={LINK}
          className="whitespace-nowrap rounded-lg bg-btn px-2.5 py-2 text-[12px] font-medium text-[#111] sm:px-4 sm:text-[14px]"
        >
          Follow the experiment
        </a>
      </div>
    </header>
  );
}
