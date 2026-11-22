import type { FeaturedLink, Feature, Shortcut, Step, ThemeFamily } from "./home-types";

export const repoUrl = "https://github.com/mattenarle10/markamd";
export const winstallUrl = "https://winstall.app/apps/mattenarle10.markamd";

export const features: Feature[] = [
  {
    title: "context tray",
    body: "stage markdown files from one folder or many, track file/token counts, and copy one AI-ready bundle with relative paths.",
  },
  {
    title: "multi-folder explorer",
    body: "open multiple roots, keep each folder separated, pin favorites, and drag files between folders. your context library, organized like a project.",
  },
  {
    title: "live preview",
    body: "edit on the left, watch markdown render on the right. mermaid + shiki, all live — or pop preview into its own window when you want more room.",
  },
  {
    title: "reading mode + editor-only",
    body: "⌘. for a calm preview-only view (great for proofing). ⌘⇧. for editor-only when you just want to write. mirror modes, mutually exclusive.",
  },
  {
    title: "share with ai",
    body: "copy the current file as clean markdown, or stage several files and copy one context bundle. paste into claude, chatgpt, gemini, your local agent — anywhere that reads text.",
  },
  {
    title: "open as text",
    body: "peek into safe plain-text files beside your markdown notes. useful for prompts, configs, logs, and mixed project folders.",
  },
  {
    title: "vim mode (opt-in)",
    body: "toggle from the theme menu. NORMAL/INSERT/VISUAL/REPLACE pill in the status bar. hjkl, dd, yy, : command bar — full vim defaults via @replit/codemirror-vim. lazy-loaded so non-vim users don't pay the ~200KB cost.",
  },
  {
    title: "find · undo · all keyboard",
    body: "⌘F find/replace, ⌘⌥Z undo file ops, ⌘K command palette grouped by category, with quick markdown insertions for tables, lists, and code blocks.",
  },
  {
    title: "stays local",
    body: "your notes never leave your machine. no telemetry, no cloud, no account. just files.",
  },
  {
    title: "lean & lazy",
    body: "~240 MB resident on macOS. shiki themes + 36 langs lazy-loaded only when you actually hit them. mermaid only loads when a doc has a diagram. tauri 2 + native webview, zero electron bloat.",
  },
];

export const steps: Step[] = [
  {
    n: "01",
    art: "/mascot/notebook.png",
    title: "collect",
    body: "open a folder of markdown notes. that's your context library.",
  },
  {
    n: "02",
    art: "/mascot/pen.png",
    title: "write",
    body: "edit side-by-side with live preview. save when ready.",
  },
  {
    n: "03",
    art: "/mascot/excite.png",
    title: "share",
    body: "copy one file, or stage many notes into a context bundle. paste into claude.",
  },
];

export const featured: FeaturedLink[] = [
  {
    name: "AlternativeTo",
    meta: "app listing",
    href: "https://alternativeto.net/software/marka-md/about/",
    listing: true,
  },
  {
    name: "kachibito.net",
    meta: "featured 🇯🇵",
    href: "https://kachibito.net/useful-resource/marka-md",
  },
  {
    name: "LinuxEasy",
    meta: "Italian feature",
    href: "https://www.linuxeasy.org/marka-md-editor-markdown-minimale-intelligenza-artificiale/",
  },
  {
    name: "Markdown Handbook",
    meta: "editor roundup",
    href: "https://md-handbook.com/blog/markdown-link-no-36/",
  },
  {
    name: "Web Apps Magazine",
    meta: "Italian review",
    href: "https://webappsmagazine.blogspot.com/2026/06/markamd-leditor-markdown-minimalista-e.html",
  },
  {
    name: "Awesome Markdown Editors",
    meta: "editor directory",
    href: "https://github.com/mundimark/awesome-markdown-editors",
  },
  {
    name: "winstall",
    meta: "Windows package",
    href: winstallUrl,
    listing: true,
  },
  {
    name: "Made with React.js",
    meta: "project showcase",
    href: "https://madewithreactjs.com/markamd",
    listing: true,
  },
  {
    name: "AppsXi",
    meta: "macOS app listing",
    href: "https://appsxi.com/apps/marka-md",
    listing: true,
  },
];

