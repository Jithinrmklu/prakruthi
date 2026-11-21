import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  trail: BreadcrumbItem[];
}

export function Breadcrumbs({ trail }: BreadcrumbsProps) {
  const lastIndex = trail.length - 1;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 font-body text-sm text-charcoal">
        {trail.map((item, index) => {
          const isLast = index === lastIndex;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {!isLast && item.href ? (
                <Link href={item.href} className="text-spice transition-colors hover:text-spice-dark">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
