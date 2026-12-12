import { notFound } from "next/navigation";
import { Brands } from "@/components/home/Brands";
import { QuoteFunnel } from "@/components/home/QuoteFunnel";
import { TrustBar } from "@/components/home/TrustBar";
import { CtaBanner } from "@/components/villes/CtaBanner";
import { VilleFaq } from "@/components/villes/VilleFaq";
import { VilleHero } from "@/components/villes/VilleHero";
import { VilleIntervention } from "@/components/villes/VilleIntervention";
import { VilleNeeds } from "@/components/villes/VilleNeeds";
import { VilleProducts } from "@/components/villes/VilleProducts";
import { VilleProjects } from "@/components/villes/VilleProjects";
import { pageMetadata } from "@/lib/metadata";
import { publishedRealisations } from "@/lib/realisations";
import { villePages, villeServices } from "@/lib/villes";

// City pages (template), served at the site root: /installation-alarme-anduze, /installation-videosurveillance-anduze…
// Content lives in src/lib/villes.ts. Only the slugs listed there exist; every other root URL is a 404
// (pages with their own folder, like /contact, always win over this route).
export const dynamicParams = false;

export function generateStaticParams() {
  return villePages.map((p) => ({ slug: p.slug }));
}

const getVillePage = (slug: string) => villePages.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  const entry = getVillePage((await params).slug);
  if (!entry) return {};
  return {
    ...pageMetadata({ title: entry.page.metaTitle, description: entry.page.metaDescription, path: entry.href }),
    // Page under construction: kept out of Google until it's complete (see `inProgress` in villes.ts).
    ...(entry.page.inProgress ? { robots: { index: false, follow: true } } : {}),
  };
}

// Built section by section: hero, client logos, what clients in the city were looking for, last intervention
// in the city, brands and the quote form (same sections as the homepage for the logos, brands and quote form),
// the call to action, and the city FAQ last. The Ajax page adds a grid of jobs and an equipment section.
export default async function VillePage({ params }: PageProps<"/[slug]">) {
  const entry = getVillePage((await params).slug);
  if (!entry) notFound();
  const { page, service, ville } = entry;
  const project = publishedRealisations.find((r) => r.slug === ville.realisations[0]);
  // Pages that present several jobs (the Ajax page): cards in the order given by the page.
  const projects = (page.projects?.slugs ?? []).flatMap((slug) => publishedRealisations.find((r) => r.slug === slug) ?? []);

  return (
    <main>
      <VilleHero
        page={page}
        image={page.image ?? villeServices[service].heroImage}
        sellingPoints={villeServices[service].sellingPoints}
      />
      <TrustBar />
      {page.projects && projects.length > 0 && (
        <VilleProjects title={page.projects.title} text={page.projects.text} projects={projects} />
      )}
      {page.needs && <VilleNeeds title={page.needs.title} city={ville.name} items={page.needs.items} />}
      {project?.page && page.intervention && (
        <VilleIntervention
          city={ville.name}
          project={{ ...project, page: project.page }}
          title={page.intervention.title}
          text={page.intervention.text}
        />
      )}
      {page.products && (
        <VilleProducts title={page.products.title} products={page.products.items} link={page.products.link} />
      )}
      {/* No link to the Ajax page from the Ajax page itself. */}
      <Brands ajaxLink={service !== "alarmeAjax"} />
      <QuoteFunnel />
      <div className="mx-auto max-w-[68.75rem] px-[1.3rem] pb-16 min-[769px]:px-8">
        <CtaBanner
          title={`Un projet ${villeServices[service].projet} à ${ville.name} ?`}
          text="Nous étudions votre besoin et vous envoyons un devis gratuit, sans engagement."
        />
      </div>
      {/* The FAQ always closes the page, right above the footer. */}
      {page.faq && page.faq.length > 0 && (
        <VilleFaq sujet={villeServices[service].sujet} city={ville.name} items={page.faq} />
      )}
    </main>
  );
}
