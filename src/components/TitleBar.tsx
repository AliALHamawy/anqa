import { Minus, Square, X } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Logo } from "./Logo";

const MENUS = ["File", "Edit", "View", "Terminal", "Help"];
const appWindow = getCurrentWindow();

export function TitleBar({ projectName }: { projectName: string }) {
  return (
    <div className="titlebar" onDoubleClick={() => appWindow.toggleMaximize()}>
      <Logo />
      <span className="brand">Anqa</span>
      {MENUS.map((m) => (
        <button key={m} className="menu">{m}</button>
      ))}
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
