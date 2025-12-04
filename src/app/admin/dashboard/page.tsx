'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './dashboard.module.css';

export default function AdminDashboardPage() {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        const adminAuth = localStorage.getItem('adminAuth');
        if (adminAuth !== 'true') {
            router.push('/admin');
        } else {
            setIsAuthorized(true);
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('adminAuth');
        router.push('/admin');
    };

    if (!isAuthorized) {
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
                    <div className={styles.header}>
                        <h1 className={styles.title}>
                            Admin <span className={styles.gradient}>Dashboard</span>
                        </h1>
                        <button onClick={handleLogout} className={styles.logoutBtn}>
                            Logout
                        </button>
                    </div>

                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <div className={styles.statIcon}>👥</div>
                            <div className={styles.statInfo}>
                                <h3 className={styles.statLabel}>Total Users</h3>
                                <p className={styles.statValue}>0</p>
                            </div>
                        </div>

                        <div className={styles.statCard}>
                            <div className={styles.statIcon}>💰</div>
                            <div className={styles.statInfo}>
                                <h3 className={styles.statLabel}>Total Donations</h3>
                                <p className={styles.statValue}>$0</p>
                            </div>
                        </div>

                        <div className={styles.statCard}>
                            <div className={styles.statIcon}>📊</div>
                            <div className={styles.statInfo}>
                                <h3 className={styles.statLabel}>Active Subscribers</h3>
                                <p className={styles.statValue}>0</p>
                            </div>
                        </div>

                        <div className={styles.statCard}>
                            <div className={styles.statIcon}>📈</div>
                            <div className={styles.statInfo}>
                                <h3 className={styles.statLabel}>Monthly Revenue</h3>
                                <p className={styles.statValue}>$0</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Quick Actions</h2>
                        <div className={styles.actionsGrid}>
                            <button className={styles.actionCard}>
                                <span className={styles.actionIcon}>👤</span>
                                <span>Manage Users</span>
                            </button>
                            <button className={styles.actionCard}>
                                <span className={styles.actionIcon}>💳</span>
                                <span>View Payments</span>
                            </button>
                            <button className={styles.actionCard}>
                                <span className={styles.actionIcon}>📝</span>
                                <span>Content Management</span>
                            </button>
                            <button className={styles.actionCard}>
                                <span className={styles.actionIcon}>⚙️</span>
                                <span>Settings</span>
                            </button>
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Recent Activity</h2>
                        <div className={styles.activityCard}>
                            <p className={styles.emptyState}>No recent activity to display</p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
