import { useEffect, useState } from "react";
import "./styles/app.css";
import { TitleBar } from "./components/TitleBar";
import { ActivityBar, Explorer } from "./components/Sidebar";
import { EditorArea } from "./components/EditorArea";
import { TerminalPanel } from "./components/TerminalPanel";
import { StatusBar } from "./components/StatusBar";
import { pickFolder, readTextFile, writeTextFile, type FsEntry } from "./lib/fs";

export type OpenTab = {
  path: string;
  name: string;
  content: string;
  dirty: boolean;
};

export default function App() {
  const [rootPath, setRootPath] = useState<string | null>(null);
  const [tabs, setTabs] = useState<OpenTab[]>([]);
  const [active, setActive] = useState<string | null>(null);

  const openFolder = async () => {
    const path = await pickFolder();
    if (path) setRootPath(path);
  };

  const openFile = async (entry: FsEntry) => {
    const existing = tabs.find((t) => t.path === entry.path);
    if (existing) { setActive(entry.path); return; }
    try {
      const content = await readTextFile(entry.path);
      setTabs((t) => [...t, { path: entry.path, name: entry.name, content, dirty: false }]);
      setActive(entry.path);
    } catch (e) {
      console.error(e);
    }
  };

  const closeTab = (path: string) => {
    setTabs((t) => t.filter((x) => x.path !== path));
    if (active === path) {
      const rest = tabs.filter((x) => x.path !== path);
      setActive(rest.length ? rest[rest.length - 1].path : null);
    }
  };

  const changeContent = (path: string, value: string) => {
    setTabs((t) => t.map((x) => (x.path === path ? { ...x, content: value, dirty: true } : x)));
  };

  const save = async (path: string) => {
    const tab = tabs.find((t) => t.path === path);
    if (!tab) return;
    try {
      await writeTextFile(tab.path, tab.content);
      setTabs((t) => t.map((x) => (x.path === path ? { ...x, dirty: false } : x)));
    } catch (e) {
      console.error(e);
    }
  };

  // Ctrl+S saves whichever tab is active.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        if (active) save(active);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [active, tabs]);

  const projectName = rootPath
    ? rootPath.replace(/[/\\]+$/, "").split(/[/\\]/).pop() ?? rootPath
    : "No folder open";

  return (
    <div className="window" data-theme="dark">
      <TitleBar projectName={projectName} onOpenFolder={openFolder} />
      <div className="body">
        <ActivityBar />
        <Explorer rootPath={rootPath} activePath={active ?? ""} onOpenFile={openFile} />
        <div className="main">
          <EditorArea tabs={tabs} active={active} theme="dark" onSelect={setActive} onClose={closeTab} onChange={changeContent} />
          <TerminalPanel />
        </div>
      </div>
      <StatusBar />
    </div>
  );
}
