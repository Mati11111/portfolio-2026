import { useState } from "react";
import HudSwitch from "@/components/HudSwitch";

const LanguageToggle = () => {
  const isEnglish =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/en");
  const [languageChanging, setLanguageChanging] = useState(false);

  const toggleLanguage = () => {
    if (languageChanging) return;
    setLanguageChanging(true);

    setTimeout(() => {
      const currentPath = window.location.pathname;
      const newPath = isEnglish
        ? currentPath.replace(/^\/en/, "") || "/es"
        : `/en${currentPath === "/es" ? "" : currentPath}`;
      localStorage.setItem("savedLang", isEnglish ? "es" : "en");
      window.location.href = newPath;
    }, 300);
  };

  return (
    <HudSwitch
      label="LANG"
      options={["ES", "EN"]}
      activeIndex={isEnglish ? 1 : 0}
      onToggle={toggleLanguage}
      ariaLabel="Cambiar idioma / Switch language"
      busy={languageChanging}
    />
  );
};

export default LanguageToggle;
