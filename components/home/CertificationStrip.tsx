import { SectionHeading } from '@/components/ui/SectionHeading';
import { CertificationBadge } from '@/components/ui/CertificationBadge';
import { certifications } from '@/data/certifications';

export function CertificationStrip() {
  return (
    <section className="paper-texture bg-sand py-20">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Certifications" title="Trusted & Certified" />
        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {certifications.map((certification) => (
            <div key={certification.id} className="flex justify-center">
              <CertificationBadge id={certification.id} showDetail={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
