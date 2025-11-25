import { Award, Clock, Heart, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import aboutImage from 'figma:asset/db51a753ae7478cd4a014001785320d0ed6a1c77.png';

const stats = [
  { icon: Camera, value: '500+', label: 'Projects Completed' },
  { icon: Heart, value: '150+', label: 'Happy Couples' },
  { icon: Star, value: '10+', label: 'Years Experience' },
  { icon: Award, value: '25+', label: 'Awards Won' },
];

// Import Camera separately since it's not in the stats destructure
import { Camera } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-[var(--color-neutral-900)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <ImageWithFallback
                src={aboutImage}
                alt="Professional Photographer"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                style={{ objectPosition: 'center 20%' }}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[var(--color-primary-orange)] rounded-lg -z-10"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 border-2 border-[var(--color-primary-orange)] rounded-lg -z-10"></div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-[var(--color-white)] mb-6">About J Infinite Media</h2>
            <div className="w-20 h-1 bg-[var(--color-primary-orange)] mb-6"></div>
            <p className="text-[var(--color-neutral-300)] mb-6">
              Based in the heart of Phoenix, Arizona, J Infinite Media specializes in creating 
              stunning visual stories that last a lifetime. With over a decade of experience, 
              we've mastered the art of capturing authentic moments and emotions.
            </p>
            <p className="text-[var(--color-neutral-300)] mb-8">
              Our approach combines technical expertise with artistic vision, ensuring every 
              photo tells a unique story. Whether it's your wedding day, a corporate event, 
              or a personal portrait session, we're committed to delivering exceptional results 
              that exceed expectations.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center p-4 bg-[var(--color-neutral-800)] rounded-lg">
                    <Icon className="w-8 h-8 text-[var(--color-primary-orange)] mx-auto mb-2" />
                    <div className="text-[var(--color-white)] mb-1">{stat.value}</div>
                    <div className="text-[var(--color-neutral-400)] text-sm">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-[var(--color-primary-orange)] text-[var(--color-white)] px-8 py-3 rounded-md hover:bg-[var(--color-primary-orange-dark)] transition-colors"
            >
              Work With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}