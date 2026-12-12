import { useCallback, useSyncExternalStore } from "react";

enum ThemeKeys {
  DARK = "dark",
  LIGHT = "light",
}

const STORAGE_KEY = "theme";

// The value is stored as JSON, as the former use-local-storage package wrote it, so a saved choice survives.
const readStoredTheme = (): ThemeKeys | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw);
    return value === ThemeKeys.DARK || value === ThemeKeys.LIGHT ? value : null;
  } catch {
    return null;
  }
};

// One store for every component that reads the theme (the shell sets data-theme, the header switches it).
let current: ThemeKeys =
  readStoredTheme() ??
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? ThemeKeys.DARK
    : ThemeKeys.LIGHT);
const listeners = new Set<() => void>();

const setTheme = (next: ThemeKeys) => {
  if (next === current) return;
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage can be unavailable (private mode, quota): the theme still applies for the session
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  // another tab's choice follows here
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    const stored = readStoredTheme();
    if (stored && stored !== current) {
      current = stored;
      listeners.forEach((fn) => fn());
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
};

const getSnapshot = () => current;

export const useTheme = () => {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const isLight = theme === ThemeKeys.LIGHT;
  const switchTheme = useCallback(() => {
    setTheme(current === ThemeKeys.LIGHT ? ThemeKeys.DARK : ThemeKeys.LIGHT);
  }, []);

  return { theme, isLight, switchTheme };
};
