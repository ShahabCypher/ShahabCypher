import { useEffect, useState } from "react";

import { ThemeContext } from "hooks/useTheme";

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext value={{ isDark: theme === "dark", toggleTheme }}>
      {children}
    </ThemeContext>
  );
};

export default ThemeProvider;
