import { useState } from 'react';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { CaseStudyCard } from './CaseStudyCard';
import { CaseStudyModal } from './CaseStudyModal';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface CaseStudy {
  id: number;
  clientName: string;
  tagline: string;
  thumbnail: string;
  description: string;
  images: string[];
  websiteUrl?: string;
  socialLinks?: {
    platform: string;
    url: string;
  }[];
  metrics: {
    viewsGrowth: number;
    ctrGrowth: number;
    salesGrowth: number;
    monthlyData: {
      month: string;
      views: number;
      ctr: number;
      sales: number;
    }[];
  };
}

const caseStudiesData: CaseStudy[] = [
  {
    id: 1,
    clientName: 'Desert Bloom Boutique',
    tagline: 'E-commerce Fashion Photography',
    thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Complete product photography overhaul for a Phoenix-based fashion boutique, featuring lifestyle and studio shots that elevated their online presence and drove a 150% increase in online sales.',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 245,
      ctrGrowth: 180,
      salesGrowth: 150,
      monthlyData: [
        { month: 'Jan', views: 1200, ctr: 2.5, sales: 15000 },
        { month: 'Feb', views: 1800, ctr: 3.2, sales: 22000 },
        { month: 'Mar', views: 2400, ctr: 4.1, sales: 28000 },
        { month: 'Apr', views: 3200, ctr: 4.5, sales: 37500 },
      ],
    },
  },
  {
    id: 2,
    clientName: 'Sedona Wellness Spa',
    tagline: 'Luxury Spa & Lifestyle Branding',
    thumbnail: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Premium photography campaign showcasing wellness experiences, spa facilities, and treatment offerings. Created a serene visual narrative that increased bookings by 200%.',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
    ],
    metrics: {
      viewsGrowth: 310,
      ctrGrowth: 225,
      salesGrowth: 200,
      monthlyData: [
        { month: 'Jan', views: 800, ctr: 1.8, sales: 12000 },
        { month: 'Feb', views: 1500, ctr: 2.9, sales: 18000 },
        { month: 'Mar', views: 2100, ctr: 3.8, sales: 24000 },
        { month: 'Apr', views: 2800, ctr: 4.2, sales: 36000 },
      ],
    },
  },
  {
    id: 3,
    clientName: 'Arizona Tech Summit',
    tagline: 'Corporate Event Coverage',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Multi-day conference photography capturing keynote speakers, networking sessions, and exhibition hall activities. Delivered 500+ edited images for marketing and PR use.',
    images: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'LinkedIn', url: 'https://linkedin.com' },
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 420,
      ctrGrowth: 310,
      salesGrowth: 0,
      monthlyData: [
        { month: 'Jan', views: 500, ctr: 1.2, sales: 0 },
        { month: 'Feb', views: 1200, ctr: 2.5, sales: 0 },
        { month: 'Mar', views: 1800, ctr: 3.2, sales: 0 },
        { month: 'Apr', views: 2600, ctr: 4.9, sales: 0 },
      ],
    },
  },
  {
    id: 4,
    clientName: 'Canyon Trails Restaurant',
    tagline: 'Culinary & Ambiance Photography',
    thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Mouth-watering food photography and atmospheric restaurant shots for menu redesign and social media. Resulted in a 175% increase in online reservations.',
    images: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 290,
      ctrGrowth: 210,
      salesGrowth: 175,
      monthlyData: [
        { month: 'Jan', views: 1000, ctr: 2.1, sales: 18000 },
        { month: 'Feb', views: 1600, ctr: 3.0, sales: 25000 },
        { month: 'Mar', views: 2300, ctr: 3.8, sales: 32000 },
        { month: 'Apr', views: 2900, ctr: 4.4, sales: 49500 },
      ],
    },
  },
  {
    id: 5,
    clientName: 'Phoenix Fitness Hub',
    tagline: 'Athletic & Lifestyle Brand Campaign',
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Dynamic fitness photography showcasing trainers, classes, and member success stories. Created compelling visuals that boosted gym memberships by 130%.',
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
    ],
    metrics: {
      viewsGrowth: 265,
      ctrGrowth: 195,
      salesGrowth: 130,
      monthlyData: [
        { month: 'Jan', views: 900, ctr: 2.3, sales: 14000 },
        { month: 'Feb', views: 1400, ctr: 3.1, sales: 19000 },
        { month: 'Mar', views: 2000, ctr: 3.7, sales: 24000 },
        { month: 'Apr', views: 2385, ctr: 4.5, sales: 32200 },
      ],
    },
  },
  {
    id: 6,
    clientName: 'Artisan Coffee Collective',
    tagline: 'Café Culture & Product Photography',
    thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Crafted a visual story around artisan coffee-making, showcasing baristas, brewing processes, and cozy café atmosphere. Drove a 160% increase in foot traffic.',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 280,
      ctrGrowth: 205,
      salesGrowth: 160,
      monthlyData: [
        { month: 'Jan', views: 700, ctr: 2.0, sales: 11000 },
        { month: 'Feb', views: 1100, ctr: 2.8, sales: 15000 },
        { month: 'Mar', views: 1600, ctr: 3.5, sales: 20000 },
        { month: 'Apr', views: 1960, ctr: 4.1, sales: 28600 },
      ],
    },
  },
  {
    id: 7,
    clientName: 'Scottsdale Real Estate Group',
    tagline: 'Luxury Property Photography',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'High-end real estate photography featuring luxury homes, architectural details, and lifestyle staging. Properties sold 40% faster with professional imagery.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'LinkedIn', url: 'https://linkedin.com' },
    ],
    metrics: {
      viewsGrowth: 350,
      ctrGrowth: 270,
      salesGrowth: 140,
      monthlyData: [
        { month: 'Jan', views: 600, ctr: 1.5, sales: 450000 },
        { month: 'Feb', views: 1200, ctr: 2.4, sales: 680000 },
        { month: 'Mar', views: 1700, ctr: 3.1, sales: 820000 },
        { month: 'Apr', views: 2100, ctr: 4.1, sales: 1080000 },
      ],
    },
  },
  {
    id: 8,
    clientName: 'Valley Music Festival',
    tagline: 'Live Event & Concert Photography',
    thumbnail: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Captured the energy and excitement of a three-day music festival with dynamic stage shots, crowd reactions, and backstage moments for promotional use.',
    images: [
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 480,
      ctrGrowth: 340,
      salesGrowth: 0,
      monthlyData: [
        { month: 'Jan', views: 400, ctr: 1.1, sales: 0 },
        { month: 'Feb', views: 1000, ctr: 2.2, sales: 0 },
        { month: 'Mar', views: 1500, ctr: 3.0, sales: 0 },
        { month: 'Apr', views: 2320, ctr: 4.8, sales: 0 },
      ],
    },
  },
  {
    id: 9,
    clientName: 'Southwest Auto Dealership',
    tagline: 'Automotive Photography & Detailing',
    thumbnail: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Professional vehicle photography highlighting exterior, interior, and detail shots for online inventory. Increased online inquiries by 220%.',
    images: [
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 385,
      ctrGrowth: 290,
      salesGrowth: 220,
      monthlyData: [
        { month: 'Jan', views: 850, ctr: 1.9, sales: 125000 },
        { month: 'Feb', views: 1500, ctr: 3.0, sales: 195000 },
        { month: 'Mar', views: 2200, ctr: 4.2, sales: 280000 },
        { month: 'Apr', views: 3272, ctr: 5.5, sales: 400000 },
      ],
    },
  },
  {
    id: 10,
    clientName: 'Desert Bloom Weddings',
    tagline: 'Wedding & Engagement Photography',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Romantic wedding photography capturing intimate moments, stunning venues, and joyful celebrations across Arizona. Built a portfolio that tripled bookings.',
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 410,
      ctrGrowth: 315,
      salesGrowth: 300,
      monthlyData: [
        { month: 'Jan', views: 500, ctr: 1.4, sales: 8000 },
        { month: 'Feb', views: 1100, ctr: 2.6, sales: 15000 },
        { month: 'Mar', views: 1700, ctr: 3.5, sales: 22000 },
        { month: 'Apr', views: 2550, ctr: 5.8, sales: 32000 },
      ],
    },
  },
  {
    id: 11,
    clientName: 'Valley Craft Brewery',
    tagline: 'Beverage & Lifestyle Photography',
    thumbnail: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Vibrant craft beer photography featuring products, brewing process, and taproom atmosphere. Imagery helped launch new seasonal lines with great success.',
    images: [
      'https://images.unsplash.com/photo-1535958636474-b021ee887b13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1608270586620-248524c67de9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1532634733-cae1395e440f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com' },
    ],
    metrics: {
      viewsGrowth: 320,
      ctrGrowth: 240,
      salesGrowth: 185,
      monthlyData: [
        { month: 'Jan', views: 650, ctr: 1.7, sales: 16000 },
        { month: 'Feb', views: 1200, ctr: 2.7, sales: 24000 },
        { month: 'Mar', views: 1750, ctr: 3.4, sales: 32000 },
        { month: 'Apr', views: 2080, ctr: 4.1, sales: 45600 },
      ],
    },
  },
  {
    id: 12,
    clientName: 'Phoenix Youth Sports League',
    tagline: 'Sports Action & Team Photography',
    thumbnail: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    description: 'Action-packed sports photography capturing youth athletes in motion, team celebrations, and league events. Created memorable keepsakes for families.',
    images: [
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    websiteUrl: 'https://example.com',
    socialLinks: [
      { platform: 'Facebook', url: 'https://facebook.com' },
    ],
    metrics: {
      viewsGrowth: 295,
      ctrGrowth: 215,
      salesGrowth: 0,
      monthlyData: [
        { month: 'Jan', views: 550, ctr: 1.6, sales: 0 },
        { month: 'Feb', views: 950, ctr: 2.5, sales: 0 },
        { month: 'Mar', views: 1400, ctr: 3.2, sales: 0 },
        { month: 'Apr', views: 1622, ctr: 5.0, sales: 0 },
      ],
    },
  },
];

