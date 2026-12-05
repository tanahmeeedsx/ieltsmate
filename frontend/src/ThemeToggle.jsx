
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("ieltsmate-theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", dark);
    localStorage.setItem("ieltsmate-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((current) => !current)}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      title={`Switch to ${dark ? "light" : "dark"} mode`}
      className="fixed bottom-5 left-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E8DF] bg-white text-[#101C25] shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#192A35] dark:text-mint lg:bottom-6 lg:left-auto lg:right-6"
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}

