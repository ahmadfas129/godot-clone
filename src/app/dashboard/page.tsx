'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './dashboard.module.css';

interface User {
    id: number;
    email: string;
    name: string;
}

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => {
                if (!res.ok) {
                    router.push('/login');
                    return null;
                }
                return res.json();
            })
            .then(data => {
                if (data?.user) {
                    setUser(data.user);
                }
                setIsLoading(false);
            })
            .catch(() => {
                router.push('/login');
            });
    }, [router]);

    if (isLoading) {
        return (
            <>
                <Header />
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.dashboard}>
                <div className={styles.container}>
                    <div className={styles.hero}>
                        <h1 className={styles.title}>
                            Welcome back, <span className={styles.gradient}>{user?.name}!</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Start building your next amazing game with Godot Engine
                        </p>
                    </div>

                    <div className={styles.grid}>
                        <div className={styles.card}>
                            <div className={styles.cardIcon}>📊</div>
                            <h3 className={styles.cardTitle}>Projects</h3>
                            <p className={styles.cardValue}>0</p>
                            <p className={styles.cardDescription}>Create your first project</p>
                        </div>

                        <div className={styles.card}>
                            <div className={styles.cardIcon}>📚</div>
                            <h3 className={styles.cardTitle}>Tutorials</h3>
                            <p className={styles.cardValue}>12+</p>
                            <p className={styles.cardDescription}>Learn from our guides</p>
                        </div>

                        <div className={styles.card}>
                            <div className={styles.cardIcon}>👥</div>
                            <h3 className={styles.cardTitle}>Community</h3>
                            <p className={styles.cardValue}>Active</p>
                            <p className={styles.cardDescription}>Join discussions</p>
                        </div>

                        <div className={styles.card}>
                            <div className={styles.cardIcon}>⚙️</div>
                            <h3 className={styles.cardTitle}>Settings</h3>
                            <p className={styles.cardValue}>Profile</p>
                            <p className={styles.cardDescription}>Manage your account</p>
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Quick Actions</h2>
                        <div className={styles.actions}>
                            <button className={styles.actionBtn}>
                                <span className={styles.actionIcon}>➕</span>
                                Create New Project
                            </button>
                            <button className={styles.actionBtn}>
                                <span className={styles.actionIcon}>📖</span>
                                Browse Documentation
                            </button>
                            <button className={styles.actionBtn}>
                                <span className={styles.actionIcon}>💬</span>
                                Join Community
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
