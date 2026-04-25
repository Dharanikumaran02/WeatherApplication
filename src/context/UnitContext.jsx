import { createContext, useContext, useState } from "react";

const UnitContext = createContext();

export function UnitProvider({ children }) {
  const [unit, setUnit] = useState("C");

  // 🌗 NEW THEME STATE
  const [theme, setTheme] = useState("sky");

  const convert = (c) =>
    unit === "C" ? c : Math.round(c * 1.8 + 32);

  const toggleUnit = () =>
    setUnit((u) => (u === "C" ? "F" : "C"));

  // 🌗 theme toggle
  const toggleTheme = () =>
    setTheme((t) =>
      t === "sky" ? "dark" : t === "dark" ? "light" : "sky"
    );

  return (
    <UnitContext.Provider
      value={{
        unit,
        convert,
        toggleUnit,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </UnitContext.Provider>
  );
}

export const useUnit = () => useContext(UnitContext);