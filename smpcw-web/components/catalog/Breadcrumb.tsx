import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Ruta de navegación" className="mb-6">
      <ol
        className="flex flex-wrap items-center gap-2 text-[13px]"
        style={{ fontFamily: "var(--font-dm-sans)" }}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="cursor-pointer transition-colors duration-200 hover:text-cream"
                  style={{ color: "rgba(240,244,255,0.50)" }}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  style={{
                    color: isLast ? "#00A7E1" : "rgba(240,244,255,0.50)",
                  }}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span aria-hidden="true" style={{ color: "rgba(240,244,255,0.25)" }}>
                  ›
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
