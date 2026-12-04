// Defines two Monaco themes, "anqa-dark" and "anqa-light", using the exact
// colors from the Figma file "Forge Lite - IDE Screens". Monaco can't read
// CSS variables, so these are the same values as theme.css, written as hex.
import type { Monaco } from "@monaco-editor/react";

export function defineAnqaThemes(monaco: Monaco) {
  monaco.editor.defineTheme("anqa-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "keyword", foreground: "ff7ab0" },
      { token: "string", foreground: "8fd9a8" },
      { token: "number", foreground: "f2be55" },
      { token: "comment", foreground: "7e7166", fontStyle: "italic" },
      { token: "type", foreground: "7cc4e4" },
      { token: "type.identifier", foreground: "7cc4e4" },
      { token: "function", foreground: "ffb085" },
      { token: "identifier.function", foreground: "ffb085" },
      { token: "delimiter", foreground: "b7a99d" },
      { token: "tag", foreground: "7cc4e4" },
      { token: "attribute.name", foreground: "ffb085" },
      { token: "attribute.value", foreground: "8fd9a8" },
    ],
    colors: {
      "editor.background": "#1a1613",
      "editor.foreground": "#f3ebe4",
      "editorLineNumber.foreground": "#6e6259",
      "editorLineNumber.activeForeground": "#ff9a66",
      "editor.lineHighlightBackground": "#241f1b",
      "editor.selectionBackground": "#ff9a6640",
      "editorCursor.foreground": "#ff9a66",
      "editorGutter.background": "#1a1613",
      "editorWhitespace.foreground": "#3a332c",
      "editorIndentGuide.background": "#2a2420",
      "editorIndentGuide.activeBackground": "#4a4038",
      "scrollbarSlider.background": "#3a332c80",
      "scrollbarSlider.hoverBackground": "#4a4038a0",
    },
  });

  monaco.editor.defineTheme("anqa-light", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "keyword", foreground: "c2417a" },
      { token: "string", foreground: "3e8e5b" },
      { token: "number", foreground: "a8741a" },
      { token: "comment", foreground: "a39385", fontStyle: "italic" },
      { token: "type", foreground: "2f7fa3" },
      { token: "type.identifier", foreground: "2f7fa3" },
      { token: "function", foreground: "c25a1c" },
      { token: "identifier.function", foreground: "c25a1c" },
      { token: "delimiter", foreground: "6f5f54" },
      { token: "tag", foreground: "2f7fa3" },
      { token: "attribute.name", foreground: "c25a1c" },
      { token: "attribute.value", foreground: "3e8e5b" },
    ],
    colors: {
      "editor.background": "#fffdfb",
      "editor.foreground": "#2b211b",
      "editorLineNumber.foreground": "#b9a89b",
      "editorLineNumber.activeForeground": "#e8743b",
      "editor.lineHighlightBackground": "#f6ece2",
      "editor.selectionBackground": "#e8743b33",
      "editorCursor.foreground": "#e8743b",
      "editorGutter.background": "#fffdfb",
      "editorWhitespace.foreground": "#e2d6c9",
      "editorIndentGuide.background": "#ece1d5",
      "editorIndentGuide.activeBackground": "#d8c7b4",
      "scrollbarSlider.background": "#d8c7b480",
      "scrollbarSlider.hoverBackground": "#c9b49fa0",
    },
  });
}
