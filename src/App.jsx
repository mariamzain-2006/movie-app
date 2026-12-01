import { useEffect } from "react";
import { useThemeStore } from "./stor/useThemeStore";
import Header from "./comonents/Header";
import Movie from "./comonents/Movie";
import { Routes, Route } from "react-router";
import Home from "./comonents/Home";
function App() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/Movie/:id" element={<Movie />}></Route>
      </Routes>
    </div>
  );
}

export default App;
