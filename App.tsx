
import React, { useState, useEffect } from 'react';
import { 
  Header, 
  Hero, 
  ImpactMap, 
  KnowledgeOffering, 
  MethodologySteps, 
  OrganizationSupport, 
  CTASection, 
  Footer,
  StickyBanner 
} from './components/Sections';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header scrolled={scrolled} />
      <main>
        <Hero />
        <ImpactMap />
        <KnowledgeOffering />
        <MethodologySteps />
        <OrganizationSupport />
        <CTASection />
      </main>
      <Footer />
      <StickyBanner />
    </div>
  );
};

export default App;
