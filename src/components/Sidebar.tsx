import { ChevronDown, ChevronRight, File, Folder, LayoutGrid, Search, SlidersHorizontal } from "lucide-react";

export function ActivityBar() {
  return (
    <div className="activity">
      <button className="navbtn active" aria-label="Explorer"><Folder size={18} /></button>
      <button className="navbtn" aria-label="Search"><Search size={18} /></button>
      <button className="navbtn" aria-label="Extensions"><LayoutGrid size={18} /></button>
      <div className="spacer" />
      <button className="navbtn" aria-label="Settings"><SlidersHorizontal size={18} /></button>
    </div>
  );
}

type Item = { name: string; depth: number; kind: "dir-open" | "dir" | "file" };

const TREE: Item[] = [
  { name: "my-react-app", depth: 0, kind: "dir-open" },
  { name: "src", depth: 1, kind: "dir-open" },
  { name: "App.tsx", depth: 2, kind: "file" },
  { name: "main.tsx", depth: 2, kind: "file" },
  { name: "index.css", depth: 2, kind: "file" },
  { name: "components", depth: 1, kind: "dir" },
  { name: "public", depth: 1, kind: "dir" },
  { name: "package.json", depth: 1, kind: "file" },
  { name: "vite.config.ts", depth: 1, kind: "file" },
  { name: "tsconfig.json", depth: 1, kind: "file" },
];

export function Explorer({ active, onOpen }: { active: string; onOpen: (name: string) => void }) {
  return (
    <aside className="explorer">
      <div className="label">EXPLORER</div>
      {TREE.map((it) => (
        <button
          key={it.name}
          className={`row ${it.depth === 0 ? "root" : ""} ${it.kind === "file" && it.name === active ? "active" : ""}`}
          style={{ paddingLeft: 8 + it.depth * 14 }}
          onClick={() => it.kind === "file" && onOpen(it.name)}
        >
          {it.kind === "dir-open" && <ChevronDown size={12} />}
          {it.kind === "dir" && <ChevronRight size={12} />}
          {it.kind === "file" && <File size={13} style={{ marginLeft: 18 }} />}
          {it.name}
        </button>
      ))}
    </aside>
  );
}
