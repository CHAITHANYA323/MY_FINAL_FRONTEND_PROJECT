import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

function App() {
  // 🔹 Load theme from localStorage safely
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  // 🔹 Apply theme changes
  useEffect(() => {
    const body = document.body;

    if (darkMode) {
      body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      {/* Navbar with theme toggle */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Routes */}
      <main>
        <AppRoutes />
      </main>
    </>
  );
}

export default App;