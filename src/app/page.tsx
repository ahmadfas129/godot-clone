import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import News from '@/components/News';
import Community from '@/components/Community';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <News />
        <Community />
      </main>
      <Footer />
    </>
  );
}
