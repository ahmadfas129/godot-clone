import styles from './News.module.css';

const newsItems = [
    {
        title: 'Godot 4.5 Released',
        date: 'November 2025',
        description: 'Major performance improvements and new rendering features.',
    },
    {
        title: 'Android XR Support',
        date: 'November 2025',
        description: 'Godot and W4 Games support Android XR from day one.',
    },
    {
        title: 'Dev Snapshot 4.6',
        date: 'November 2025',
        description: 'New development snapshot with experimental features.',
    },
];

export default function News() {
    return (
        <section className={styles.news} id="news">
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        Latest <span className={styles.gradient}>News</span>
                    </h2>
                </div>

                <div className={styles.grid}>
                    {newsItems.map((item, index) => (
                        <article key={index} className={styles.card}>
                            <div className={styles.date}>{item.date}</div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDescription}>{item.description}</p>
                            <a href="#" className={styles.readMore}>
                                Read more →
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
