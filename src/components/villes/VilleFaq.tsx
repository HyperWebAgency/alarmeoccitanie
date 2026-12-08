import Link from "next/link";
import { quoteHref } from "@/lib/navigation";
import type { FaqItem } from "@/lib/faq";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

// City page FAQ: the homepage "Questions fréquentes" layout (sticky title + accordion) with the page's own
// questions, and their FAQPage JSON-LD.
export function VilleFaq({ sujet, city, items }: { sujet: string; city: string; items: FaqItem[] }) {
  return (
    <section className="bg-white px-8 py-20 [line-height:normal] max-[769px]:px-4 max-[769px]:py-12">
      <JsonLd data={faqSchema(items)} />

      <div className="mx-auto grid max-w-[87.5rem] grid-cols-[21.875rem_1fr] items-start gap-16 max-[769px]:grid-cols-1 max-[769px]:gap-8">
        {/* Left: sticky title + CTA (desktop only — static on mobile). */}
        <div className="sticky top-[9.375rem] max-[769px]:static">
          <h2 className="font-poppins text-[2.5rem] leading-[1.2] font-bold text-[#1a1a1a] max-[769px]:text-[1.8rem]">
            Vos <span className="text-gold-dark">questions</span> sur {sujet} à {city}
          </h2>
          <p className="mt-4 mb-8 text-[1.1rem] leading-[1.5] text-[#666] max-[769px]:mb-6 max-[769px]:text-[1rem]">
            D&apos;autres clients se les sont peut-être déjà posées.
          </p>
          <Link
            href={quoteHref}
            className="font-semibold text-[#2d2d2d] underline transition-colors duration-300 hover:text-gold-dark"
          >
            Contactez-nous
          </Link>
        </div>

        {/* Right: accordion. */}
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
