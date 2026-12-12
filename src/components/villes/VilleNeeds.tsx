import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { site } from "@/lib/site";
import { quoteHref } from "@/lib/navigation";
import type { VilleNeed } from "@/lib/villes";

// "Ce que recherchaient nos clients… à <Ville>": the homepage ClientNeeds section (same photo and badge)
// with the city page's own title and points.
export function VilleNeeds({ title, city, items }: { title: string; city: string; items: VilleNeed[] }) {
  return (
    <section className="bg-white px-8 pt-20 [line-height:normal] max-[769px]:px-5 max-[769px]:pt-12">
      <div className="mx-auto grid max-w-[75rem] grid-cols-2 items-center gap-16 max-[901px]:grid-cols-1 max-[901px]:gap-10">
        <div>
          <h2 className="mb-5 font-poppins text-[2.2rem] leading-[1.2] font-bold tracking-[-0.5px] text-[#1a1a1a] max-[769px]:text-[1.6rem]">
            {/* The city name stays in one piece: a hyphenated name (Palavas-les-Flots) must not break at a hyphen,
                unless it is wider than the screen (inline-block + max-w-full, see VilleHero). */}
            {title.split(city).map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <span className="inline-block max-w-full">{city}</span>}
                {part}
              </Fragment>
            ))}
          </h2>

          <ul className="mb-8 flex flex-col gap-5">
            {items.map((item) => (
              <li key={item.title} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center text-gold">
                  {/* Line-art glyph masked to the brand colour */}
                  <span
                    aria-hidden="true"
                    style={{ maskImage: `url(${item.icon})`, WebkitMaskImage: `url(${item.icon})` }}
                    className="size-8 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                  />
                </span>
                <div>
                  <h3 className="mb-1 text-[1.1rem] leading-[1.35] font-bold text-[#1a1a1a]">{item.title}</h3>
                  <p className="text-[0.95rem] leading-[1.6] text-[#666]">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href={quoteHref}
            className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-[0.9rem] font-semibold text-navy transition-[background,transform] duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
          >
            Demander un devis gratuit
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[1.125rem]">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="flex items-center justify-center">
          {/* Relative wrapper sized like the photo itself, so the badge below anchors to its edges, not the column */}
          <div className="relative w-full max-w-[22.5rem]">
            <Image
              src="/images/interventions/installateur-alarme-videosurveillance.webp"
              alt={`Technicien ${site.name} en intervention d'installation d'alarme et de vidéosurveillance`}
              width={1086}
              height={1448}
              sizes="(min-width: 1537px) 23.5vw, 360px"
              className="block h-auto w-full rounded-2xl shadow-[0_0.5rem_1.875rem_rgba(0,0,0,0.12)]"
            />

            {/* Feature badge hanging half off the right edge (fully inside the photo on mobile). */}
            <div className="absolute bottom-[1.75rem] right-0 z-[2] inline-flex items-center gap-[0.45rem] rounded-xl bg-white px-[0.7rem] py-[0.4rem] shadow-[0_0.375rem_1.125rem_rgba(0,0,0,0.2)] [transform:translateX(50%)] max-[769px]:right-3 max-[769px]:[transform:none]">
              <span aria-hidden="true" className="flex size-[1.625rem] shrink-0 items-center justify-center text-gold-dark">
                <span className="size-[1.625rem] bg-current [mask-image:url(/images/icons/experience.svg)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]" />
              </span>
              <span className="text-[0.8rem] leading-[1.2] font-bold text-[#1a1a1a]">20 ans d&apos;expérience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
