"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { themeNames } from "@/lib/themes";

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem themes={[...themeNames]}>
      {children}
    </NextThemesProvider>
  );
}
