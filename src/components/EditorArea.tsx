import { X } from "lucide-react";

// Static preview of the design's sample file. Monaco replaces this in v0.1.
const SAMPLE = (
  <>
    <div className="line"><span className="kw">import </span>{"{ useState } "}<span className="kw">from </span><span className="str">'react'</span></div>
    <div className="line"><span className="kw">import </span>{"{ Button } "}<span className="kw">from </span><span className="str">'./components/Button'</span></div>
    <div className="line" />
    <div className="line"><span className="kw">export default function </span><span className="fn">App</span>{"() {"}</div>
    <div className="line hl">
      <span className="kw">{"  const "}</span>{"[count, setCount] = "}<span className="fn">useState</span>{"("}<span className="num">0</span>{")"}
      <span className="ghost">{"  // doubles on every click"}</span><span className="tabkey">Tab</span>
    </div>
    <div className="line" />
    <div className="line"><span className="kw">{"  return "}</span>{"("}</div>
    <div className="line">{"    <"}<span className="ty">main </span>{"className="}<span className="str">"app"</span>{">"}</div>
    <div className="line">{"      <"}<span className="ty">h1</span>{">Hello, Anqa</"}<span className="ty">h1</span>{">"}</div>
    <div className="line">{"      <"}<span className="ty">Button </span>{"onClick={() => "}<span className="fn">setCount</span>{"(count + "}<span className="num">1</span>{")}>"}</div>
    <div className="line">{"        Clicked {count} times"}</div>
    <div className="line">{"      </"}<span className="ty">Button</span>{">"}</div>
    <div className="line">{"    </"}<span className="ty">main</span>{">"}</div>
    <div className="line">{"  )"}</div>
    <div className="line">{"}"}</div>
  </>
);

export function EditorArea({ tabs, active, onSelect, onClose }: {
  tabs: string[]; active: string; onSelect: (n: string) => void; onClose: (n: string) => void;
}) {
  return (
    <>
      <div className="tabs">
        {tabs.map((t) => (
          <div key={t} className={`tab ${t === active ? "active" : ""}`} onClick={() => onSelect(t)}>
            <span>{t}</span>
            {t === active ? <span className="dot" /> : (
              <button className="x" aria-label={`Close ${t}`} onClick={(e) => { e.stopPropagation(); onClose(t); }}><X size={12} /></button>
            )}
          </div>
        ))}
      </div>
      <div className="editor">
        <div className="gutter">{Array.from({ length: 15 }, (_, i) => <div key={i} style={{ height: 24 }}>{i + 1}</div>)}</div>
        <div className="code">{active === "App.tsx" ? SAMPLE : <div className="line muted">// {active}</div>}</div>
      </div>
    </>
  );
}
