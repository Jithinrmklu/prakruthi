import { certifications } from '@/data/certifications';

interface CertificationBadgeProps {
  id: string;
  showDetail?: boolean;
}

export function CertificationBadge({ id, showDetail = true }: CertificationBadgeProps) {
  const certification = certifications.find((item) => item.id === id);

  if (!certification) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {/* Medallion seal — concentric turmeric rings with a verified check,
          so the certification reads as a stamped trust mark. */}
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-cream shadow-[0_6px_18px_-8px_rgba(43,36,32,0.4)] ring-1 ring-turmeric/30">
        <div className="flex h-[5.25rem] w-[5.25rem] flex-col items-center justify-center gap-1 rounded-full border-2 border-dashed border-turmeric/50 bg-gradient-to-b from-sand to-cream px-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-4 w-4 text-turmeric"
          >
            <path
              d="M20 6 9 17l-5-5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-xs font-semibold leading-tight text-leaf">
            {certification.name}
          </span>
        </div>
      </div>
      {showDetail && (
        <span className="max-w-[12rem] font-body text-xs leading-relaxed text-charcoal/80">
          {certification.detail}
        </span>
      )}
    </div>
  );
}
