import { useEffect, useState } from "react";
import HudSwitch from "@/components/HudSwitch";

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleDarkMode = () => {
    document.body.style.transition = "color 0.1s, background-color 0.3s";
    const next = !darkMode;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDarkMode(next);
  };

  return (
    <HudSwitch
      label="MODE"
      options={["LT", "DK"]}
      activeIndex={darkMode ? 1 : 0}
      onToggle={toggleDarkMode}
      ariaLabel={darkMode ? "Activar modo claro" : "Activar modo oscuro"}
      checked={darkMode}
    />
  );
};

export default DarkModeToggle;
