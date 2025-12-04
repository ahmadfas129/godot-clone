import styles from './Community.module.css';

export default function Community() {
    return (
        <section className={styles.community} id="community">
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Join the <span className={styles.gradient}>Community</span>
                </h2>
                <p className={styles.subtitle}>
                    Opengameng is made by thousands of contributors from all around the world.
                </p>

                <div className={styles.grid}>
                    <div className={styles.card}>
                        <div className={styles.icon}>💻</div>
                        <h3>Code</h3>
                        <p>Contribute to the engine's development on GitHub</p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.icon}>📝</div>
                        <h3>Document</h3>
                        <p>Update the API reference, write guides, or submit corrections</p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.icon}>🐛</div>
                        <h3>Report</h3>
                        <p>Found a problem? Report it so developers can track it down</p>
                    </div>
                </div>

                <div className={styles.ctaSection}>
                    <p className={styles.ctaText}>
                        You don't need to be a developer to help Opengameng.
                    </p>
                    <a href="/donate" className={styles.donateBtn}>
                        Support Development
                    </a>
                </div>
            </div>
        </section>
    );
}
