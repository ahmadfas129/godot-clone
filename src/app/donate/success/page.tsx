import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './success.module.css';

export default function DonateSuccessPage() {
    return (
        <>
            <Header />
            <main className={styles.successPage}>
                <div className={styles.container}>
                    <div className={styles.card}>
                        <div className={styles.icon}>✅</div>
                        <h1 className={styles.title}>Thank You!</h1>
                        <p className={styles.message}>
                            Your generous donation has been received. You're now supporting the future of open-source game development!
                        </p>
                        <p className={styles.submessage}>
                            A confirmation email has been sent to your inbox.
                        </p>
                        <div className={styles.actions}>
                            <Link href="/" className={styles.homeBtn}>
                                Return Home
                            </Link>
                            <Link href="/dashboard" className={styles.dashboardBtn}>
                                Go to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
