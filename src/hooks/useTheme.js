import { useCallback, useEffect, useState } from "react";

// Reads/writes the `.dark` class on <html>, kept in sync with localStorage.
// index.html applies the initial class before paint to avoid a flash.
export default function useTheme() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);

  return { isDark, toggleTheme };
}
