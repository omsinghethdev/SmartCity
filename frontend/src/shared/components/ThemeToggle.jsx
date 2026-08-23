import { useI18n } from "../i18n";
import { useTheme } from "../ThemeContext";

/**
 * Light/dark switch. The icon shows the theme you'd get by pressing it,
 * which is the convention users expect from an action button.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();

  const nextIsDark = theme !== "dark";
  const label = nextIsDark
    ? t("theme.toDark", "Switch to dark theme")
    : t("theme.toLight", "Switch to light theme");

  return (
    <button
      type="button"
      className="icon-toggle"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
    >
      <span aria-hidden="true">{nextIsDark ? "🌙" : "☀️"}</span>
    </button>
  );
}
