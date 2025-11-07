import React, { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Nav() {
  const { isDark, setIsDark } = useContext(ThemeContext);
  const hnadleThemeChange = () => {
    sessionStorage.setItem("theme", JSON.stringify(!isDark));
    // localStorage.setItem("theme", JSON.stringify(!isDark));
    setIsDark(!isDark);
  };
  useEffect(() => {
    const cachedTheme = sessionStorage.getItem("theme");
    // const cachedTheme = localStorage.getItem("theme");
    setIsDark(JSON.parse(cachedTheme));
  });
  return (
    <div
      style={{
        background: isDark ? "black" : "white",
        color: isDark ? "white" : "black",
      }}
    >
      <ul>
        <li>home</li>
        <li>home</li>
        <li>home</li>
        <li>
          <button onClick={hnadleThemeChange} className="p-2 bg-blue-400">
            {isDark ? "Ligth" : "Dark"}
          </button>
        </li>
      </ul>
    </div>
  );
}
