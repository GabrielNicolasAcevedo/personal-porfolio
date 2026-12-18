"use client";

import { createContext, useContext, useEffect, useState } from "react";

import en from "@/locales/en";
import es from "@/locales/es";

const translations = { en, es };

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
    
    const [language, setLanguage] = useState("en");

    // Restore the visitor's saved language
    useEffect(() => {
        const savedLanguage = localStorage.getItem("language");

        if (savedLanguage === "en" || savedLanguage === "es") {
            setLanguage(savedLanguage);
        }
    }, []);

    // Update the browser's document language
    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const toggleLanguage = () => {
        const nextLanguage = language === "en" ? "es" : "en";

        setLanguage(nextLanguage);
        localStorage.setItem("language", nextLanguage);
    };

    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error("useLanguage must be used within LanguageProvider");
    }

    return context;
};