import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language } from '../src/constants/translations';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    availableLanguages: { code: Language; label: string }[];
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const availableLanguages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'ca', label: 'Català' }
];

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>('es'); // Default to Spanish for this market? Or EN? keeping ES as it matches the imported branding "La Reforma..."

    useEffect(() => {
        const browserLang = navigator.language.split('-')[0] as Language;
        if (availableLanguages.some(l => l.code === browserLang)) {
            setLanguage(browserLang);
        }
    }, []);

    const t = (key: string) => {
        const langData = translations[language] || translations['en'];
        return (langData as any)[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, availableLanguages, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
    return context;
};

// Deprecated AIContent for backward compatibility if needed, but we should use t()
export const AIContent: React.FC<{ children: string; className?: string }> = ({ children, className }) => {
    // Basic passthrough or use t() if children matches a key (unlikely if strictly used for text)
    // For now, render children to avoid breaking existing usage, 
    // but we will update Navbar to use t() directly.
    return <span className={className}>{children}</span>;
};