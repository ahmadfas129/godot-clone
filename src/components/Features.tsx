import styles from './Features.module.css';

const features = [
    {
        title: 'Innovative Design',
        description: "Godot's Node and Scene system gives you both power and flexibility to create anything.",
        icon: '🎨',
    },
    {
        title: 'Multiple Languages',
        description: 'Use GDScript, C#, C++, or bring your own using GDExtension.',
        icon: '💻',
    },
    {
        title: 'Dedicated 2D Engine',
        description: 'Make crisp and performant 2D games with real 2D pixel coordinates.',
        icon: '🎮',
    },
    {
        title: 'Powerful 3D',
        description: 'Build, animate, and render your 3D worlds and characters with ease.',
        icon: '🌐',
    },
    {
        title: 'Cross-Platform',
        description: 'Deploy on desktop, mobile, and web. Even supports consoles.',
        icon: '📱',
    },
    {
        title: 'Open Source',
        description: 'Truly open development where everyone benefits from contributions.',
        icon: '🔓',
    },
];

export default function Features() {
    return (
        <section className={styles.features} id="features">
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        A different way to <span className={styles.gradient}>make games</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Godot provides a huge set of common tools, so you can just focus on making your game.
                    </p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.icon}>{feature.icon}</div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
