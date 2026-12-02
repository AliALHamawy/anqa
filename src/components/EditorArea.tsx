import { X } from "lucide-react";
import Editor from "@monaco-editor/react";
import type { OpenTab } from "../App";

// Guess the Monaco language from the file extension. Falls back to plain text.
function languageFor(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase();
  const map: Record<string, string> = {
    ts: "typescript", tsx: "typescript", js: "javascript", jsx: "javascript",
    json: "json", css: "css", html: "html", md: "markdown", rs: "rust", toml: "toml",
  };
  return map[ext ?? ""] ?? "plaintext";
}

export function EditorArea({ tabs, active, onSelect, onClose, onChange }: {
  tabs: OpenTab[];
  active: string | null;
  onSelect: (path: string) => void;
  onClose: (path: string) => void;
  onChange: (path: string, value: string) => void;
}) {
  const activeTab = tabs.find((t) => t.path === active);

  return (
    <>
      <div className="tabs">
        {tabs.map((t) => (
          <div key={t.path} className={`tab ${t.path === active ? "active" : ""}`} onClick={() => onSelect(t.path)}>
            <span>{t.name}</span>
            {t.dirty && <span className="dot" />}
            <button className="x" aria-label={`Close ${t.name}`} onClick={(e) => { e.stopPropagation(); onClose(t.path); }}><X size={12} /></button>
          </div>
        ))}
      </div>
      <div className="editor" style={{ padding: 0 }}>
        {activeTab ? (
          <Editor
            key={activeTab.path}
            path={activeTab.path}
            defaultLanguage={languageFor(activeTab.name)}
            defaultValue={activeTab.content}
            theme="vs-dark"
            onChange={(value) => onChange(activeTab.path, value ?? "")}
            options={{
              fontFamily: "'Geist Mono Variable', monospace",
              fontSize: 13,
              minimap: { enabled: false },
              automaticLayout: true,
            }}
          />
        ) : (
          <div className="line muted" style={{ padding: 14 }}>No file open — use File &gt; Open Folder, then click a file.</div>
        )}
      </div>
    </>
  );
}
