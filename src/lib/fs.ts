// Thin wrappers around the Rust commands, so components never call `invoke` directly.
import { invoke } from "@tauri-apps/api/core";
import { open } from "@tauri-apps/plugin-dialog";

export type FsEntry = {
  name: string;
  path: string;
  is_dir: boolean;
};

export async function pickFolder(): Promise<string | null> {
  const result = await open({ directory: true, multiple: false });
  // `open` can return a string, an array, or null depending on options — normalize it.
  return typeof result === "string" ? result : null;
}

export function readDir(path: string): Promise<FsEntry[]> {
  return invoke("read_dir", { path });
}

export function readTextFile(path: string): Promise<string> {
  return invoke("read_text_file", { path });
}

export function writeTextFile(path: string, contents: string): Promise<void> {
  return invoke("write_text_file", { path, contents });
}
