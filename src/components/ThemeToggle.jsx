import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const theme = useTheme();
  const toggle = () => setTheme(theme === "dark" ? "light" : "dark");

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-brand-100 text-brand transition hover:bg-brand-50"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
