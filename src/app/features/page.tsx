import Header from '@/components/Header';
import Features from '@/components/Features';
import Footer from '@/components/Footer';

export default function FeaturesPage() {
    return (
        <>
            <Header />
            <main style={{ minHeight: 'calc(100vh - 160px)' }}>
                <Features />
            </main>
            <Footer />
        </>
    );
}
