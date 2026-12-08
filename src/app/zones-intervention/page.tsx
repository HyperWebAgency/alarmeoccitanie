import Link from "next/link";
import { DarkLogoOverlay } from "@/components/layout/DarkLogoOverlay";
import { PinIcon } from "@/components/home/Realisations";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { pageMetadata } from "@/lib/metadata";
import { quoteHref } from "@/lib/navigation";
import { publishedRealisations, realisationHref } from "@/lib/realisations";
import { site } from "@/lib/site";
import { villeHref, villes, zonesHref, type VilleService } from "@/lib/villes";

// Hub of the city pages: one panel per city, linking its pages (anchor = the page's H1) and its réalisations.
// Kept out of Google while every city page is still under construction.
const hasLivePage = villes.some((v) => Object.values(v.pages).some((p) => !p.inProgress));

export const metadata = {
  ...pageMetadata({
    title: `Zones d'intervention : alarme et vidéosurveillance | ${site.name}`,
    description:
      "Les communes où Alarme Occitanie installe alarmes et vidéosurveillance, autour de Montpellier, dans l'Hérault et le Gard : nos pages par ville et nos réalisations.",
    path: zonesHref,
  }),
  ...(hasLivePage ? {} : { robots: { index: false, follow: true } }),
};

const h2 = "border-l-4 border-gold pl-[0.85rem] text-[1.35rem] leading-[1.3] font-bold text-[#1a1a1a]";
const label = "text-[0.75rem] font-semibold tracking-[0.09375rem] text-[#888] uppercase";

function Arrow() {
  return (
    <svg width="1rem" height="1rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-[0.3rem] shrink-0 text-gold">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ZonesInterventionPage() {
  return (
    <main className="leading-[1.65] text-[#333]">
      <DarkLogoOverlay />

      <section className="border-b border-[#eee] px-[1.2rem] pt-[7rem] pb-6 text-center min-[769px]:px-8 min-[769px]:pt-[8.5rem] min-[769px]:pb-8">
        <h1 className="mx-auto max-w-[56.25rem] font-poppins text-[1.6rem] leading-[1.2] font-bold text-[#1a1a1a] min-[769px]:text-[2.2rem]">
          Zones d&apos;intervention
        </h1>
        <p className="mx-auto mt-3 max-w-[40rem] text-[1.02rem] text-[#555]">
          {site.name} installe alarmes et vidéosurveillance autour de Montpellier, dans l&apos;Hérault et dans le Gard.
          Voici les communes où nous intervenons, avec nos réalisations sur place.
        </p>
        <Breadcrumb
          items={[{ label: "Accueil", href: "/" }, { label: "Zones d'intervention" }]}
          className="mt-4 [&_ol]:justify-center"
        />
      </section>

      <div className="mx-auto max-w-[68.75rem] px-[1.3rem] pt-10 pb-16 min-[769px]:px-8">
        <div className="grid gap-6 min-[800px]:grid-cols-2">
          {villes.map((ville) => {
            const projects = publishedRealisations.filter((r) => ville.realisations.includes(r.slug));
            return (
              <section key={ville.slug} id={ville.slug} className="rounded-[1.125rem] bg-[#f8f9fa] p-6 min-[769px]:p-8">
                <h2 className={h2}>{ville.name}</h2>
                <p className="mt-2 flex items-center gap-2 pl-[1.1rem] text-[0.9rem] font-semibold text-gold-dark">
                  <PinIcon />
                  {ville.department}
                </p>

                <p className={`${label} mt-6`}>Nos services</p>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {(Object.keys(ville.pages) as VilleService[]).map((service) => (
                    <li key={service} className="flex items-start gap-2.5">
                      <Arrow />
                      <Link
                        href={villeHref(service, ville)}
                        className="font-semibold text-[#1a1a1a] transition-colors hover:text-gold-dark"
                      >
                        {ville.pages[service]!.h1}
                      </Link>
                    </li>
                  ))}
                </ul>

                {projects.length > 0 && (
                  <>
                    <p className={`${label} mt-6 border-t border-[#e5e7eb] pt-5`}>Nos réalisations</p>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {projects.map((project) => (
                        <li key={project.slug} className="flex items-start gap-2.5">
                          <Arrow />
                          <Link
                            href={realisationHref(project.slug)}
                            className="text-[#555] transition-colors hover:text-gold-dark"
                          >
                            {project.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            );
          })}
        </div>

        {/* Call to action. */}
        <section data-nav-dark className="mt-14 rounded-[1.125rem] bg-navy px-6 py-10 text-center text-white min-[769px]:px-12">
          <h2 className="font-poppins text-[1.5rem] leading-[1.25] font-bold min-[769px]:text-[1.8rem]">
            Votre commune n&apos;est pas dans la liste ?
          </h2>
          <p className="mx-auto mt-3 max-w-[35rem] text-white/80">
            Nous intervenons aussi dans d&apos;autres communes de l&apos;Hérault et du Gard. Décrivez-nous votre projet :
            nous vous envoyons un devis gratuit.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={quoteHref}
              className="rounded-full bg-gold px-7 py-3 font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              Obtenir mon devis
            </Link>
            <a
              href={site.phone.href}
              className="rounded-full border-2 border-white/30 px-7 py-[0.65rem] font-semibold transition-colors hover:border-gold hover:text-gold"
            >
              {site.phone.display}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
