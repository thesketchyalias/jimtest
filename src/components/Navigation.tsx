import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from 'figma:asset/eb857769767172adc492be97d6cd7dbfaa747dd3.png';

interface NavigationProps {
  onNavigate?: (page: 'home' | 'portfolio' | 'case-studies') => void;
  currentPage?: 'home' | 'portfolio' | 'case-studies';
}

export function Navigation({ onNavigate, currentPage = 'home' }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    if (currentPage !== 'home' && onNavigate) {
      onNavigate('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  const navigateToPortfolio = () => {
    if (onNavigate) {
      onNavigate('portfolio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navigateToCaseStudies = () => {
    if (onNavigate) {
      onNavigate('case-studies');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navigateToHome = () => {
    if (onNavigate) {
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-primary-black)] border-b border-[var(--color-neutral-800)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img 
              src={logo} 
              alt="J Infinite Media Productions" 
              className="h-20 w-auto"
              style={{ clipPath: 'inset(32% 0 32% 0)' }}
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={navigateToHome}
              className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              Home
            </button>
            <button
              onClick={navigateToPortfolio}
              className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              Portfolio
            </button>
            <button
              onClick={navigateToCaseStudies}
              className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              Case Studies
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[var(--color-primary-orange)] text-[var(--color-white)] px-6 py-2 rounded-md hover:bg-[var(--color-primary-orange-dark)] transition-colors uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[var(--color-white)] p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[var(--color-neutral-800)]">
            <div className="flex flex-col gap-4">
              <button
                onClick={navigateToHome}
                className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors text-left uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                Home
              </button>
              <button
                onClick={navigateToPortfolio}
                className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors text-left uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                Portfolio
              </button>
              <button
                onClick={navigateToCaseStudies}
                className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors text-left uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                Case Studies
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors text-left uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors text-left uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-[var(--color-primary-orange)] text-[var(--color-white)] px-6 py-2 rounded-md hover:bg-[var(--color-primary-orange-dark)] transition-colors text-left uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}