import { Heart, Users, Briefcase, Camera } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Wedding Photography',
    description: 'Capture every precious moment of your special day with our comprehensive wedding photography packages. From engagement shoots to the big day itself.',
    features: ['Full Day Coverage', 'Engagement Session', 'High-Res Digital Files', 'Custom Album'],
  },
  {
    icon: Camera,
    title: 'Portrait Sessions',
    description: 'Professional portrait photography for individuals, families, and groups. Studio or on-location sessions available to match your vision.',
    features: ['Studio or Outdoor', 'Professional Editing', 'Multiple Outfits', 'Print Options'],
  },
  {
    icon: Users,
    title: 'Event Coverage',
    description: 'Document your corporate events, parties, and special occasions with professional photography that captures the energy and atmosphere.',
    features: ['Event Planning', 'Candid Shots', 'Fast Turnaround', 'Digital Gallery'],
  },
  {
    icon: Briefcase,
    title: 'Commercial Photography',
    description: 'Elevate your brand with professional commercial photography. Products, headshots, and marketing materials that make an impact.',
    features: ['Product Photography', 'Corporate Headshots', 'Brand Content', 'Licensing Options'],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-[var(--color-primary-black)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[var(--color-white)] mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-[var(--color-primary-orange)] mx-auto mb-6"></div>
          <p className="text-[var(--color-neutral-400)] max-w-2xl mx-auto">
            Professional photography services tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-[var(--color-neutral-900)] p-8 rounded-lg border border-[var(--color-neutral-800)] hover:border-[var(--color-primary-orange)] transition-all group"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-[var(--color-primary-orange)]/10 rounded-lg group-hover:bg-[var(--color-primary-orange)] transition-colors">
                    <Icon className="w-8 h-8 text-[var(--color-primary-orange)] group-hover:text-[var(--color-white)] transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-[var(--color-white)] mb-2">{service.title}</h3>
                  </div>
                </div>
                <p className="text-[var(--color-neutral-400)] mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3 text-[var(--color-neutral-300)]">
                      <div className="w-1.5 h-1.5 bg-[var(--color-primary-orange)] rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-[var(--color-neutral-400)] mb-6">
            Don't see what you're looking for? We offer custom packages tailored to your needs.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-[var(--color-primary-orange)] text-[var(--color-white)] px-8 py-3 rounded-md hover:bg-[var(--color-primary-orange-dark)] transition-colors"
          >
            Get a Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
}
