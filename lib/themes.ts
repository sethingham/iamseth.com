export const themes = [
  {
    name: "system",
    label: "System",
    icon: "system",
  },
  {
    name: "dark",
    label: "Dark mode",
    icon: "moon",
  },
  {
    name: "light",
    label: "Light mode",
    icon: "sun",
  },
  {
    name: "rainy",
    label: "Rainy mode",
    icon: "rain",
  },
  {
    name: "purdue",
    label: "Purdue mode - Boiler Up!",
    icon: "purdue",
  },
  {
    name: "iu",
    label: "IU mode - Go Hoosiers!",
    icon: "iu",
  },
] as const;

export type ThemeName = (typeof themes)[number]["name"];
export const themeNames = themes.map((t) => t.name);
