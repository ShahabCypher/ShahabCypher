import { createContext, useContext } from "react";

// Lives here, not in ThemeContext.jsx, so that file only exports a component (fast refresh)
export const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
