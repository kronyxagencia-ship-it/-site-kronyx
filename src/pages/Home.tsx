import { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturesGrid from '../components/FeaturesGrid';
import FeatureAgents from '../components/FeatureAgents';
import FeatureDisparos from '../components/FeatureDisparos';
import FeatureCRM from '../components/FeatureCRM';
import FeatureConversas from '../components/FeatureConversas';
import FeatureAgendamentos from '../components/FeatureAgendamentos';
import FeatureCampanhas from '../components/FeatureCampanhas';
import Pricing from '../components/Pricing';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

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
        <FeatureAgents />
        <FeatureDisparos />
        <FeatureCRM />
        <FeatureConversas />
        <FeatureAgendamentos />
        <FeatureCampanhas />
        <CTA />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default Home;
