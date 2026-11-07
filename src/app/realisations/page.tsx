import { DarkLogoOverlay } from "@/components/layout/DarkLogoOverlay";
import { RealisationCard } from "@/components/home/Realisations";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { CtaBanner } from "@/components/villes/CtaBanner";
import { pageMetadata } from "@/lib/metadata";
import { realisations, realisationsHref } from "@/lib/realisations";
import { site } from "@/lib/site";

// Every client project on one page (same cards as the homepage section), so each project page is linked
// from the menu, the footer and its breadcrumb, not only from the homepage.
export const metadata = pageMetadata({
  title: `Nos réalisations en alarme et vidéosurveillance | ${site.name}`,
  description:
    "Les installations d'alarme et de vidéosurveillance réalisées par Alarme Occitanie à Montpellier, dans l'Hérault et le Gard : photos, besoin du client et matériel posé.",
  path: realisationsHref,
});

export default function RealisationsPage() {
  return (
    <main className="leading-[1.65] text-[#333]">
      <DarkLogoOverlay />

      <section className="border-b border-[#eee] px-[1.2rem] pt-[5.5rem] pb-6 text-center min-[769px]:px-8 min-[769px]:pt-28 min-[769px]:pb-8">
        <span className="mb-[0.6rem] inline-block text-[0.75rem] font-semibold tracking-[3px] text-gold-dark uppercase">
          Travaux
        </span>
        <h1 className="mx-auto max-w-[900px] font-poppins text-[1.6rem] leading-[1.2] font-bold text-[#1a1a1a] min-[769px]:text-[2.2rem]">
          Nos réalisations en alarme et vidéosurveillance
        </h1>
        <p className="mx-auto mt-3 max-w-[640px] text-[1.02rem] text-[#555]">
          Les installations d&apos;alarme et de vidéosurveillance que nous avons réalisées pour des particuliers et des
          professionnels, à Montpellier, dans l&apos;Hérault et dans le Gard. Chaque projet présente le besoin du
          client, notre intervention et les photos du chantier.
        </p>
        <Breadcrumb
          items={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]}
          className="mt-4 [&_ol]:justify-center"
        />
      </section>

      <div className="px-8 pt-12 pb-16 max-[640px]:px-[1.2rem] max-[640px]:pt-8">
        {/* Same grid as the homepage section. */}
        <div className="mx-auto grid max-w-[1200px] grid-cols-3 gap-8 max-[968px]:grid-cols-2 max-[640px]:grid-cols-1 max-[640px]:gap-6 min-[1600px]:max-w-[1500px] min-[1600px]:gap-10 min-[2200px]:max-w-[1680px]">
          {realisations.map((project) => (
            <RealisationCard key={project.slug} project={project} heading="h2" />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-[1100px] min-[1600px]:max-w-[1250px]">
          <CtaBanner
            title="Vous avez un projet similaire ?"
            text="Nous étudions votre besoin et vous envoyons un devis gratuit, sans engagement."
          />
        </div>
      </div>
    </main>
  );
}
