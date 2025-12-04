'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './donate.module.css';

const pricingTiers = [
    {
        name: 'Supporter',
        price: 10,
        description: 'Help us keep the lights on',
        features: [
            '❤️ Bronze supporter badge',
            '📧 Monthly newsletter',
            '🙏 Our eternal gratitude',
        ],
    },
    {
        name: 'Enthusiast',
        price: 25,
        description: 'Support active development',
        features: [
            '💎 Silver supporter badge',
            '📧 Monthly newsletter',
            '👥 Access to supporter Discord',
            '🎨 Exclusive wallpapers',
        ],
        popular: true,
    },
    {
        name: 'Champion',
        price: 50,
        description: 'Become a project champion',
        features: [
            '🏆 Gold supporter badge',
            '📧 Monthly newsletter',
            '👥 Access to supporter Discord',
            '🎨 Exclusive wallpapers & assets',
            '📝 Name in credits',
        ],
    },
    {
        name: 'Patron',
        price: 100,
        description: 'Maximum impact supporter',
        features: [
            '💫 Platinum supporter badge',
            '📧 Monthly newsletter',
            '👥 Priority Discord support',
            '🎨 All exclusive content',
            '📝 Prominent name in credits',
            '🎯 Vote on roadmap priorities',
        ],
    },
];

export default function DonatePage() {
    const [customAmount, setCustomAmount] = useState('');
    const [loading, setLoading] = useState<string | null>(null);

    const handleSubscription = async (tierName: string, amount: number) => {
        setLoading(tierName);
        try {
            const response = await fetch('/api/stripe/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tierName, amount }),
            });

            const data = await response.json();

            if (data.error) {
                alert(data.error);
                setLoading(null);
                return;
            }

            if (data.url) {
                window.location.href = data.url;
            } else {
                alert('Failed to create checkout session');
                setLoading(null);
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Failed to process payment. Please try again.');
            setLoading(null);
        }
    };

    const handleCustomDonation = async () => {
        const amount = parseFloat(customAmount);
        if (!amount || amount < 5) {
            alert('Minimum donation amount is $5');
            return;
        }

        setLoading('custom');
        try {
            const response = await fetch('/api/stripe/donate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount }),
            });

            const data = await response.json();

            if (data.error) {
                alert(data.error);
                setLoading(null);
                return;
            }

            if (data.url) {
                window.location.href = data.url;
            } else {
                alert('Failed to create checkout session');
                setLoading(null);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to process donation. Please try again.');
            setLoading(null);
        }
    };

    return (
        <>
            <Header />
            <main className={styles.donatePage}>
                <div className={styles.hero}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>
                            Support <span className={styles.gradient}>Opengameng</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Help us build the future of open-source game development
                        </p>
                        <p className={styles.description}>
                            Opengameng is completely free and open-source. Your donations directly support the
                            development team and help us make the engine better for everyone.
                        </p>
                    </div>
                </div>

                <div className={styles.container}>
                    <div className={styles.pricingGrid}>
                        {pricingTiers.map((tier, index) => (
                            <div
                                key={index}
                                className={`${styles.pricingCard} ${tier.popular ? styles.popular : ''}`}
                            >
                                {tier.popular && <div className={styles.popularBadge}>Most Popular</div>}
                                <h3 className={styles.tierName}>{tier.name}</h3>
                                <div className={styles.price}>
                                    <span className={styles.currency}>$</span>
                                    <span className={styles.amount}>{tier.price}</span>
                                    <span className={styles.period}>/month</span>
                                </div>
                                <p className={styles.tierDescription}>{tier.description}</p>
                                <ul className={styles.features}>
                                    {tier.features.map((feature, idx) => (
                                        <li key={idx} className={styles.feature}>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    className={styles.donateButton}
                                    onClick={() => handleSubscription(tier.name, tier.price)}
                                    disabled={loading === tier.name}
                                >
                                    {loading === tier.name ? 'Processing...' : `Become a ${tier.name}`}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className={styles.customSection}>
                        <h2 className={styles.customTitle}>Custom Donation</h2>
                        <p className={styles.customDescription}>
                            Prefer a one-time donation or different amount?
                        </p>
                        <div className={styles.customForm}>
                            <input
                                type="number"
                                className={styles.customInput}
                                placeholder="Enter amount ($)"
                                min="5"
                                value={customAmount}
                                onChange={(e) => setCustomAmount(e.target.value)}
                            />
                            <button
                                className={styles.customButton}
                                onClick={handleCustomDonation}
                                disabled={loading === 'custom'}
                            >
                                {loading === 'custom' ? 'Processing...' : 'Donate Now'}
                            </button>
                        </div>
                    </div>

                    <div className={styles.impactSection}>
                        <h2 className={styles.impactTitle}>Your Impact</h2>
                        <div className={styles.impactGrid}>
                            <div className={styles.impactCard}>
                                <div className={styles.impactIcon}>💻</div>
                                <h4>Fund Development</h4>
                                <p>Support core developers working full-time on Opengameng</p>
                            </div>
                            <div className={styles.impactCard}>
                                <div className={styles.impactIcon}>🌍</div>
                                <h4>Grow Community</h4>
                                <p>Help organize events, meetups, and educational content</p>
                            </div>
                            <div className={styles.impactCard}>
                                <div className={styles.impactIcon}>🚀</div>
                                <h4>Accelerate Features</h4>
                                <p>Fast-track new features and improvements</p>
                            </div>
                            <div className={styles.impactCard}>
                                <div className={styles.impactIcon}>🛠️</div>
                                <h4>Maintain Infrastructure</h4>
                                <p>Keep servers, CI/CD, and tools running smoothly</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
