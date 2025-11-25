import { useState, useEffect } from 'react';
import { X, ExternalLink, ChevronLeft, ChevronRight, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { CaseStudy } from './CaseStudies';

interface CaseStudyModalProps {
  caseStudy: CaseStudy;
  onClose: () => void;
}

export function CaseStudyModal({ caseStudy, onClose }: CaseStudyModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showMetrics, setShowMetrics] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'views' | 'engagement' | 'sales'>('overview');

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, []);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => 
        prev === caseStudy.images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [caseStudy.images.length]);

  // Animate metrics on mount
  useEffect(() => {
    const timer = setTimeout(() => setShowMetrics(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? caseStudy.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === caseStudy.images.length - 1 ? 0 : prev + 1
    );
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      case 'facebook':
        return <Facebook className="w-5 h-5" />;
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'youtube':
        return <Youtube className="w-5 h-5" />;
      default:
        return <ExternalLink className="w-5 h-5" />;
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--color-primary-black)]/95 backdrop-blur-sm pt-20 md:pt-24 lg:pt-28 px-0 md:px-4 pb-0 md:pb-4"
      onClick={onClose}
    >
      <div 
        className="relative w-full h-full md:h-auto max-w-6xl bg-[var(--color-neutral-900)] md:rounded-2xl shadow-2xl overflow-hidden"
        style={{ 
          maxHeight: 'calc(100vh - 80px)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-[var(--color-primary-black)]/80 rounded-full text-white hover:bg-[var(--color-primary-orange)] transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto h-full" style={{ maxHeight: 'calc(100vh - 80px)' }}>
          {/* Image Carousel */}
          <div className="relative h-[300px] md:h-[400px] bg-[var(--color-primary-black)]">
            <ImageWithFallback
              src={caseStudy.images[currentImageIndex]}
              alt={`${caseStudy.clientName} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            
            {/* Carousel Controls */}
            <button
              onClick={handlePrevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[var(--color-primary-black)]/60 rounded-full text-white hover:bg-[var(--color-primary-orange)] transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[var(--color-primary-black)]/60 rounded-full text-white hover:bg-[var(--color-primary-orange)] transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {caseStudy.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentImageIndex === index 
                      ? 'bg-[var(--color-primary-orange)] w-8' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Client Info */}
            <div className="mb-8">
              <h2 
                className="text-[var(--color-white)] mb-2 uppercase tracking-wide" 
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                {caseStudy.clientName}
              </h2>
              <p className="text-[var(--color-primary-orange)] mb-4">
                {caseStudy.tagline}
              </p>
              <p className="text-[var(--color-neutral-300)] leading-relaxed">
                {caseStudy.description}
              </p>
            </div>

            {/* External Links */}
            <div className="flex flex-wrap gap-4 mb-8">
              {caseStudy.websiteUrl && (
                <a
                  href={caseStudy.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-[var(--color-neutral-800)] text-white rounded-full hover:bg-[var(--color-primary-orange)] transition-colors uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-primary)' }}
                >
                  <ExternalLink className="w-5 h-5" />
                  Visit Website
                </a>
              )}
              
              {caseStudy.socialLinks?.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-[var(--color-neutral-800)] text-white rounded-full hover:bg-[var(--color-primary-orange)] transition-colors uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-primary)' }}
                >
                  {getSocialIcon(link.platform)}
                  {link.platform}
                </a>
              ))}
            </div>

            {/* Metrics Section with Tabs */}
            <div className="border-t border-[var(--color-neutral-800)] pt-8">
              <h3 
                className="text-[var(--color-white)] mb-6 uppercase tracking-wide" 
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                Campaign Performance
              </h3>

              {/* Tabs */}
              <div className="flex flex-wrap gap-2 mb-8 border-b border-[var(--color-neutral-800)]">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-6 py-3 uppercase tracking-wider transition-all ${
                    activeTab === 'overview'
                      ? 'text-[var(--color-primary-orange)] border-b-2 border-[var(--color-primary-orange)]'
                      : 'text-[var(--color-neutral-400)] hover:text-[var(--color-white)]'
                  }`}
                  style={{ fontFamily: 'var(--font-primary)' }}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('views')}
                  className={`px-6 py-3 uppercase tracking-wider transition-all ${
                    activeTab === 'views'
                      ? 'text-[var(--color-primary-orange)] border-b-2 border-[var(--color-primary-orange)]'
                      : 'text-[var(--color-neutral-400)] hover:text-[var(--color-white)]'
                  }`}
                  style={{ fontFamily: 'var(--font-primary)' }}
                >
                  Views
                </button>
                <button
                  onClick={() => setActiveTab('engagement')}
                  className={`px-6 py-3 uppercase tracking-wider transition-all ${
                    activeTab === 'engagement'
                      ? 'text-[var(--color-primary-orange)] border-b-2 border-[var(--color-primary-orange)]'
                      : 'text-[var(--color-neutral-400)] hover:text-[var(--color-white)]'
                  }`}
                  style={{ fontFamily: 'var(--font-primary)' }}
                >
                  Engagement
                </button>
                {caseStudy.metrics.salesGrowth > 0 && (
                  <button
                    onClick={() => setActiveTab('sales')}
                    className={`px-6 py-3 uppercase tracking-wider transition-all ${
                      activeTab === 'sales'
                        ? 'text-[var(--color-primary-orange)] border-b-2 border-[var(--color-primary-orange)]'
                        : 'text-[var(--color-neutral-400)] hover:text-[var(--color-white)]'
                    }`}
                    style={{ fontFamily: 'var(--font-primary)' }}
                  >
                    Sales
                  </button>
                )}
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Animated Metric Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[var(--color-neutral-800)] rounded-lg p-6 text-center">
                      <div className="text-[var(--color-neutral-400)] mb-2 uppercase tracking-wider">
                        Views Growth
                      </div>
                      <div 
                        className="text-[var(--color-primary-orange)] transition-all duration-1000"
                        style={{ 
                          fontFamily: 'var(--font-primary)',
                          fontSize: showMetrics ? '3rem' : '0',
                          opacity: showMetrics ? 1 : 0
                        }}
                      >
                        +{caseStudy.metrics.viewsGrowth}%
                      </div>
                    </div>

                    <div className="bg-[var(--color-neutral-800)] rounded-lg p-6 text-center">
                      <div className="text-[var(--color-neutral-400)] mb-2 uppercase tracking-wider">
                        Click-Through Rate
                      </div>
                      <div 
                        className="text-[var(--color-primary-orange)] transition-all duration-1000 delay-200"
                        style={{ 
                          fontFamily: 'var(--font-primary)',
                          fontSize: showMetrics ? '3rem' : '0',
                          opacity: showMetrics ? 1 : 0
                        }}
                      >
                        +{caseStudy.metrics.ctrGrowth}%
                      </div>
                    </div>

                    <div className="bg-[var(--color-neutral-800)] rounded-lg p-6 text-center">
                      <div className="text-[var(--color-neutral-400)] mb-2 uppercase tracking-wider">
                        {caseStudy.metrics.salesGrowth > 0 ? 'Sales Growth' : 'Engagement'}
                      </div>
                      <div 
                        className="text-[var(--color-primary-orange)] transition-all duration-1000 delay-500"
                        style={{ 
                          fontFamily: 'var(--font-primary)',
                          fontSize: showMetrics ? '3rem' : '0',
                          opacity: showMetrics ? 1 : 0
                        }}
                      >
                        {caseStudy.metrics.salesGrowth > 0 
                          ? `+${caseStudy.metrics.salesGrowth}%` 
                          : 'High'
                        }
                      </div>
                    </div>
                  </div>

                  {/* Summary Text */}
                  <div className="bg-[var(--color-neutral-800)] rounded-lg p-6">
                    <h4 className="text-[var(--color-white)] mb-3 uppercase tracking-wider">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2 text-[var(--color-neutral-300)]">
                      <li className="flex items-start gap-2">
                        <span className="text-[var(--color-primary-orange)] mt-1">•</span>
                        <span>Increased views by {caseStudy.metrics.viewsGrowth}% over 4-month campaign period</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[var(--color-primary-orange)] mt-1">•</span>
                        <span>Improved click-through rate by {caseStudy.metrics.ctrGrowth}% through compelling visual content</span>
                      </li>
                      {caseStudy.metrics.salesGrowth > 0 && (
                        <li className="flex items-start gap-2">
                          <span className="text-[var(--color-primary-orange)] mt-1">•</span>
                          <span>Generated {caseStudy.metrics.salesGrowth}% increase in sales and revenue</span>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'views' && (
                <div className="space-y-6">
                  <div className="bg-[var(--color-neutral-800)] rounded-lg p-6">
                    <h4 className="text-[var(--color-white)] mb-4 uppercase tracking-wider">
                      Views Over Time
                    </h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={caseStudy.metrics.monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="month" 
                          stroke="#9CA3AF"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <YAxis 
                          stroke="#9CA3AF"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            border: 'none',
                            borderRadius: '8px',
                            fontFamily: 'Montserrat, sans-serif'
                          }}
                          labelStyle={{ color: '#ffffff' }}
                        />
                        <Legend 
                          wrapperStyle={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="views" 
                          stroke="#ff6c00" 
                          strokeWidth={3}
                          dot={{ fill: '#ff6c00', r: 5 }}
                          activeDot={{ r: 8 }}
                          name="Views"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {caseStudy.metrics.monthlyData.map((data, index) => (
                      <div key={index} className="bg-[var(--color-neutral-800)] rounded-lg p-4 text-center">
                        <div className="text-[var(--color-neutral-400)] mb-1">{data.month}</div>
                        <div className="text-[var(--color-primary-orange)]" style={{ fontFamily: 'var(--font-primary)' }}>
                          {data.views.toLocaleString()}
                        </div>
                        <div className="text-[var(--color-neutral-500)] text-sm">views</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'engagement' && (
                <div className="space-y-6">
                  <div className="bg-[var(--color-neutral-800)] rounded-lg p-6">
                    <h4 className="text-[var(--color-white)] mb-4 uppercase tracking-wider">
                      Click-Through Rate Progress
                    </h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={caseStudy.metrics.monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="month" 
                          stroke="#9CA3AF"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <YAxis 
                          stroke="#9CA3AF"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            border: 'none',
                            borderRadius: '8px',
                            fontFamily: 'Montserrat, sans-serif'
                          }}
                          labelStyle={{ color: '#ffffff' }}
                        />
                        <Legend 
                          wrapperStyle={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <Bar 
                          dataKey="ctr" 
                          fill="#ff6c00" 
                          radius={[8, 8, 0, 0]}
                          name="CTR (%)"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {caseStudy.metrics.monthlyData.map((data, index) => (
                      <div key={index} className="bg-[var(--color-neutral-800)] rounded-lg p-4 text-center">
                        <div className="text-[var(--color-neutral-400)] mb-1">{data.month}</div>
                        <div className="text-[var(--color-primary-orange)]" style={{ fontFamily: 'var(--font-primary)' }}>
                          {data.ctr}%
                        </div>
                        <div className="text-[var(--color-neutral-500)] text-sm">CTR</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'sales' && caseStudy.metrics.salesGrowth > 0 && (
                <div className="space-y-6">
                  <div className="bg-[var(--color-neutral-800)] rounded-lg p-6">
                    <h4 className="text-[var(--color-white)] mb-4 uppercase tracking-wider">
                      Sales Performance
                    </h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={caseStudy.metrics.monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="month" 
                          stroke="#9CA3AF"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <YAxis 
                          stroke="#9CA3AF"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            border: 'none',
                            borderRadius: '8px',
                            fontFamily: 'Montserrat, sans-serif'
                          }}
                          labelStyle={{ color: '#ffffff' }}
                          formatter={(value) => `$${value.toLocaleString()}`}
                        />
                        <Legend 
                          wrapperStyle={{ fontFamily: 'Montserrat, sans-serif' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="sales" 
                          stroke="#10b981" 
                          strokeWidth={3}
                          dot={{ fill: '#10b981', r: 5 }}
                          activeDot={{ r: 8 }}
                          name="Sales ($)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {caseStudy.metrics.monthlyData.map((data, index) => (
                      <div key={index} className="bg-[var(--color-neutral-800)] rounded-lg p-4 text-center">
                        <div className="text-[var(--color-neutral-400)] mb-1">{data.month}</div>
                        <div className="text-green-500" style={{ fontFamily: 'var(--font-primary)' }}>
                          ${data.sales.toLocaleString()}
                        </div>
                        <div className="text-[var(--color-neutral-500)] text-sm">revenue</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}