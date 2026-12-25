import { LogoMark } from "./icons";

export function TopBar() {
  return (
    <header>
      <span className="logo">
        <LogoMark />
        aegos
      </span>
      <a href="https://www.point7.be">A Point7 experiment</a>
    </header>
  );
}
