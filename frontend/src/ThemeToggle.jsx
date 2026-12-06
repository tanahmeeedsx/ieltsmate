
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("ieltsmate-theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("ieltsmate-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((current) => !current)}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      title={`Switch to ${dark ? "light" : "dark"} mode`}
      className="fixed bottom-5 left-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--accent)] shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl lg:bottom-6 lg:left-auto lg:right-6"
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}

