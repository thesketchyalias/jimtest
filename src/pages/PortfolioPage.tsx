import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1533091090875-1ff4acc497dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY0MDYzNzU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Desert Romance',
    description: 'A beautiful wedding ceremony in the Arizona desert at golden hour',
  },
  {
    id: 2,
    category: 'Portrait',
    image: 'https://images.unsplash.com/photo-1649107835391-07d0b93a409d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBob3RvZ3JhcGh5JTIwc3R1ZGlvfGVufDF8fHx8MTc2NDAxMDgxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Studio Portrait',
    description: 'Professional studio portrait with dramatic lighting',
  },
  {
    id: 3,
    category: 'Event',
    image: 'https://images.unsplash.com/photo-1614607653708-0777e6d003b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc2NDAxNjY4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Corporate Event',
    description: 'High-energy corporate event coverage',
  },
  {
    id: 4,
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1660557989690-d09a28f6356e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY0MDIxNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Product Photography',
    description: 'Premium product photography for lifestyle brands',
  },
  {
    id: 5,
    category: 'Portrait',
    image: 'https://images.unsplash.com/photo-1594171549465-a28ba0220a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQwMjU1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Professional Headshot',
    description: 'Executive headshots for business professionals',
  },
  {
    id: 6,
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1664508095538-7dcac99a85a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9lbml4JTIwYXJpem9uYSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjQwOTY3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Arizona Sunset',
    description: 'Capturing the breathtaking Arizona landscape',
  },
  {
    id: 7,
    category: 'Event',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY0MDk2Nzc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Live Concert',
    description: 'Dynamic concert and music photography',
  },
  {
    id: 8,
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY0MDk2Nzc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Fashion Editorial',
    description: 'High fashion editorial photography',
  },
  {
    id: 9,
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZGV0YWlsc3xlbnwxfHx8fDE3NjQwOTY3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Wedding Details',
    description: 'Intricate details that tell your wedding story',
  },
  {
    id: 10,
    category: 'Portrait',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQwOTY3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Family Portrait',
    description: 'Timeless family moments preserved forever',
  },
  {
    id: 11,
    category: 'Event',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGV2ZW50fGVufDF8fHx8MTc2NDA5Njc3OXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Brand Activation',
    description: 'Engaging brand events and activations',
  },
  {
    id: 12,
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjQwOTY3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Retail Campaign',
    description: 'Commercial retail photography campaigns',
  },
];

const categories = ['All', 'Wedding', 'Portrait', 'Event', 'Commercial'];

interface PortfolioPageProps {
  onBack: () => void;
}

export function PortfolioPage({ onBack }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof portfolioItems[0] | null>(null);

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[var(--color-primary-black)] pt-20">
      {/* Hero Section */}
      <div className="relative bg-[var(--color-neutral-900)] py-20 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[var(--color-primary-orange)] hover:text-[var(--color-primary-orange-dark)] transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          <h1 className="text-[var(--color-white)] mb-6">Our Portfolio</h1>
          <div className="w-20 h-1 bg-[var(--color-primary-orange)] mb-6"></div>
          <p className="text-[var(--color-neutral-400)] max-w-3xl">
            Explore our complete collection of photography work. From intimate portraits to grand events,
            each image tells a unique story captured through our lens. Based in Phoenix, Arizona, we bring
            creativity and professionalism to every project.
          </p>
        </div>
      </div>

      {/* Portfolio Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                activeCategory === category
                  ? 'bg-[var(--color-primary-orange)] text-[var(--color-white)]'
                  : 'bg-[var(--color-neutral-800)] text-[var(--color-neutral-300)] hover:bg-[var(--color-neutral-700)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-black)] via-[var(--color-primary-black)]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 bg-[var(--color-primary-orange)] text-[var(--color-white)] rounded-full text-sm mb-2">
                    {item.category}
                  </span>
                  <h4 className="text-[var(--color-white)] mb-2">{item.title}</h4>
                  <p className="text-[var(--color-neutral-300)] text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-5xl w-full">
            <ImageWithFallback
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <div className="mt-4 text-center">
              <span className="inline-block px-3 py-1 bg-[var(--color-primary-orange)] text-[var(--color-white)] rounded-full text-sm mb-2">
                {selectedImage.category}
              </span>
              <h3 className="text-[var(--color-white)] mb-2">{selectedImage.title}</h3>
              <p className="text-[var(--color-neutral-400)]">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
