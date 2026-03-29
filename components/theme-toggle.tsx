"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

function getCurrentTheme(): ThemeMode {
  if (typeof document === "undefined") {
    return "light";
  }

  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    setTheme(getCurrentTheme());
  }, []);

  function toggleTheme() {
    const current = getCurrentTheme();
    const nextTheme = current === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("theme-mode", nextTheme);
    setTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-lg text-[color:var(--text)] transition hover:bg-[color:var(--surface-muted)]"
      aria-label="切换主题"
      title="切换主题"
    >
      {theme === "dark" ? "☀" : "☾"}
    </button>
  );
}
