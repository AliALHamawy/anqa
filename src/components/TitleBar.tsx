import { Minus, Square, X } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Logo } from "./Logo";

const appWindow = getCurrentWindow();

export function TitleBar({ projectName, onOpenFolder }: { projectName: string; onOpenFolder: () => void }) {
  return (
    <div className="titlebar" onDoubleClick={() => appWindow.toggleMaximize()}>
      <Logo />
      <span className="brand">Anqa</span>
      <button className="menu" onClick={onOpenFolder}>File</button>
      <button className="menu">Edit</button>
      <button className="menu">View</button>
      <button className="menu">Terminal</button>
      <button className="menu">Help</button>
      <div className="spacer" />
      <span className="pill">{projectName}</span>
      <div className="spacer" />
      <div className="winctl">
        <button aria-label="Minimize" onClick={() => appWindow.minimize()}><Minus size={14} /></button>
        <button aria-label="Maximize" onClick={() => appWindow.toggleMaximize()}><Square size={12} /></button>
        <button aria-label="Close" className="close" onClick={() => appWindow.close()}><X size={14} /></button>
      </div>
    </div>
  );
}
