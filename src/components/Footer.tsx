import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.columns}>
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Opengameng</h4>
                        <Link href="/#features" className={styles.link}>Features</Link>
                        <Link href="/download" className={styles.link}>Download</Link>
                        <Link href="/#news" className={styles.link}>News</Link>
                        <Link href="/#community" className={styles.link}>Community</Link>
                    </div>

                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Resources</h4>
                        <Link href="/docs" className={styles.link}>Documentation</Link>
                        <Link href="/tutorials" className={styles.link}>Tutorials</Link>
                        <Link href="/showcase" className={styles.link}>Showcase</Link>
                        <Link href="/blog" className={styles.link}>Blog</Link>
                    </div>

                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>About</h4>
                        <p className={styles.description}>
                            Opengameng is a free and open-source game engine released under the MIT license.
                        </p>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © 2025 Opengameng Engine contributors. Licensed under MIT.
                    </p>
                    <div className={styles.social}>
                        <a href="#" className={styles.socialLink}>Twitter</a>
                        <a href="#" className={styles.socialLink}>GitHub</a>
                        <a href="#" className={styles.socialLink}>Discord</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
