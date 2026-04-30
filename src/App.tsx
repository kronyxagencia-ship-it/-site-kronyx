import Header from './components/Header';
import Hero from './components/Hero';
import FeaturesGrid from './components/FeaturesGrid';
import FeatureAgents from './components/FeatureAgents';
import FeatureDisparos from './components/FeatureDisparos';
import FeatureCRM from './components/FeatureCRM';
import FeatureConversas from './components/FeatureConversas';
import FeatureAgendamentos from './components/FeatureAgendamentos';
import FeatureCampanhas from './components/FeatureCampanhas';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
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

export default App;
