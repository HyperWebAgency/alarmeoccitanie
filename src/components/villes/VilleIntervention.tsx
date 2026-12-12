import Image from "next/image";
import Link from "next/link";
import { CalendarIcon, PinIcon } from "@/components/home/Realisations";
import { ProjectGallery } from "@/components/realisations/ProjectGallery";
import { realisationHref, type Realisation } from "@/lib/realisations";

const label = "text-[0.75rem] font-semibold tracking-[0.09375rem] text-[#888] uppercase";

// "Notre dernière intervention à <Ville>" (H2, with the page's short project title under it): the city's
// réalisation on a city page — its photos (same carousel as the réalisation pages), the page's own short text,
// the project facts and brands, and a link to the project.
export function VilleIntervention({
  city,
  project,
  title,
  text,
}: {
  city: string;
  project: Realisation & { page: NonNullable<Realisation["page"]> };
  title: string;
  text: string;
}) {
  const { page } = project;

  return (
    <section className="px-[1.3rem] pt-16 leading-[1.65] text-[#333] min-[769px]:px-8 min-[769px]:pt-20">
      <div className="mx-auto max-w-[68.75rem]">
        <div className="mb-8 text-center">
          <h2 className="mx-auto max-w-[53.125rem] font-poppins text-[1.6rem] leading-[1.2] font-bold tracking-[-0.5px] text-[#1a1a1a] min-[769px]:text-[2.2rem]">
            {/* The city name never breaks at one of its hyphens (Saint-Gély-du-Fesc), unless it is wider than the screen. */}
            Notre dernière intervention à <span className="inline-block max-w-full">{city}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[43.75rem] text-[1.05rem] text-[#555] min-[769px]:text-[1.15rem]">{title}</p>
        </div>

        <ProjectGallery photos={[project.image, ...page.photos]} />

        <div className="mt-10 grid gap-10 min-[900px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] min-[900px]:gap-14">
          <div>
            <p className="text-[1.05rem] text-[#555]">{text}</p>
            <Link
              href={realisationHref(project.slug)}
              className="mt-6 inline-flex items-center gap-2 font-semibold text-gold-dark transition-colors hover:text-navy"
            >
              Voir le projet en détail
              <svg width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          <aside className="self-start rounded-[1.125rem] bg-[#f8f9fa] p-6">
            {/* Project facts. */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-[0.95rem] max-[480px]:grid-cols-1">
              <div>
                <dt className={label}>Client</dt>
                <dd className="mt-1 font-semibold text-[#1a1a1a]">{page.client}</dd>
              </div>
              <div>
                <dt className={label}>Année</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold text-[#1a1a1a]">
                  <CalendarIcon />
                  {project.year}
                </dd>
              </div>
              <div>
                <dt className={label}>Lieu</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold text-gold-dark">
                  <PinIcon />
                  {project.location}
                </dd>
              </div>
              <div>
                <dt className={label}>Prestations</dt>
                <dd className="mt-1 font-semibold text-[#1a1a1a]">{project.tags.join(", ")}</dd>
              </div>
            </dl>

            {/* No brand listed for the project: the whole block is left out. */}
            {page.brands.length > 0 && (
              <>
            <p className={`${label} mt-7 border-t border-[#e5e7eb] pt-6`}>Marques installées</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {page.brands.map((brand) => (
                <li
                  key={brand.name}
                  className="flex h-14 min-w-[7.5rem] items-center justify-center rounded-xl border-[1.5px] border-[#e2e2e2] bg-white px-5"
                >
                  {brand.logo ? (
                    <Image
                      src={brand.logo.src}
                      alt={brand.name}
                      width={brand.logo.width}
                      sizes={`(min-width: 1537px) ${(brand.logo.width / 15.36).toFixed(2)}vw, ${brand.logo.width}px`}
                      height={brand.logo.height}
                      className="h-6 w-auto max-w-[6.875rem] object-contain"
                    />
                  ) : (
                    <span className="font-poppins text-[1.05rem] font-bold tracking-[0.5px] text-[#1a1a1a]">{brand.name}</span>
                  )}
                </li>
              ))}
            </ul>
              </>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
