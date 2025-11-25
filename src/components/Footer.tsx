import { Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import logo from 'figma:asset/eb857769767172adc492be97d6cd7dbfaa747dd3.png';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[var(--color-neutral-900)] border-t border-[var(--color-neutral-800)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img 
                src={logo} 
                alt="J Infinite Media Productions" 
                className="h-20 w-auto"
                style={{ clipPath: 'inset(32% 0 32% 0)' }}
              />
            </div>
            <p className="text-[var(--color-neutral-400)] mb-4 max-w-md">
              Professional photography services in Phoenix, Arizona. Capturing your story 
              through the lens with passion and expertise.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[var(--color-neutral-800)] rounded-full text-[var(--color-neutral-400)] hover:bg-[var(--color-primary-orange)] hover:text-[var(--color-white)] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[var(--color-neutral-800)] rounded-full text-[var(--color-neutral-400)] hover:bg-[var(--color-primary-orange)] hover:text-[var(--color-white)] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[var(--color-neutral-800)] rounded-full text-[var(--color-neutral-400)] hover:bg-[var(--color-primary-orange)] hover:text-[var(--color-white)] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[var(--color-neutral-800)] rounded-full text-[var(--color-neutral-400)] hover:bg-[var(--color-primary-orange)] hover:text-[var(--color-white)] transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-[var(--color-white)] mb-4">Quick Links</h5>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="text-[var(--color-neutral-400)] hover:text-[var(--color-primary-orange)] transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-[var(--color-neutral-400)] hover:text-[var(--color-primary-orange)] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-[var(--color-neutral-400)] hover:text-[var(--color-primary-orange)] transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-[var(--color-neutral-400)] hover:text-[var(--color-primary-orange)] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-[var(--color-white)] mb-4">Services</h5>
            <ul className="space-y-2 text-[var(--color-neutral-400)]">
              <li>Wedding Photography</li>
              <li>Portrait Sessions</li>
              <li>Event Coverage</li>
              <li>Commercial Photography</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--color-neutral-800)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--color-neutral-400)] text-sm">
            © {currentYear} J Infinite Media. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-[var(--color-neutral-400)] hover:text-[var(--color-primary-orange)] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[var(--color-neutral-400)] hover:text-[var(--color-primary-orange)] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}