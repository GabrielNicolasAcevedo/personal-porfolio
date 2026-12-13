"use client";

import { useLanguage } from "@/components/language/LanguageProvider";

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();

  const nextLanguage = language === "en" ? "es" : "en";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`Switch language to ${nextLanguage === "es" ? "Spanish" : "English"}`}
      className="rounded-full border border-white/20 px-3 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <span className={language === "en" ? "text-accent" : "text-white/50"}>
        EN
      </span>
      <span className="mx-1 text-white/40">/</span>
      <span className={language === "es" ? "text-accent" : "text-white/50"}>
        ES
      </span>
    </button>
  );
};

export default LanguageSwitcher;