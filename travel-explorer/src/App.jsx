import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

function App() {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });


  useEffect(() => {

    if(darkMode){
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme","dark");
    }
    else{
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme","light");
    }

  },[darkMode]);


  return(
    <>
      <Navbar 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main>
        <AppRoutes/>
      </main>

    </>
  )
}

export default App;