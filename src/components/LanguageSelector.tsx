'use client';

import { useState, useRef, useEffect } from 'react';
import { languages, useLanguage } from '@/lib/LanguageContext';
import styles from './LanguageSelector.module.css';

export default function LanguageSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const { language, setLanguage } = useLanguage();
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentLang = languages.find(lang => lang.code === language) || languages[0];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className={styles.languageSelector} ref={dropdownRef}>
            <button
                className={styles.trigger}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Select language"
            >
                <span className={styles.flag}>{currentLang.flag}</span>
                <span className={styles.currentLang}>{currentLang.code.toUpperCase()}</span>
                <span className={styles.arrow}>▼</span>
            </button>

            {isOpen && (
                <div className={styles.dropdown}>
                    <div className={styles.scrollContainer}>
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                className={`${styles.option} ${lang.code === language ? styles.active : ''}`}
                                onClick={() => {
                                    setLanguage(lang.code);
                                    setIsOpen(false);
                                }}
                            >
                                <span className={styles.flag}>{lang.flag}</span>
                                <span className={styles.langName}>{lang.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
