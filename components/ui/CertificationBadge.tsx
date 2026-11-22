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
    <div className="flex flex-col items-center gap-1 rounded-md bg-sand px-4 py-3 text-center">
      <span className="font-display text-sm font-semibold text-leaf">{certification.name}</span>
      {showDetail && (
        <span className="font-body text-xs text-charcoal">{certification.detail}</span>
      )}
    </div>
  );
}
