import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DarkLogoOverlay } from "@/components/layout/DarkLogoOverlay";
import { CalendarIcon, PinIcon } from "@/components/home/Realisations";
import { ProjectGallery } from "@/components/realisations/ProjectGallery";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";
import { quoteHref } from "@/lib/navigation";
import { publishedRealisations, realisationHref, realisationsHref } from "@/lib/realisations";
import { site } from "@/lib/site";

// One page per client project (template). Content lives in src/lib/realisations.ts.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedRealisations.map((r) => ({ slug: r.slug }));
}

const getProject = (slug: string) => publishedRealisations.find((r) => r.slug === slug);

export async function generateMetadata({ params }: PageProps<"/realisations/[slug]">) {
  const project = getProject((await params).slug);
  if (!project?.page) return {};
  return pageMetadata({
    title: project.page.metaTitle,
    description: project.page.metaDescription,
    path: realisationHref(project.slug),
  });
}

const label = "text-[0.75rem] font-semibold tracking-[0.09375rem] text-[#888] uppercase";
const h2 = "mb-4 border-l-4 border-gold pl-[0.85rem] text-[1.25rem] leading-[1.3] font-bold text-[#1a1a1a]";

export default async function RealisationPage({ params }: PageProps<"/realisations/[slug]">) {
  const project = getProject((await params).slug);
  if (!project?.page) notFound();
  const { page } = project;
  const photos = [project.image, ...page.photos];

  return (
    <main className="leading-[1.65] text-[#333]">
      <DarkLogoOverlay />

      <section className="border-b border-[#eee] px-[1.2rem] pt-[7rem] pb-6 text-center min-[769px]:px-8 min-[769px]:pt-[8.5rem] min-[769px]:pb-8">
        <h1 className="mx-auto max-w-[56.25rem] font-poppins text-[1.6rem] leading-[1.2] font-bold text-[#1a1a1a] min-[769px]:text-[2.2rem]">
          {/* The city name stays in one piece: a hyphenated name (Saint-Gély-du-Fesc) must not break at a hyphen. */}
          {project.title.split(project.city).map((part, i) => (
            <Fragment key={i}>
              {i > 0 && <span className="whitespace-nowrap">{project.city}</span>}
              {part}
            </Fragment>
          ))}
        </h1>
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Réalisations", href: realisationsHref },
            { label: project.city },
          ]}
          className="mt-3 [&_ol]:justify-center"
        />
      </section>

      <div className="mx-auto max-w-[68.75rem] px-[1.3rem] pt-8 pb-16 min-[769px]:px-8 min-[769px]:pt-10">
        {/* The photos are the heart of the page. */}
        <ProjectGallery photos={photos} />

        {/* Past 1600px the extra room goes to the aside (facts + brand logos, not body text):
            the text column's fraction shrinks so its line length stays roughly the same. */}
        <div className="mt-10 grid gap-10 min-[900px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] min-[900px]:gap-14">
          <div>
            <p className="text-[1.05rem] text-[#555]">{page.intro}</p>

            <h2 className={`${h2} mt-10`}>Le besoin du client</h2>
            <p className="text-[0.97rem] text-[#555]">{page.besoin}</p>

            <h2 className={`${h2} mt-10`}>Notre intervention</h2>
            <ul className="ml-6 list-disc text-[0.97rem] text-[#555] [&_li::marker]:text-gold">
              {page.intervention.map((step) => (
                <li key={step} className="mb-[0.55rem] pl-[0.2rem]">
                  {step}
                </li>
              ))}
            </ul>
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

        {/* The products used on this job (manufacturer pictures), when the project lists them. No tile behind the
            pictures (user, 2026-12-08): they sit straight on the page. */}
        {page.products && page.products.length > 0 && (
          <section className="mt-14">
            <h2 className={h2}>Le matériel installé</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 min-[640px]:grid-cols-3 min-[1000px]:grid-cols-4">
              {page.products.map((product) => (
                <li key={product.name}>
                  <div className="flex aspect-square items-center justify-center p-3">
                    <Image
                      src={product.image.src}
                      alt={product.image.alt}
                      width={product.image.width}
                      height={product.image.height}
                      sizes="(min-width: 1537px) 16vw, (min-width: 1000px) 250px, (min-width: 640px) 30vw, 45vw"
                      className="size-full object-contain"
                    />
                  </div>
                  {/* Centred under its picture (user, 2026-12-09): the pictures sit in the middle of their column. */}
                  <p className="mt-3 text-center text-[0.95rem] leading-[1.35] font-semibold text-[#1a1a1a]">{product.name}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Questions about this project. */}
        {page.faq && page.faq.length > 0 && (
          <section className="mt-14 max-w-[51.25rem]">
            <JsonLd data={faqSchema(page.faq)} />
            <h2 className={h2}>Questions sur ce projet</h2>
            <FaqAccordion items={page.faq} />
          </section>
        )}

        {/* Call to action. */}
        <section data-nav-dark className="mt-14 rounded-[1.125rem] bg-navy px-6 py-10 text-center text-white min-[769px]:px-12">
          <h2 className="font-poppins text-[1.5rem] leading-[1.25] font-bold min-[769px]:text-[1.8rem]">
            Vous avez un projet similaire ?
          </h2>
          <p className="mx-auto mt-3 max-w-[35rem] text-white/80">
            Alarme, vidéosurveillance, interphone : nous étudions votre besoin et vous envoyons un devis gratuit.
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
