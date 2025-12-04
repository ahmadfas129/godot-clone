import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <h1 className={styles.title}>
                    Your free, open‑source <span className={styles.gradient}>game engine.</span>
                </h1>
                <p className={styles.subtitle}>
                    Develop your 2D & 3D games, cross-platform projects, or even XR ideas with Opengameng!
                </p>
                <div className={styles.cta}>
                    <Link href="/download" className={styles.primaryBtn}>
                        Get Started
                    </Link>
                    <Link href="/#features" className={styles.secondaryBtn}>
                        Explore Features
                    </Link>
                </div>
                <div className={styles.visualWrapper}>
                    <div className={styles.visual}>
                        <div className={styles.floatingCard1}></div>
                        <div className={styles.floatingCard2}></div>
                        <div className={styles.floatingCard3}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