interface CaseStudiesProps {
  onBack: () => void;
}

export function CaseStudies({ onBack }: CaseStudiesProps) {
  const [showAll, setShowAll] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const visibleCases = showAll ? caseStudiesData : caseStudiesData.slice(0, 6);

  return (
    <div className="min-h-screen bg-[var(--color-primary-black)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[var(--color-neutral-300)] hover:text-[var(--color-primary-orange)] transition-colors mb-6 uppercase tracking-wider"
            style={{ fontFamily: 'var(--font-primary)' }}
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-12 h-12 text-[var(--color-primary-orange)]" />
            <h1 className="text-[var(--color-white)]" style={{ fontFamily: 'var(--font-primary)' }}>
              Client Success Stories
            </h1>
          </div>
          <div className="w-20 h-1 bg-[var(--color-primary-orange)] mb-6"></div>
          <p className="text-[var(--color-neutral-400)] max-w-3xl">
            Explore our portfolio of successful collaborations with businesses across Arizona. 
            From boutique retailers to major events, see how our photography drives real results.
          </p>
        </div>

        {/* Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {visibleCases.map((caseStudy) => (
              <CaseStudyCard
                key={caseStudy.id}
                caseStudy={caseStudy}
                onClick={() => setSelectedCase(caseStudy)}
              />
            ))}
          </div>

          {/* Gradient Fade (only show when not expanded) */}
          {!showAll && (
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-primary-black)] to-transparent pointer-events-none"></div>
          )}
        </div>

        {/* Show More Button */}
        {!showAll && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(true)}
              className="bg-[var(--color-primary-orange)] text-white px-10 py-4 rounded-full hover:bg-[var(--color-primary-orange-dark)] transition-all transform hover:scale-105 shadow-lg uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              Click to See More
            </button>
          </div>
        )}

        {/* Show Less Button */}
        {showAll && (
          <div className="text-center mt-12">
            <button
              onClick={() => {
                setShowAll(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[var(--color-neutral-800)] text-white px-10 py-4 rounded-full hover:bg-[var(--color-neutral-700)] transition-all transform hover:scale-105 shadow-lg uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-primary)' }}
            >
              Show Less
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedCase && (
        <CaseStudyModal
          caseStudy={selectedCase}
          onClose={() => setSelectedCase(null)}
        />
      )}
    </div>
  );
}
