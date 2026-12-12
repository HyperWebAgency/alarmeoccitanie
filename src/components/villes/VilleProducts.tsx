import Link from "next/link";
import { ProductGrid } from "@/components/realisations/ProductGrid";
import type { Product } from "@/lib/realisations";

// Equipment section of a city-template page (the « alarme Ajax » page): the same product cards as the job
// pages' « Le matériel installé », under the city pages' centred heading.
export function VilleProducts({
  title,
  products,
  link,
}: {
  title: string;
  products: Product[];
  link?: { label: string; href: string };
}) {
  return (
    <section className="px-[1.3rem] pt-16 min-[769px]:px-8 min-[769px]:pt-20">
      <div className="mx-auto max-w-[68.75rem]">
        <h2 className="mx-auto max-w-[53.125rem] text-center font-poppins text-[1.6rem] leading-[1.2] font-bold tracking-[-0.5px] text-[#1a1a1a] min-[769px]:text-[2.2rem]">
          {title}
        </h2>
        <ProductGrid products={products} className="mt-8" />
        {/* Same outline button as « Voir toutes nos réalisations » on the homepage. */}
        {link && (
          <div className="mt-10 flex justify-center">
            <Link
              href={link.href}
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-navy/20 px-8 py-[0.775rem] font-semibold text-navy transition-[background,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-navy hover:bg-navy/5"
            >
              {link.label}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[1.125rem]">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
