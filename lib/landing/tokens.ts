export const WHOP_TOKENS = {
  bgPrimary: "#06060a",
  bgSecondary: "#0d0d12",
  bgElevated: "#111118",
  card: "#0d0d12",
  cardHover: "#14141c",
  orange: "#FA4616",
  orangeHover: "#FF5C2E",
  orangeMuted: "rgba(250, 70, 22, 0.12)",
  orangeBorder: "rgba(250, 70, 22, 0.35)",
  border: "rgba(255,255,255,0.08)",
  textPrimary: "#eeeeee",
  textSecondary: "#b4b4b4",
  textMuted: "#7b7b7b",
  success: "#30A46C",
  successHover: "#33B074",
  glass: "rgba(255,255,255,0.04)",
  glassStrong: "rgba(255,255,255,0.07)",
  glassBorder: "rgba(255,255,255,0.1)",
  glassBlur: "24px",
} as const;

export const glassCardClass =
  "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12]/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_16px_48px_rgba(0,0,0,0.35)] backdrop-blur-xl";

export const glassPanelClass =
  "relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d12]/70 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_24px_64px_rgba(0,0,0,0.5)] backdrop-blur-2xl";

export const glassSectionClass =
  "relative overflow-hidden rounded-3xl border border-white/8 bg-[#0d0d12]/60 p-6 backdrop-blur-xl sm:p-8 lg:p-10";
