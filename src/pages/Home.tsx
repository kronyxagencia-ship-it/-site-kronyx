import { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturesGrid from '../components/FeaturesGrid';
import FeaturesCarousel from '../components/FeaturesCarousel';
import NicheUseCases from '../components/NicheUseCases';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturesGrid />
        <FeaturesCarousel />
        <NicheUseCases />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default Home;
