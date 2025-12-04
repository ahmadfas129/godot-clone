'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
    language: string;
    setLanguage: (lang: string) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
    { code: 'pl', name: 'Polski', flag: '🇵🇱' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
    { code: 'no', name: 'Norsk', flag: '🇳🇴' },
    { code: 'fi', name: 'Suomi', flag: '🇫🇮' },
    { code: 'da', name: 'Dansk', flag: '🇩🇰' },
    { code: 'cs', name: 'Čeština', flag: '🇨🇿' },
];

// Translation dictionary (simplified - in production, use proper i18n library)
const translations: Record<string, Record<string, string>> = {
    en: {
        'nav.features': 'Features',
        'nav.news': 'News',
        'nav.community': 'Community',
        'nav.download': 'Download',
        'nav.donate': 'Donate',
        'nav.login': 'Login',
        'nav.signup': 'Sign Up',
        'hero.title': 'Your free, open‑source game engine.',
        'hero.subtitle': 'Develop your 2D & 3D games, cross-platform projects, or even XR ideas!',
        'hero.getStarted': 'Get Started',
        'hero.exploreFeatures': 'Explore Features',
    },
    es: {
        'nav.features': 'Características',
        'nav.news': 'Noticias',
        'nav.community': 'Comunidad',
        'nav.download': 'Descargar',
        'nav.donate': 'Donar',
        'nav.login': 'Iniciar sesión',
        'nav.signup': 'Registrarse',
        'hero.title': 'Tu motor de juegos gratuito y de código abierto.',
        'hero.subtitle': '¡Desarrolla tus juegos 2D y 3D, proyectos multiplataforma o incluso ideas XR!',
        'hero.getStarted': 'Comenzar',
        'hero.exploreFeatures': 'Explorar características',
    },
    // Add more languages as needed
};

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState('en');

    const t = (key: string): string => {
        return translations[language]?.[key] || translations['en']?.[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
}
