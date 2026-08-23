import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "smartcity-theme";

// "system" is the default so a first-time visitor gets whatever their OS
// already asked for. Toggling writes an explicit light/dark, which then
// wins over the OS until they clear it.
const PREFERENCES = ["system", "light", "dark"];

function readStoredPreference() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return PREFERENCES.includes(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

// jsdom (and very old browsers) have no matchMedia, so every call site is
// guarded rather than assuming the API exists.
function prefersDark() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

const ThemeContext = createContext({
  theme: "light",
  preference: "system",
  setPreference: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(readStoredPreference);
  const [systemTheme, setSystemTheme] = useState(() =>
    prefersDark() ? "dark" : "light"
  );

  const theme = preference === "system" ? systemTheme : preference;

  // Keep following the OS while the visitor has not made a choice of
  // their own. Without this, a system switch mid-session is ignored.
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => setSystemTheme(event.matches ? "dark" : "light");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    // The browser chrome (mobile address bar) reads this, and the static
    // tags in index.html only know about the OS preference — not an
    // explicit override.
    const meta = document.querySelector('meta[name="theme-color"]:not([media])');
    const color = theme === "dark" ? "#0a0918" : "#f6f6fb";
    if (meta) {
      meta.setAttribute("content", color);
    } else {
      const tag = document.createElement("meta");
      tag.name = "theme-color";
      tag.content = color;
      document.head.appendChild(tag);
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Private mode — the choice simply won't persist.
    }
  }, [preference]);

  const toggleTheme = useCallback(() => {
    setPreference(theme === "dark" ? "light" : "dark");
  }, [theme]);

  const value = useMemo(
    () => ({ theme, preference, setPreference, toggleTheme }),
    [theme, preference, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
