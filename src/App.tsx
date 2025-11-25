import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { InstagramFeed } from './components/InstagramFeed';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PortfolioPage } from './pages/PortfolioPage';
import { CaseStudies } from './components/CaseStudies';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'portfolio' | 'case-studies'>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavigation = (page: 'home' | 'portfolio' | 'case-studies') => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="relative min-h-screen">
      {/* Fixed Navigation */}
      <Navigation onNavigate={handleNavigation} currentPage={currentPage} />
      
      {/* Home Page */}
      <div 
        className={`min-h-screen transition-opacity duration-500 ${
          currentPage === 'portfolio' || currentPage === 'case-studies'
            ? 'hidden' 
            : 'block'
        }`}
      >
        <main>
          <Hero />
          <Services />
          <About />
          <InstagramFeed />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Portfolio Page */}
      {currentPage === 'portfolio' && (
        <div className="min-h-screen">
          <PortfolioPage onBack={() => handleNavigation('home')} />
          <Footer />
        </div>
      )}

      {/* Case Studies Page */}
      {currentPage === 'case-studies' && (
        <div className="min-h-screen">
          <CaseStudies onBack={() => handleNavigation('home')} />
          <Footer />
        </div>
      )}
    </div>
  );
}