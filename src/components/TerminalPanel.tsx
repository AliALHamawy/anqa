import { Plus, Terminal as TerminalIcon, X } from "lucide-react";

// Static preview. A real shell via portable-pty comes in v0.2.
export function TerminalPanel() {
  return (
    <div className="terminal">
      <div className="head">
        <span className="chip"><TerminalIcon size={13} /> Terminal</span>
        <div className="spacer" />
        <button className="iconbtn" aria-label="New terminal"><Plus size={14} /></button>
        <button className="iconbtn" aria-label="Close panel"><X size={14} /></button>
      </div>
      <div className="term-out">
        <div><span className="muted">{"C:\\Dev\\my-react-app  "}</span>pnpm dev</div>
        <div>&nbsp;</div>
        <div><span className="ok">{"  VITE v6.0.1  "}</span><span className="sec">ready in 312 ms</span></div>
        <div><span className="sec">{"  > Local:   "}</span><span className="acc">http://localhost:5173/</span></div>
        <div className="muted">{"  > press h + enter to show help"}</div>
      </div>
    </div>
  );
}
