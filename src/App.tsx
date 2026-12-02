import { useState } from "react";
import "./styles/app.css";
import { TitleBar } from "./components/TitleBar";
import { ActivityBar, Explorer } from "./components/Sidebar";
import { EditorArea } from "./components/EditorArea";
import { TerminalPanel } from "./components/TerminalPanel";
import { StatusBar } from "./components/StatusBar";

export default function App() {
  const [tabs, setTabs] = useState(["App.tsx", "main.tsx", "index.css"]);
  const [active, setActive] = useState("App.tsx");

  const open = (name: string) => {
    setTabs((t) => (t.includes(name) ? t : [...t, name]));
    setActive(name);
  };
  const close = (name: string) => {
    setTabs((t) => t.filter((x) => x !== name));
    if (active === name) setActive(tabs.find((x) => x !== name) ?? "");
  };

  return (
    <div className="window" data-theme="dark">
      <TitleBar projectName="my-react-app" />
      <div className="body">
        <ActivityBar />
        <Explorer active={active} onOpen={open} />
        <div className="main">
          <EditorArea tabs={tabs} active={active} onSelect={setActive} onClose={close} />
          <TerminalPanel />
        </div>
      </div>
      <StatusBar />
    </div>
  );
}
