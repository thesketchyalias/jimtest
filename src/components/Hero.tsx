import { ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute min-w-full min-h-full w-auto h-auto max-w-none object-cover
                     md:w-full md:h-full
                     scale-150 md:scale-125 lg:scale-100"
          style={{ 
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            objectPosition: 'center center'
          }}
        >
          <source src="https://www.dropbox.com/scl/fi/jlz7hweuycifg45s6sz0d/DOOM_AmmoTrucks_11142024_v1.0.mp4?rlkey=q0qdlef2o7kaaiv92wi8dtxx9&dl=1" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary-black)]/70 via-[var(--color-primary-black)]/50 to-[var(--color-primary-black)]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-4 px-4 py-2 bg-[var(--color-primary-orange)]/10 border border-[var(--color-primary-orange)] rounded-full">
          <span className="text-[var(--color-primary-orange)]">Phoenix, Arizona</span>
        </div>
        <h1 className="text-[var(--color-white)] mb-6">
          Capturing Your Story<br />Through the Lens
        </h1>
        <p className="text-[var(--color-neutral-300)] max-w-2xl mx-auto mb-8 text-lg">
          Professional photography services for weddings, events, portraits, and commercial projects. 
          Creating timeless memories with every shot.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToContact}
            className="bg-[var(--color-primary-orange)] text-[var(--color-white)] px-8 py-3 rounded-md hover:bg-[var(--color-primary-orange-dark)] transition-colors flex items-center justify-center gap-2"
          >
            Book a Session
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={scrollToPortfolio}
            className="bg-transparent border-2 border-[var(--color-white)] text-[var(--color-white)] px-8 py-3 rounded-md hover:bg-[var(--color-white)] hover:text-[var(--color-primary-black)] transition-colors"
          >
            View Portfolio
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[var(--color-neutral-400)] rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-[var(--color-primary-orange)] rounded-full"></div>
        </div>
      </div>
    </section>
  );
}