export const colors = {
  bg: "#F6F5F3",
  surface: "#FFFFFF",
  surfaceAlt: "#F0EEEA",
  border: "#E4E1DA",
  borderSoft: "#EDEBE6",
  ink: "#211A14",
  inkSoft: "#6B5F53",
  inkFaint: "#A79C8E",
  primary: "#6B4226",
  primaryDark: "#3A2415",
  primaryDeep: "#4E2E1A",
  primarySoft: "#EFE3D8",
  green: "#1F8B4C",
  greenBg: "#E7F5EC",
  red: "#D6432F",
  redBg: "#FBEAE7",
  amber: "#C87F17",
  amberBg: "#FBF0DE",
} as const;

export type ColorKey = keyof typeof colors;
