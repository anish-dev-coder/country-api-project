import React, { useContext } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../hooks/useTheme";
const Header = () => {
  const [isDark, setIsDark] = useTheme();

  return (
    <>
      <header className={`header ${isDark ? "dark" : ""}`}>
        <a href="/" className="logo">
          Countries
        </a>
        <div
          className="icon"
          onClick={() => {
            setIsDark(!isDark);
            localStorage.setItem("isDark", !isDark);
          }}
        >
          {isDark ? <FaSun id="icon" /> : <FaMoon id="icon" />}
          <label for="icon" id="text">
            {isDark ? "light" : "dark"} Mode
          </label>
        </div>
      </header>
    </>
  );
};

export default Header;
