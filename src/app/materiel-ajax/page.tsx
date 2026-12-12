import Link from "next/link";
import { DarkLogoOverlay } from "@/components/layout/DarkLogoOverlay";
import { ProductGrid } from "@/components/realisations/ProductGrid";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { CtaBanner } from "@/components/villes/CtaBanner";
import { ajaxCatalogue, materielAjaxHref } from "@/lib/ajax";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { alarmeAjaxHref } from "@/lib/villes";

// Every device of Ajax's Baseline range, with Ajax's official pictures (content: src/lib/ajax.ts).
// Built from pieces the site already has: the page header of /realisations, the section titles of
// /zones-intervention, the product cards of the job pages and the navy call-to-action box.
export const metadata = pageMetadata({
  title: `Matériel Ajax : alarmes, détecteurs, caméras | ${site.name}`,
  description:
    "Tout le matériel Ajax de la gamme Baseline installé par Alarme Occitanie autour de Montpellier : centrales d'alarme, détecteurs, sirènes, claviers, caméras et enregistreurs.",
  path: materielAjaxHref,
});

const h2 = "border-l-4 border-gold pl-[0.85rem] text-[1.35rem] leading-[1.3] font-bold text-[#1a1a1a]";
const label = "text-[0.75rem] font-semibold tracking-[0.09375rem] text-[#888] uppercase";

export default function MaterielAjaxPage() {
  return (
    <main className="leading-[1.65] text-[#333]">
      <DarkLogoOverlay />

      <section className="border-b border-[#eee] px-[1.2rem] pt-[7rem] pb-6 text-center min-[769px]:px-8 min-[769px]:pt-[8.5rem] min-[769px]:pb-8">
        <h1 className="mx-auto max-w-[56.25rem] font-poppins text-[1.6rem] leading-[1.2] font-bold text-[#1a1a1a] min-[769px]:text-[2.2rem]">
          Le matériel Ajax que nous installons
        </h1>
        <p className="mx-auto mt-3 max-w-[43.75rem] text-[1.02rem] text-[#555]">
          {site.name} installe le matériel Ajax de la gamme Baseline autour de Montpellier, dans l&apos;Hérault et
          dans le Gard. Voici tous les équipements de cette gamme, classés par famille : alarme, vidéosurveillance,
          détection incendie, confort et automatisation.
        </p>
        <Breadcrumb
          items={[{ label: "Accueil", href: "/" }, { label: "Matériel Ajax" }]}
          className="mt-4 [&_ol]:justify-center"
        />
      </section>

      <div className="mx-auto max-w-[68.75rem] px-[1.3rem] pt-10 pb-16 min-[769px]:px-8">
        {/* Shortcuts to the four families. */}
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.95rem] font-semibold">
          {ajaxCatalogue.map((family) => (
            <li key={family.id}>
              <a href={`#${family.id}`} className="text-[#1a1a1a] underline underline-offset-4 transition-colors hover:text-gold-dark">
                {family.title}
              </a>
            </li>
          ))}
        </ul>

        {ajaxCatalogue.map((family) => (
          <section key={family.id} id={family.id} className="mt-14 scroll-mt-32">
            <h2 className={h2}>{family.title}</h2>
            <p className="mt-3 max-w-[43.75rem] text-[#555]">{family.intro}</p>

            {family.groups.map((group) => (
              <div key={group.title} className="mt-9">
                <h3 className={`${label} border-t border-[#e5e7eb] pt-5`}>{group.title}</h3>
                <ProductGrid products={group.products} className="mt-4" />
              </div>
            ))}
          </section>
        ))}

        {alarmeAjaxHref && (
          <p className="mt-14 text-center text-[1.02rem] text-[#555]">
            Vous souhaitez faire poser une alarme Ajax ?{" "}
            <Link href={alarmeAjaxHref} className="font-semibold text-[#1a1a1a] underline underline-offset-4 transition-colors hover:text-gold-dark">
              Installation d&apos;alarme Ajax à Montpellier
            </Link>
          </p>
        )}

        <CtaBanner
          className="mt-10"
          title="Un projet avec du matériel Ajax ?"
          text="Nous étudions votre besoin et vous envoyons un devis gratuit, sans engagement."
        />
      </div>
    </main>
  );
}
