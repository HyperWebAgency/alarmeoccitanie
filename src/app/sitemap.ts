import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { publishedRealisations, realisationHref, realisationsHref } from "@/lib/realisations";
import { villePages, zonesHref } from "@/lib/villes";
import { materielAjaxHref } from "@/lib/ajax";

// Add every new indexable page here (services, villes…).
const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/contact", priority: 0.8 },
  { path: "/mentions-legales", priority: 0.3 },
  { path: "/politique-confidentialite", priority: 0.3 },
  { path: "/conditions-generales", priority: 0.3 },
  { path: realisationsHref, priority: 0.7 },
  { path: materielAjaxHref, priority: 0.6 },
  ...publishedRealisations.map((r) => ({ path: realisationHref(r.slug), priority: 0.6 })),
  // City pages and their hub, once a city page is complete (pages under construction are noindex).
  ...villePages.filter((p) => !p.page.inProgress).map((p) => ({ path: p.href, priority: 0.8 })),
  ...(villePages.some((p) => !p.page.inProgress) ? [{ path: zonesHref, priority: 0.6 }] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
