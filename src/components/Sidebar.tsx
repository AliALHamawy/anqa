import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, File, Folder, LayoutGrid, Search, SlidersHorizontal } from "lucide-react";
import { readDir, type FsEntry } from "../lib/fs";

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

// One row of the tree. Folders fetch their children only once, the first time
// they're opened — this is the "lazy loading" the plan calls for.
function TreeNode({ entry, depth, activePath, onOpenFile }: {
  entry: FsEntry; depth: number; activePath: string; onOpenFile: (e: FsEntry) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [children, setChildren] = useState<FsEntry[] | null>(null);

  const toggle = async () => {
    if (!entry.is_dir) {
      onOpenFile(entry);
      return;
    }
    if (!expanded && children === null) {
      try {
        setChildren(await readDir(entry.path));
      } catch (e) {
        console.error(e);
        setChildren([]);
      }
    }
    setExpanded((v) => !v);
  };

  return (
    <>
      <button
        className={`row ${depth === 0 ? "root" : ""} ${!entry.is_dir && entry.path === activePath ? "active" : ""}`}
        style={{ paddingLeft: 8 + depth * 14 }}
        onClick={toggle}
      >
        {entry.is_dir ? (expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />) : (
          <File size={13} style={{ marginLeft: 18 }} />
        )}
        {entry.name}
      </button>
      {entry.is_dir && expanded && children?.map((c) => (
        <TreeNode key={c.path} entry={c} depth={depth + 1} activePath={activePath} onOpenFile={onOpenFile} />
      ))}
    </>
  );
}

export function Explorer({ rootPath, activePath, onOpenFile }: {
  rootPath: string | null; activePath: string; onOpenFile: (e: FsEntry) => void;
}) {
  const [root, setRoot] = useState<FsEntry | null>(null);

  useEffect(() => {
    if (!rootPath) { setRoot(null); return; }
    const name = rootPath.replace(/[/\\]+$/, "").split(/[/\\]/).pop() ?? rootPath;
    setRoot({ name, path: rootPath, is_dir: true });
  }, [rootPath]);

  return (
    <aside className="explorer">
      <div className="label">EXPLORER</div>
      {root ? (
        <TreeNode entry={root} depth={0} activePath={activePath} onOpenFile={onOpenFile} />
      ) : (
        <div className="row muted" style={{ cursor: "default" }}>No folder open</div>
      )}
    </aside>
  );
}
