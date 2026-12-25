import { TopBar } from "./_home/TopBar";
import { ChatBox } from "./_home/ChatBox";
import { Scene } from "./_home/Scene";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <h1>One brain for every AI I use.</h1>
        <ChatBox />
        <p className="note">aegos can suggest changes, but nothing is saved until I approve it.</p>
      </main>
      <Scene />
      <footer>A personal experiment, built only for me.</footer>
    </>
  );
}
