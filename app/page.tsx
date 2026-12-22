import { TopBar } from "./_home/TopBar";
import { Hero } from "./_home/Hero";
import { Cards } from "./_home/Cards";
import { NotAProduct } from "./_home/NotAProduct";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Cards />
        <NotAProduct />
      </main>
      <footer className="mx-auto w-full max-w-[1180px] px-5 pb-10 pt-12 text-[14px] text-ink-3 sm:px-8">
        © 2026 Point7
      </footer>
    </>
  );
}
