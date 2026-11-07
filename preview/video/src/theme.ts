import { loadFont } from "@remotion/fonts";
import { Easing, staticFile } from "remotion";

// BranchPanda's dark UI: near-black ground, GitHub-blue accent.
export const colors = {
  accent: "#1d9bf0",
  bg: "#0d1117",
  ink: "#e6edf3",
  line: "rgb(240 246 252 / 12%)",
  muted: "#8b949e",
  panel: "#161b22",
} as const;

export const fonts = {
  mono: "Consolas, 'Cascadia Mono', ui-monospace, monospace",
  sans: "Inter, system-ui, sans-serif",
} as const;

loadFont({
  family: "Inter",
  url: staticFile("fonts/inter-latin-wght-normal.woff2"),
  weight: "100 900",
});

export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
