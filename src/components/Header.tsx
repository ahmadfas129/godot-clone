'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import LanguageSelector from './LanguageSelector';
import styles from './Header.module.css';

interface User {
    id: number;
    email: string;
    name: string;
}

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                if (data?.user) {
                    setUser(data.user);
                }
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        setUser(null);
        window.location.href = '/';
    };

    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <div className={styles.container}>
                    <Link href="/" className={styles.logo}>
                        <img
                            src="/opengameng.jpg"
                            alt="Open Gameng logo"
                            className={styles.logoImage}
                        />
                    </Link>

                    <button
                        className={styles.mobileMenuBtn}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
                        <Link href="/features" className={styles.navLink}>Features</Link>
                        <Link href="/download" className={styles.navLink}>Download</Link>
                        <Link href="/#news" className={styles.navLink}>News</Link>
                        <Link href="/#community" className={styles.navLink}>Community</Link>
                        <Link href="/donate" className={styles.navLink}>
                            <span className={styles.donateIcon}>❤️</span> Donate
                        </Link>
                        <Link href="/admin" className={styles.navLink}>
                            🔐 Admin
                        </Link>

                        <div className={styles.rightSection}>
                            <LanguageSelector />

                            {!isLoading && (
                                <>
                                    {user ? (
                                        <div className={styles.userMenu}>
                                            <Link href="/dashboard" className={styles.navLink}>
                                                Dashboard
                                            </Link>
                                            <span className={styles.userName}>{user.name}</span>
                                            <button onClick={handleLogout} className={styles.logoutBtn}>
                                                Logout
                                            </button>
                                        </div>
                                    ) : (
                                        <div className={styles.authButtons}>
                                            <Link href="/login" className={styles.loginBtn}>
                                                Login
                                            </Link>
                                            <Link href="/signup" className={styles.signupBtn}>
                                                Sign Up
                                            </Link>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
