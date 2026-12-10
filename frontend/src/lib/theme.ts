/**
 * Theme handling.
 *
 * The `dark` class on <html> is the only switch; every colour comes from the
 * tokens in index.css, so flipping the class flips the whole app. The choice
 * is remembered in localStorage and defaults to the system preference.
 */
export type Theme = "light" | "dark";

const STORAGE_KEY = "newwork-theme";

export function getStoredTheme(): Theme | null {
  const value = localStorage.getItem(STORAGE_KEY);
  return value === "light" || value === "dark" ? value : null;
}

export function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function initTheme(): Theme {
  const theme = getStoredTheme() ?? systemTheme();
  applyTheme(theme);
  return theme;
}

export function setTheme(theme: Theme): void {
  localStorage.setItem(STORAGE_KEY, theme);
  applyTheme(theme);
}
