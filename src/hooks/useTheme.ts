"use client";

import { createContext, useContext } from "react";
import type { ThemeMode } from "@/types/portfolio";

export interface ThemeToggleOrigin {
  x: number;
  y: number;
}

export interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: (origin?: ThemeToggleOrigin) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
