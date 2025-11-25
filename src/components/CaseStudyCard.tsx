import { ImageWithFallback } from './figma/ImageWithFallback';
import type { CaseStudy } from './CaseStudies';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  onClick: () => void;
}

export function CaseStudyCard({ caseStudy, onClick }: CaseStudyCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-[var(--color-neutral-900)] rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[var(--color-primary-orange)]/20"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={caseStudy.thumbnail}
          alt={caseStudy.clientName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-black)] via-transparent to-transparent opacity-60"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 
          className="text-[var(--color-white)] mb-2 uppercase tracking-wide" 
          style={{ fontFamily: 'var(--font-primary)' }}
        >
          {caseStudy.clientName}
        </h3>
        <p className="text-[var(--color-primary-orange)] mb-3">
          {caseStudy.tagline}
        </p>
        <div className="flex items-center gap-2 text-[var(--color-neutral-400)]">
          <span className="text-sm">View Case Study</span>
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
