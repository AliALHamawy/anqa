import { X } from "lucide-react";
import Editor, { type Monaco } from "@monaco-editor/react";
import type { OpenTab } from "../App";
import { defineAnqaThemes } from "../lib/monacoTheme";

function languageFor(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase();
  const map: Record<string, string> = {
    ts: "typescript", tsx: "typescript", js: "javascript", jsx: "javascript",
    json: "json", css: "css", html: "html", md: "markdown", rs: "rust", toml: "toml",
  };
  return map[ext ?? ""] ?? "plaintext";
}

// Runs once, before the editor mounts, so our theme is ready the first time
// Editor tries to use it. "theme" must be set to the exact string we define here.
function handleBeforeMount(monaco: Monaco) {
  defineAnqaThemes(monaco);
}

export function EditorArea({ tabs, active, theme, onSelect, onClose, onChange }: {
  tabs: OpenTab[];
  active: string | null;
  theme: "dark" | "light";
  onSelect: (path: string) => void;
  onClose: (path: string) => void;
  onChange: (path: string, value: string) => void;
}) {
  const activeTab = tabs.find((t) => t.path === active);
  const monacoTheme = theme === "dark" ? "anqa-dark" : "anqa-light";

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
            theme={monacoTheme}
            beforeMount={handleBeforeMount}
            onChange={(value) => onChange(activeTab.path, value ?? "")}
            options={{
              fontFamily: "'Geist Mono Variable', monospace",
              fontLigatures: true,
              fontSize: 13,
              lineHeight: 24,
              minimap: { enabled: false },
              automaticLayout: true,
              padding: { top: 14 },
              renderLineHighlight: "all",
              scrollBeyondLastLine: false,
              smoothScrolling: true,
              cursorBlinking: "smooth",
            }}
          />
        ) : (
          <div className="line muted" style={{ padding: 14 }}>No file open — use File &gt; Open Folder, then click a file.</div>
        )}
      </div>
    </>
  );
}
