import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './download.module.css';

export default function DownloadPage() {
    return (
        <>
            <Header />
            <main className={styles.downloadPage}>
                <div className={styles.hero}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>
                            Download <span className={styles.gradient}>Opengameng</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Get the latest version of Opengameng for your platform
                        </p>
                    </div>
                </div>

                <div className={styles.container}>
                    <div className={styles.platformGrid}>
                        <div className={styles.platformCard}>
                            <div className={styles.platformIcon}>🪟</div>
                            <h3 className={styles.platformName}>Windows</h3>
                            <p className={styles.platformDescription}>
                                Windows 10/11 (64-bit)
                            </p>
                            <button className={styles.downloadBtn}>
                                Download for Windows
                            </button>
                        </div>

                        <div className={styles.platformCard}>
                            <div className={styles.platformIcon}>🍎</div>
                            <h3 className={styles.platformName}>macOS</h3>
                            <p className={styles.platformDescription}>
                                macOS 10.15+ (Intel & Apple Silicon)
                            </p>
                            <button className={styles.downloadBtn}>
                                Download for macOS
                            </button>
                        </div>

                        <div className={styles.platformCard}>
                            <div className={styles.platformIcon}>🐧</div>
                            <h3 className={styles.platformName}>Linux</h3>
                            <p className={styles.platformDescription}>
                                Ubuntu, Debian, Fedora, and more
                            </p>
                            <button className={styles.downloadBtn}>
                                Download for Linux
                            </button>
                        </div>
                    </div>

                    <div className={styles.infoSection}>
                        <h2 className={styles.sectionTitle}>System Requirements</h2>
                        <div className={styles.requirementsGrid}>
                            <div className={styles.requirementCard}>
                                <h4>Minimum</h4>
                                <ul>
                                    <li>OS: Windows 10, macOS 10.15, or Linux</li>
                                    <li>Processor: x86_64 CPU</li>
                                    <li>Memory: 4 GB RAM</li>
                                    <li>Graphics: OpenGL 3.3 compatible</li>
                                    <li>Storage: 500 MB available space</li>
                                </ul>
                            </div>

                            <div className={styles.requirementCard}>
                                <h4>Recommended</h4>
                                <ul>
                                    <li>OS: Latest version</li>
                                    <li>Processor: Multi-core x86_64 CPU</li>
                                    <li>Memory: 8 GB RAM</li>
                                    <li>Graphics: Dedicated GPU with Vulkan support</li>
                                    <li>Storage: 1 GB available space</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
