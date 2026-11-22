import { SectionHeading } from '@/components/ui/SectionHeading';
import { CertificationBadge } from '@/components/ui/CertificationBadge';
import { certifications } from '@/data/certifications';

export function CertificationStrip() {
  return (
    <section className="bg-sand py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Certifications" title="Trusted & Certified" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {certifications.map((certification) => (
            <CertificationBadge key={certification.id} id={certification.id} showDetail={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
