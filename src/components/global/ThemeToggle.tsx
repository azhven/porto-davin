"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const label = mounted
    ? resolvedTheme === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode"
    : "Toggle color theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-elevated px-3 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-border-strong hover:bg-surface-secondary"
    >
      {mounted && resolvedTheme === "dark" ? (
        <>
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}
