export const ColorPalette = {
  fontDark: "#0f172a",
  fontLight: "#f8fafc",
  darkMode: "#111827",
  lightMode: "#f8fafc",
  teal: "#14b8a6",
  mint: "#34d399",
  emerald: "#10b981",
  slate: "#334155",
  red: "#ef4444",
  orange: "#f59e0b",
  orangeDark: "#f97316",
  blue: "#0ea5e9",
} as const satisfies Record<string, string>;

export const themeConfig: { [key: string]: { primaryColor: string; secondaryColor?: string } } = {
  "Emerald Teal": {
    // Default dark theme
    primaryColor: ColorPalette.teal,
    secondaryColor: "#052e2b",
  },
  "Mint Slate": {
    // Default light theme
    primaryColor: ColorPalette.mint,
    secondaryColor: "#e8fdf3",
  },
  "Forest Night": {
    primaryColor: "#0f766e",
    secondaryColor: "#020617",
  },
  "Dark Blue": {
    primaryColor: "#106cff",
    secondaryColor: "#090815",
  },
  "Light Blue": {
    primaryColor: "#278ad2",
    secondaryColor: "#dddaf6",
  },
  "Dark Pink": {
    primaryColor: "#f2369d",
    secondaryColor: "#191218",
  },
  "Light Pink": {
    primaryColor: "#e5369a",
    secondaryColor: "#ffe3ff",
  },
  "Blush Blossom": {
    primaryColor: "#EC407A",
    secondaryColor: "#FCE4EC",
  },
  Cheesecake: {
    primaryColor: "#E14C94",
    secondaryColor: "#FDF0D5",
  },
  "Mystic Coral": {
    primaryColor: "#ff7b9c",
    secondaryColor: "#4a2333",
  },
  "Dark Orange": {
    primaryColor: "#FF5631",
    secondaryColor: "#0D0D0D",
  },
  "Light Orange": {
    primaryColor: "#F26E56",
    secondaryColor: "#F6F6F6",
  },
  Aurora: {
    primaryColor: "#00e952",
    secondaryColor: "#011926",
  },
};
