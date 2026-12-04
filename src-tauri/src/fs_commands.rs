// Anqa — filesystem commands.
// These run on the Rust side because the browser sandbox cannot touch the disk.
// Each function is small and does one job; the frontend calls them with `invoke(...)`.

use serde::{Deserialize, Serialize};
use std::fs;
use std::path::Path;

/// One entry in a folder: either a file or a directory.
/// `#[serde(...)]` is what turns this Rust struct into JSON for the frontend.
#[derive(Serialize, Deserialize, Clone)]
pub struct FsEntry {
    pub name: String,
    pub path: String,
    pub is_dir: bool,
}

/// Read the direct children of a folder (not recursive — the frontend asks
/// again when the user expands a sub-folder, so we never scan more than needed).
#[tauri::command]
pub fn read_dir(path: String) -> Result<Vec<FsEntry>, String> {
    let dir = Path::new(&path);
    let read = fs::read_dir(dir).map_err(|e| format!("Could not open folder: {e}"))?;

    let mut entries: Vec<FsEntry> = Vec::new();
    for item in read {
        let item = item.map_err(|e| format!("Could not read entry: {e}"))?;
        let file_type = item.file_type().map_err(|e| e.to_string())?;
        let name = item.file_name().to_string_lossy().to_string();

        // Skip noisy folders so the tree stays readable.
        if name == "node_modules" || name == ".git" || name == "target" || name == "dist" {
            continue;
        }

        entries.push(FsEntry {
            name,
            path: item.path().to_string_lossy().to_string(),
            is_dir: file_type.is_dir(),
        });
    }

    // Folders first, then files, both alphabetical — matches the Figma tree.
    entries.sort_by(|a, b| match (a.is_dir, b.is_dir) {
        (true, false) => std::cmp::Ordering::Less,
        (false, true) => std::cmp::Ordering::Greater,
        _ => a.name.to_lowercase().cmp(&b.name.to_lowercase()),
    });

    Ok(entries)
}

/// Read one file's full text content.
#[tauri::command]
pub fn read_text_file(path: String) -> Result<String, String> {
    fs::read_to_string(&path).map_err(|e| format!("Could not read file: {e}"))
}

/// Write text to a file, overwriting whatever was there (this is what Ctrl+S calls).
#[tauri::command]
pub fn write_text_file(path: String, contents: String) -> Result<(), String> {
    fs::write(&path, contents).map_err(|e| format!("Could not save file: {e}"))
}