export const shortcuts: Shortcut[] = [
  { key: "⌘K", label: "command palette" },
  { key: "⌘T", label: "new tab" },
  { key: "⌘1..9", label: "switch tabs" },
  { key: "⌘⇧O", label: "open folder" },
  { key: "⌘ click", label: "stage context" },
  { key: "⌘S", label: "save" },
  { key: "⌘⇧S", label: "save as" },
  { key: "⌘.", label: "reading mode" },
  { key: "⌘⇧.", label: "editor-only" },
  { key: "⌘⇧C", label: "copy markdown" },
  { key: "⌘B", label: "toggle sidebar" },
  { key: "⌘/", label: "help" },
];

export const themeFamilies: ThemeFamily[] = [
  {
    name: "neutral",
    sub: "system + mono",
    note: "quiet black/white modes for plain writing.",
    swatches: [
      ["#ffffff", "#e2722e"],
      ["#f7f7f4", "#171717"],
      ["#111111", "#f8f8f2"],
    ],
  },
  {
    name: "catppuccin",
    sub: "latte → mocha",
    note: "soft pastel ramp when you want the familiar catppuccin feel.",
    swatches: [
      ["#eff1f5", "#1e66f5"],
      ["#303446", "#ca9ee6"],
      ["#24273a", "#f5bde6"],
      ["#1e1e2e", "#cba6f7"],
    ],
  },
  {
    name: "ai",
    sub: "claude · codex · gemini · cursor",
    note: "brand-inspired palettes for the tools your notes usually end up in.",
    swatches: [
      ["#fbf7f0", "#cc785c"],
      ["#0f1115", "#10a37f"],
      ["#f7f9ff", "#5f6bff"],
      ["#fbfaf7", "#111111"],
    ],
  },
  {
    name: "crafted",
    sub: "matcha · kanagawa · rose pine · ayu",
    note: "handpicked writing moods for longer sessions.",
    swatches: [
      ["#f7f4e9", "#7b9a4e"],
      ["#1f1f28", "#7e9cd8"],
      ["#191724", "#ebbcba"],
      ["#1f2430", "#ffa759"],
    ],
  },
];

const releaseHighlightsByMinor = {
  "1.6": {
    eyebrow: "v1.6 release",
    title: "preview anywhere. write faster.",
    body: "v1.6.0 adds a separate live preview window, quick markdown insertions, and Traditional Chinese localization for a smoother writing setup.",
    items: [
      {
        label: "separate preview",
        body: "open rendered markdown in its own window and keep it on another display, desktop, or side of your workspace.",
      },
      {
        label: "markdown inserts",
        body: "drop in common blocks from the command palette: 2x2, 3x3, and 4x4 tables, bullets, numbered lists, and fenced code.",
      },
      {
        label: "quiet controls",
        body: "the preview-window action stays tucked into the preview pane instead of crowding the toolbar or command palette.",
      },
      {
        label: "zh-tw",
        body: "Traditional Chinese joins the interface language set for more local-first writing setups.",
      },
    ],
  },
  "1.5": {
    eyebrow: "v1.5 release",
    title: "media previews and faster tabs.",
    body: "v1.5.18 adds playable video and audio previews for markdown media links, plus quick tab controls for opening and switching notes without leaving the keyboard.",
    items: [
      {
        label: "media preview",
        body: "local and remote video/audio assets render as playable controls when linked from markdown.",
      },
      {
        label: "new tab",
        body: "⌘T / Ctrl+T opens a fresh untitled tab.",
      },
      {
        label: "jump tabs",
        body: "⌘1 through ⌘9 / Ctrl+1 through Ctrl+9 switch visible tabs by position.",
      },
      {
        label: "docs updated",
        body: "help, README, tutorial copy, and demo notes now list the new shortcuts.",
      },
    ],
  },
};

export function getReleaseHighlight(version: string) {
  const currentRelease = version.replace(/^v/, "");
  const currentMinor = currentRelease.split(".").slice(0, 2).join(".");
  const highlight = releaseHighlightsByMinor[currentMinor as keyof typeof releaseHighlightsByMinor];

  if (highlight) {
    return {
      ...highlight,
      eyebrow: currentMinor === "1.5" ? version : highlight.eyebrow,
    };
  }

  return {
    eyebrow: "latest release",
    title: "new in marka.md.",
    body: "the newest release keeps the local-first markdown workflow focused, fast, and ready for AI context handoff.",
    items: [
      {
        label: "release notes",
        body: "read the changelog for the newest fixes, features, and release details.",
      },
    ],
  };
}
