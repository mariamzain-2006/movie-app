import React from "react";
import { useThemeStore } from "../stor/useThemeStore";
import { Link } from "react-router";

const Header = () => {
  const theme = useThemeStore((s) => s.theme);
  const toggletheme = useThemeStore((s) => s.toggletheme);
  return (
    <header className="flex justify-between p-4 bg-gray-100 dark:bg-gray-800">
      <nav className="flex gap-5">
        <Link to="/">Home</Link>
        <Link to="/Movie">MovieDetails</Link>
      </nav>
      <button onClick={toggletheme}>
        {theme === "light" ? "🌙dark" : " ☀️light"}
      </button>
    </header>
  );
};

export default Header;
