import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${
                      light ? "text-brand-100/60" : "text-ink-500"
                    }`}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={
                      light ? "text-white font-semibold" : "text-brand-900 font-semibold"
                    }
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={
                      light
                        ? "text-brand-100/80 transition hover:text-white"
                        : "text-ink-600 transition hover:text-brand-900"
                    }
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
