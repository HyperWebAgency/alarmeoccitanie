// City pages ("Installation d'alarme à <Ville>", "Installation de vidéosurveillance à <Ville>", and the brand
// page "Installation d'alarme Ajax à Montpellier", built on the same template) + the
// "Zones d'intervention" hub that lists them. One entry per city, one `pages` entry per service:
// each page is served at /<service slug prefix>-<city slug> (e.g. /installation-alarme-anduze).
// The shared sections are written once per service; each city adds its own local copy and real photos
// (no pages that only swap the city name — Google treats those as doorway pages).

import type { FaqItem } from "./faq";
import { products, type Photo, type Product } from "./realisations";

export type VilleService = "alarme" | "videosurveillance" | "alarmeAjax";

// The homepage hero photo: the default hero background of every city page that doesn't set its own `image`.
const homeHeroImage: Photo = {
  src: "/images/hero/installation-videosurveillance-alarme-montpellier.webp",
  alt: "Caméra de surveillance installée sur la façade d'une maison",
  width: 1536,
  height: 1024,
};

export const villeServices = {
  alarme: {
    label: "Alarme",
    slugPrefix: "installation-alarme",
    // "Un projet d'alarme à <Ville> ?" (CTA title).
    projet: "d'alarme",
    // "Vos questions sur l'alarme à <Ville>" (FAQ title).
    sujet: "l'alarme",
    heroImage: homeHeroImage,
    sellingPoints: [
      "Sans engagement et sans abonnement",
      "Garantie sur tout le matériel installé",
      "Entreprise locale, SAV disponible 7/7",
      "Alerte à distance sur smartphone",
      "Devis et déplacement gratuits",
    ],
  },
  videosurveillance: {
    label: "Vidéosurveillance",
    slugPrefix: "installation-videosurveillance",
    projet: "de vidéosurveillance",
    // "Vos questions sur les systèmes de sécurité à <Ville>": a searched keyword (user, 2026-11-03).
    sujet: "les systèmes de sécurité",
    // Every vidéosurveillance city page uses the homepage hero photo (user's choice, 2026-11-03).
    heroImage: homeHeroImage,
    sellingPoints: [
      "Sans engagement et sans abonnement",
      "Garantie sur tout le matériel installé",
      "Entreprise locale, SAV disponible 7/7",
      "Images en direct sur smartphone",
      "Devis et déplacement gratuits",
    ],
  },
  // Brand page on the city template (user, 2026-12-11): /installation-alarme-ajax-montpellier. One page only —
  // no « alarme Ajax <ville> » copies of the city pages (doorway pages).
  alarmeAjax: {
    label: "Alarme Ajax",
    slugPrefix: "installation-alarme-ajax",
    projet: "d'alarme Ajax",
    sujet: "l'alarme Ajax",
    heroImage: homeHeroImage,
    // The alarme page's selling points (all confirmed claims).
    sellingPoints: [
      "Sans engagement et sans abonnement",
      "Garantie sur tout le matériel installé",
      "Entreprise locale, SAV disponible 7/7",
      "Alerte à distance sur smartphone",
      "Devis et déplacement gratuits",
    ],
  },
} satisfies Record<VilleService, { label: string; slugPrefix: string; projet: string; sujet: string; heroImage: Photo; sellingPoints: string[] }>;

export type VilleNeed = { icon: string; title: string; text: string };

export type VillePage = {
  // Page under construction: noindex and left out of the sitemap. Remove once the page is complete.
  inProgress?: boolean;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  // Hero text under the H1: starts with the keyword.
  intro: string;
  // Hero background. Leave it out to use the service's default (the homepage hero photo).
  image?: Photo;
  // Which part of the background shows (CSS object-position), when the centre isn't right.
  imagePosition?: string;
  // Lighter dark filter over the photo, for bright photos that the homepage filter makes too dark.
  lightOverlay?: boolean;
  // "Notre dernière intervention" section, about the city's first réalisation (photos, facts and brands come
  // from it). Written for this page: not a copy of the réalisation page's text.
  intervention?: { title: string; text: string };
  // "Ce que recherchaient nos clients…" section (same layout as the homepage one), written for this city.
  needs?: { title: string; items: VilleNeed[] };
  // Several jobs shown as cards (same cards as /realisations), right under the client logos: for a page that
  // presents jobs done in several towns (the Ajax page). `slugs` from src/lib/realisations.ts, in display order.
  projects?: { title: string; text: string; slugs: string[] };
  // Equipment section (same product cards as the job pages' « Le matériel installé »).
  products?: { title: string; items: Product[]; link?: { label: string; href: string } };
  // City FAQ (accordion + FAQPage JSON-LD). Sourced figures only (SSMSI, INSEE, CNIL…), year and level stated
  // in the answer; questions must differ from the homepage FAQ, the réalisations and the city's other page.
  faq?: FaqItem[];
};

export type Ville = {
  slug: string;
  name: string;
  department: string;
  // Kept for later but not shown anywhere (pages, hub, sitemap).
  hidden?: boolean;
  // Projects done in or near the city (slugs from src/lib/realisations.ts), linked from its pages and the hub.
  realisations: string[];
  // Picture of the town for its card on /zones-intervention: with one, the card takes the photo design (user,
  // 2026-12-12) — photo on the top 30 % with the town's name on it, the rest below. `position` = which part of
  // the photo shows in that wide strip (CSS object-position). `credit` = photographer and licence of a picture
  // taken from Wikimedia Commons under a CC BY / BY-SA licence, which asks for that credit. It is NOT printed on
  // the card any more (user had the tags removed, 2026-12-13) and is not shown anywhere on the site for now.
  photo?: Photo & { position?: string; credit?: { label: string; href: string } };
  pages: Partial<Record<VilleService, VillePage>>;
};

const allVilles: Ville[] = [
  {
    slug: "anduze",
    name: "Anduze",
    department: "Gard (30)",
    // The user's own picture (photo-anduzea.webp from their Downloads, 2026-12-12), copied as it is: a wide
    // strip already. It replaced a Wikimedia Commons photo, so no `credit` here.
    photo: {
      src: "/images/villes/anduze-vue-panoramique.webp",
      alt: "Vue d'Anduze et du Gardon, entre les collines à l'entrée des Cévennes",
      width: 1086,
      height: 282,
    },
    realisations: ["installation-8-cameras-surveillance-villa-anduze"],
    pages: {
      alarme: {
        metaTitle: "Installation Alarme à Anduze | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installation d'alarme à Anduze (30) pour maison, villa et commerce : pose, mise en service et alerte sur smartphone. Sans abonnement, devis gratuit.",
        h1: "Installation d'alarme à Anduze",
        intro:
          "Installation d'alarme à Anduze et dans ses environs, pour votre maison, votre villa ou votre commerce. Nous posons et mettons en service votre système d'alarme, avec une alerte sur votre smartphone en cas d'intrusion.",
        image: {
          src: "/images/villes/installation-alarme-anduze-installateur.webp",
          alt: "Installation d'alarme à Anduze",
          width: 1672,
          height: 941,
        },
        // Keeps the installer in frame on phones (the hero is almost square there).
        imagePosition: "60% 50%",
        lightOverlay: true,
        needs: {
          title: "Ce que recherchaient nos clients pour leur alarme à Anduze",
          items: [
            {
              icon: "/images/icons/intrusion.svg",
              title: "Être alerté tout de suite sur son téléphone",
              text: "En cas d'intrusion, l'alerte arrive sur votre smartphone, où que vous soyez.",
            },
            {
              icon: "/images/icons/videosurveillance.svg",
              title: "Une alarme qui fonctionne avec leurs caméras",
              text: "Alarme et vidéosurveillance couplées : à Anduze, nous avons relié 8 caméras Dahua à l'alarme Ajax d'une villa.",
            },
            {
              icon: "/images/icons/particulier-professionnel.svg",
              title: "Pour la maison comme pour le commerce",
              text: "Une installation adaptée à chaque besoin, de la villa au local professionnel.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur qui se déplace à Anduze",
              text: "Nous intervenons à Anduze et dans ses environs. Devis et déplacement gratuits, sans abonnement obligatoire.",
            },
          ],
        },
        faq: [
          {
            question: "Les cambriolages sont-ils fréquents à Anduze ?",
            answer:
              "Le niveau du Gard est proche de la moyenne nationale : 2 629 cambriolages de logement y ont été enregistrés en 2025, soit environ 5,9 pour 1 000 logements, contre 5,6 en France, selon le ministère de l'Intérieur. Le chiffre propre à Anduze n'est pas publié, car les données des petites communes sont protégées par le secret statistique. Dans le Gard, ce nombre a baissé par rapport à 2024 (2 991).",
          },
          {
            question: "Comment protéger une résidence secondaire à Anduze ?",
            answer:
              "Avec une alarme qui vous prévient à distance, et en signalant votre absence aux forces de l'ordre. À Anduze, environ un logement sur sept est une résidence secondaire ou un logement occasionnel (14,8 % en 2023 selon l'Insee, contre 9,7 % en France). L'Opération Tranquillité Vacances, gratuite et possible toute l'année, couvre aussi les résidences secondaires en zone gendarmerie, pour une absence allant jusqu'à 12 mois.",
          },
          {
            question: "Qui est prévenu quand mon alarme se déclenche ?",
            answer:
              "Vous, directement sur votre smartphone, ainsi que les proches que vous ajoutez dans l'application. Avec une alarme Ajax, l'administrateur peut inviter d'autres utilisateurs, qui reçoivent eux aussi les alertes sur leur téléphone. Sur place, la sirène se déclenche en même temps. Si l'intrusion se confirme, c'est à vous d'appeler le 17 pour prévenir la police ou la gendarmerie.",
          },
          {
            question: "Mon chien ou mon chat va-t-il déclencher l'alarme ?",
            answer:
              "Pas forcément. Ajax propose des détecteurs de mouvement conçus pour ignorer les animaux jusqu'à 20 kg et 50 cm de hauteur, à condition d'être posés et réglés correctement, notamment à 2,4 m de haut. Un chat qui grimpe sur un meuble près du détecteur peut toutefois le déclencher : l'emplacement des détecteurs se choisit donc en fonction de vos animaux.",
          },
          {
            question: "Vous déplacez-vous à Anduze pour installer une alarme ?",
            answer:
              "Oui, nous intervenons à Anduze et dans ses environs, avec un devis et un déplacement gratuits. Nous venons en général dans la semaine, et le jour même en cas d'urgence. Pour une maison, la pose prend d'une demi-journée à une journée, jusqu'à 3 jours selon le projet, et aucun abonnement n'est obligatoire.",
          },
        ],
        intervention: {
          title: "Des caméras couplées à une alarme Ajax dans une villa à Anduze",
          text: "Dans cette villa d'Anduze, l'alarme Ajax était déjà en place. Nous l'avons complétée avec 8 caméras Dahua à détection humaine, couplées au système d'alarme. En cas d'intrusion, le flash lumineux et la sirène intégrés aux caméras dissuadent l'intrus avant qu'il n'atteigne la maison.",
        },
      },
      videosurveillance: {
        metaTitle: "Installation Vidéosurveillance à Anduze | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installation de vidéosurveillance à Anduze (30) : caméras de surveillance à détection humaine et images en direct sur smartphone. Devis gratuit.",
        h1: "Installation de vidéosurveillance à Anduze",
        intro:
          "Installation de vidéosurveillance à Anduze et dans ses environs : caméras de surveillance pour votre maison, votre villa ou votre commerce, avec vos images en direct sur smartphone. Nous avons récemment équipé une villa d'Anduze de 8 caméras Dahua à détection humaine.",
        needs: {
          title: "Ce que recherchaient nos clients pour leur caméra de surveillance à Anduze",
          items: [
            {
              icon: "/images/icons/videosurveillance.svg",
              title: "Repérer une personne, pas un animal",
              text: "Nos caméras à détection humaine distinguent une personne d'un animal ou d'un mouvement de végétation : moins de fausses alertes autour de la maison.",
            },
            {
              icon: "/images/icons/acces-a-distance-camera.svg",
              title: "Voir sa maison à distance",
              text: "Vos caméras en direct sur votre smartphone, où que vous soyez, ou directement sur place. Sans abonnement.",
            },
            {
              icon: "/images/icons/intrusion.svg",
              title: "Dissuader avant l'intrusion",
              text: "Flash lumineux et sirène intégrés à la caméra : l'intrus sait qu'il est repéré avant d'atteindre la maison.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur qui se déplace à Anduze",
              text: "Nous intervenons à Anduze et dans ses environs, avec un devis et un déplacement gratuits.",
            },
          ],
        },
        faq: [
          {
            question: "Ai-je le droit de filmer ma voiture garée devant chez moi ?",
            answer:
              "Non, pas si elle est garée sur la voie publique : la CNIL interdit aux particuliers de filmer la rue, même pour surveiller leur véhicule garé devant chez eux. Ce type de vol concerne aussi Anduze, où 16 vols dans les véhicules ont été enregistrés en 2025 selon le ministère de l'Intérieur. Une caméra peut en revanche surveiller une voiture garée dans votre cour, votre allée ou votre garage.",
          },
          {
            question: "Que faire si ma caméra filme un cambrioleur ?",
            answer:
              "Appelez le 17 si l'intrus est encore sur place, puis portez plainte à la gendarmerie en signalant que vous avez des enregistrements : les enquêteurs pourront vous les demander. Gardez une copie des images sans les modifier et évitez de les publier sur les réseaux sociaux. En cas de vol, déclarez aussi le sinistre à votre assureur dans les 2 jours ouvrés : vos images appuieront votre déclaration.",
          },
          {
            question: "Une caméra de surveillance peut-elle filmer chez le voisin ?",
            answer:
              "Non. Selon la CNIL, un particulier ne peut filmer que sa propriété, par exemple sa maison, son jardin ou son chemin d'accès privé, et doit respecter la vie privée de ses voisins et des passants. Si le champ d'une caméra déborde sur le terrain voisin, il faut la réorienter ou masquer la partie concernée de l'image dans ses réglages.",
          },
          {
            question: "Combien de caméras faut-il pour surveiller une maison ?",
            answer:
              "Tout dépend du nombre d'accès et de la configuration du terrain. À Anduze, nous avons posé 8 caméras Dahua pour surveiller les abords d'une villa, alors qu'une maison plus petite peut n'en demander que deux ou trois. Nous nous déplaçons gratuitement pour repérer les zones à couvrir, puis nous vous proposons le nombre de caméras adapté dans un devis gratuit.",
          },
        ],
        intervention: {
          title: "8 caméras à détection humaine pour une villa à Anduze",
          text: "Le propriétaire de cette villa à Anduze voulait repérer toute présence humaine aux abords de sa maison. Nous avons posé 8 caméras Dahua qui distinguent une personne d'un animal ou de la végétation, pour limiter les fausses alertes. Flash lumineux et sirène intégrés, couplage avec son alarme Ajax : l'intrus est repéré et dissuadé.",
        },
      },
    },
  },
  {
    slug: "mauguio",
    name: "Mauguio",
    department: "Hérault (34)",
    // Wikimedia Commons, « Mauguio arenes.JPG », by Fagairolles 34, CC BY-SA 4.0 (attribution required, hence `credit`).
    // Resized to 1280 px; fetched 2026-12-12 because the user asked for the photo card on every town.
    photo: {
      src: "/images/villes/mauguio-toits-arenes.webp",
      alt: "Les toits et les arènes de Mauguio, vus depuis la motte",
      width: 1280,
      height: 853,
      position: "50% 45%",
      credit: { label: "Photo : Fagairolles 34, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Mauguio_arenes.JPG" },
    },
    realisations: ["installation-camera-alarme-maison-mauguio"],
    // Vidéosurveillance only for Mauguio (user, 2026-11-30).
    pages: {
      videosurveillance: {
        metaTitle: "Installation Vidéosurveillance à Mauguio | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installation de vidéosurveillance à Mauguio et Carnon (34) : caméras de surveillance pour maison, appartement et commerce, images en direct sur smartphone. Devis gratuit.",
        h1: "Installation de vidéosurveillance à Mauguio",
        intro:
          "Installation de vidéosurveillance à Mauguio et à Carnon : caméras de surveillance pour votre maison, votre appartement ou votre commerce, avec vos images en direct sur smartphone. Nous avons récemment équipé la maison d'un particulier à Mauguio en vidéosurveillance et en alarme.",
        needs: {
          title: "Ce que recherchaient nos clients pour leur caméra de surveillance à Mauguio",
          items: [
            {
              icon: "/images/icons/videosurveillance.svg",
              title: "Vérifier ce qui se passe quand l'alarme sonne",
              text: "Caméra et alarme installées ensemble : quand un détecteur se déclenche, vous regardez la caméra sur votre téléphone pour savoir s'il s'agit d'une vraie intrusion.",
            },
            {
              icon: "/images/icons/acces-a-distance-camera.svg",
              title: "Garder un œil sur la maison à distance",
              text: "Vos images en direct sur votre smartphone, au travail comme en vacances. Sans abonnement.",
            },
            {
              icon: "/images/icons/maison.svg",
              title: "Surveiller l'intérieur comme l'extérieur",
              text: "Des caméras posées aux bons endroits : entrée, pièce de vie, jardin, accès au garage.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur proche de Mauguio",
              text: "Basés à Castelnau-le-Lez, nous intervenons à Mauguio et à Carnon dans la semaine, avec un devis et un déplacement gratuits.",
            },
          ],
        },
        // Written for this page (no brands, user 2026-12-01), from the facts of the Mauguio project.
        intervention: {
          title: "Une caméra qui enregistre 24 h/24 dans une maison à Mauguio",
          text: "Victime d'un vol, ce propriétaire de Mauguio nous a appelés la semaine même. Nous avons installé à l'intérieur de sa maison une caméra à détection de mouvement qui enregistre 24 h/24, ainsi qu'une alarme qui surveille chaque entrée et le parking.",
        },
        // Sourced (city-faq-researcher, 2026-11-30): SSMSI 2025 commune/département data, Insee 2023 (dossier
        // complet COM-34154, LOG T2/T3), CNIL "vidéosurveillance chez soi".
        faq: [
          {
            question: "Mauguio est-elle plus exposée aux cambriolages que la moyenne de l'Hérault ?",
            answer:
              "Non, Mauguio se situe un peu en dessous : 68 cambriolages de logement y ont été enregistrés en 2025, soit environ 5,3 pour 1 000 logements, contre 6,3 dans l'Hérault et 5,6 en France, selon les chiffres du ministère de l'Intérieur. Ce chiffre concerne toute la commune, Carnon compris. Il a baissé par rapport à 2024, année où 83 cambriolages avaient été enregistrés à Mauguio.",
          },
          {
            question: "Faut-il une connexion internet pour surveiller sa résidence secondaire à Carnon ?",
            answer:
              "Oui, pour voir vos caméras et recevoir les alertes sur votre smartphone, le système doit être relié à internet, par une box classique ou une box 4G. Sans connexion, les caméras continuent d'enregistrer sur place, mais les images ne se consultent qu'une fois dans le logement. C'est un point à prévoir à Mauguio, où près d'un logement sur trois est une résidence secondaire ou un logement occasionnel (31 % en 2023 selon l'Insee, contre 9,7 % en France).",
          },
          {
            question: "Peut-on installer une caméra de surveillance dans un appartement ?",
            answer:
              "Oui, à l'intérieur de votre logement, par exemple face à la porte d'entrée ou à la baie vitrée qui donne sur le balcon. Selon la CNIL, un particulier ne peut filmer que sa propriété : la caméra ne doit donc filmer ni le palier ou l'escalier de la résidence, ni la rue, ni chez les voisins. À Mauguio, plus d'un logement sur deux est un appartement (57 % en 2023 selon l'Insee, contre 44 % en France).",
          },
          {
            question: "Avez-vous déjà installé des caméras de surveillance à Mauguio ?",
            answer:
              "Oui : à Mauguio, nous avons posé un système de vidéosurveillance Dahua et une alarme Ajax dans la maison d'un particulier. Basés à Castelnau-le-Lez, nous intervenons dans toute la commune, Carnon compris, avec un devis et un déplacement gratuits, en général dans la semaine et le jour même en cas d'urgence. Pour une maison, la pose prend d'une demi-journée à une journée, jusqu'à 3 jours selon le projet, sans abonnement obligatoire.",
          },
        ],
      },
    },
  },
  {
    slug: "saint-gely-du-fesc",
    name: "Saint-Gély-du-Fesc",
    department: "Hérault (34)",
    // Wikimedia Commons, « Stgelyduf.JPG », by Adrien007, CC BY-SA 3.0 (attribution required, hence `credit`).
    // Resized to 1280 px; fetched 2026-12-12 because the user asked for the photo card on every town.
    photo: {
      src: "/images/villes/saint-gely-du-fesc-village.webp",
      alt: "Le village de Saint-Gély-du-Fesc au pied de ses collines boisées",
      width: 1280,
      height: 960,
      position: "50% 62%",
      credit: { label: "Photo : Adrien007, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Stgelyduf.JPG" },
    },
    realisations: ["installation-alarme-maison-saint-gely-du-fesc"],
    // Alarme only for Saint-Gély-du-Fesc (user, 2026-12-08).
    pages: {
      alarme: {
        metaTitle: "Installation Alarme à Saint-Gély-du-Fesc | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installation d'alarme à Saint-Gély-du-Fesc (34) : pose ou remplacement de votre alarme, pour maison et commerce, avec alerte sur smartphone. Sans abonnement, devis gratuit.",
        h1: "Installation d'alarme à Saint-Gély-du-Fesc",
        intro:
          // What we do, for the keyword — no mention of the job here (user, 2026-12-09): the job has its own section.
          "Installation d'alarme à Saint-Gély-du-Fesc pour votre maison, votre appartement ou votre commerce. Nous posons et mettons en service votre système d'alarme : détecteurs de mouvement, détecteurs d'ouverture, sirène et alerte sur votre smartphone en cas d'intrusion.",
        needs: {
          title: "Ce que recherchaient nos clients pour leur alarme à Saint-Gély-du-Fesc",
          items: [
            {
              icon: "/images/icons/alarme-intrusion.svg",
              title: "Remplacer une alarme devenue trop ancienne",
              text: "Un ancien système peut être remplacé entièrement : à Saint-Gély-du-Fesc, nous avons changé une alarme vieille de 12 ans.",
            },
            {
              icon: "/images/icons/tranquillite.svg",
              title: "Une alarme sans abonnement",
              text: "Aucun abonnement obligatoire, et une installation que nous adaptons à votre budget.",
            },
            {
              icon: "/images/icons/maison.svg",
              title: "Sécuriser chaque recoin de la maison",
              text: "Détecteurs de mouvement dans les pièces, détecteurs d'ouverture sur les fenêtres, sirènes intérieure et extérieure pour la dissuasion.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur proche de Saint-Gély-du-Fesc",
              text: "Basés à Castelnau-le-Lez, nous intervenons à Saint-Gély-du-Fesc dans la semaine, avec un devis et un déplacement gratuits.",
            },
          ],
        },
        // Written for this page (no brands, like Mauguio), from the facts of the Saint-Gély-du-Fesc project.
        intervention: {
          title: "Une alarme de 12 ans remplacée dans une maison à Saint-Gély-du-Fesc",
          text: "Cette propriétaire de Saint-Gély-du-Fesc voulait sécuriser sa maison sans abonnement, avec un budget très serré. Nous avons remplacé son alarme, vieille de 12 ans, par un système complet : 3 détecteurs de mouvement, des détecteurs d'ouverture sur les fenêtres, une sirène intérieure, une sirène extérieure, un clavier et une télécommande. Elle arme et désarme aussi son alarme depuis son téléphone.",
        },
        // Sourced (city-faq-researcher, 2026-12-08): SSMSI 2025 commune file (34255) and département file, Insee
        // 2023 dossier complet (LOG T3), the town's Tranquillité Vacances page, CVS 2019 report (2016-2018 averages).
        faq: [
          {
            question: "Combien de cambriolages y a-t-il à Saint-Gély-du-Fesc ?",
            answer:
              "En 2025, 29 cambriolages de logement ont été enregistrés à Saint-Gély-du-Fesc, selon les chiffres du ministère de l'Intérieur, soit environ 6,3 pour 1 000 logements. C'est le même niveau que la moyenne de l'Hérault (6,3) et un peu au-dessus de la moyenne nationale (5,6). Le nombre varie d'une année à l'autre : 22 cambriolages avaient été enregistrés dans la commune en 2023, puis 39 en 2024.",
          },
          {
            question: "Comment protéger sa maison pendant les vacances à Saint-Gély-du-Fesc ?",
            answer:
              "En gardant l'alarme en marche et en signalant votre absence à la police municipale. L'Opération Tranquillité Vacances de Saint-Gély-du-Fesc est gratuite et fonctionne toute l'année : les policiers municipaux passent près de votre domicile, de jour comme de nuit. Prévenez-les au moins 7 jours avant votre départ. Pendant votre absence, les alertes de l'alarme arrivent sur votre smartphone et sur celui des proches que vous avez ajoutés.",
          },
          {
            question: "Par où les cambrioleurs entrent-ils dans une maison ?",
            answer:
              "Le plus souvent par une porte. Selon l'enquête nationale de victimation de l'Insee et du ministère de l'Intérieur, les cambrioleurs ont forcé ou tenté de forcer une porte dans 64 % des cambriolages et tentatives, une fenêtre dans 23 % des cas, et ont escaladé un balcon, une clôture ou une grille dans 18 % des cas (moyenne 2016-2018). C'est pourquoi une alarme surveille les portes et fenêtres avec des détecteurs d'ouverture, et l'intérieur avec des détecteurs de mouvement.",
          },
          {
            question: "Une maison est-elle plus cambriolée qu'un appartement ?",
            answer:
              "Non, pas plus souvent : selon l'enquête nationale de victimation de l'Insee et du ministère de l'Intérieur, 1,8 % des ménages vivant dans une maison individuelle ont subi un cambriolage ou une tentative chaque année entre 2016 et 2018, autant que ceux vivant en appartement. Bon à savoir à Saint-Gély-du-Fesc, où quatre logements sur cinq sont des maisons (81,5 % en 2023 selon l'Insee, contre 46,9 % dans l'Hérault).",
          },
          {
            question: "Intervenez-vous à Saint-Gély-du-Fesc pour installer une alarme ?",
            answer:
              "Oui : nous avons déjà installé dans une maison de Saint-Gély-du-Fesc une alarme avec détecteurs de mouvement, détecteurs d'ouverture sur les fenêtres et sirènes intérieure et extérieure. Basés à Castelnau-le-Lez, nous venons en général dans la semaine, le jour même en cas d'urgence, avec un devis et un déplacement gratuits. Pour une maison, la pose prend d'une demi-journée à une journée, jusqu'à 3 jours selon le projet, et aucun abonnement n'est obligatoire.",
          },
        ],
      },
    },
  },
  {
    slug: "palavas-les-flots",
    name: "Palavas-les-Flots",
    department: "Hérault (34)",
    // Wikimedia Commons, « Palavas-les-flots en 2016.jpg », by Jean-Paul Corlin, CC BY-SA 4.0 (attribution required, hence `credit`).
    // Resized to 1280 px; fetched 2026-12-12 because the user asked for the photo card on every town.
    photo: {
      src: "/images/villes/palavas-les-flots-canal-bateaux.webp",
      alt: "Le canal et les bateaux de pêche à Palavas-les-Flots",
      width: 1280,
      height: 960,
      position: "50% 45%",
      credit: { label: "Photo : Jean-Paul Corlin, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Palavas-les-flots_en_2016.jpg" },
    },
    realisations: ["camera-axis-ecran-entree-commerce-palavas-les-flots"],
    // Vidéosurveillance only for Palavas-les-Flots (user, 2026-12-11).
    pages: {
      videosurveillance: {
        // Target keyword given by the user (2026-12-11): « installateur vidéosurveillance Palavas-les-Flots ».
        // The URL and the H1 say « installation » (the pattern of every city page); the title, the description
        // and the hero text say « installateur », so the page carries both wordings.
        metaTitle: "Installateur Vidéosurveillance à Palavas-les-Flots | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installateur de vidéosurveillance à Palavas-les-Flots (34) : caméras de surveillance pour maison, appartement et commerce, images en direct sur smartphone. Devis gratuit.",
        h1: "Installation de vidéosurveillance à Palavas-les-Flots",
        intro:
          // What we do, for the keyword — no mention of the job here (user, 2026-12-09): the job has its own section.
          "Installateur de vidéosurveillance à Palavas-les-Flots, pour votre maison, votre appartement ou votre commerce. Nous posons et mettons en service vos caméras de surveillance, à l'intérieur comme à l'extérieur, avec vos images en direct sur votre smartphone.",
        needs: {
          title: "Ce que recherchaient nos clients pour leur caméra de surveillance à Palavas-les-Flots",
          items: [
            {
              // Not « Montrer aux clients qu'ils sont filmés » (user, 2026-12-11: "a bit weird"), and not a
              // commerce-only heading either (same day, about Lunel: a pro-only need makes "everybody think we
              // do professional work only").
              icon: "/images/icons/particulier-professionnel.svg",
              title: "Dissuader le vol, à la maison comme au commerce",
              text: "Une caméra visible dès l'entrée, chez un particulier comme chez un professionnel. À Palavas-les-Flots, nous avons aussi installé à l'entrée d'un commerce un écran qui affiche l'image en direct.",
            },
            {
              icon: "/images/icons/acces-a-distance-camera.svg",
              title: "Voir ses caméras à distance",
              text: "Vos images en direct sur votre smartphone, que vous soyez sur place, chez vous ou en déplacement. Sans abonnement.",
            },
            {
              icon: "/images/icons/residence-secondaire.svg",
              title: "Surveiller un logement quand on n'y est pas",
              text: "Résidence principale ou secondaire : vos caméras veillent sur votre logement pendant votre absence.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur proche de Palavas-les-Flots",
              text: "Basés à Castelnau-le-Lez, nous intervenons à Palavas-les-Flots dans la semaine, avec un devis et un déplacement gratuits.",
            },
          ],
        },
        // Written for this page (no brands, like Mauguio), from the facts of the Palavas-les-Flots project.
        intervention: {
          title: "Une caméra et un écran à l'entrée d'un commerce à Palavas-les-Flots",
          text: "Ce commerce de Palavas-les-Flots voulait que les clients qui entrent voient qu'ils sont filmés. Nous avons posé une caméra dôme face à l'entrée et, juste en dessous, un écran qui affiche son image en direct : chaque personne qui passe la porte se voit à l'écran.",
        },
        // Sourced (city-faq-researcher, 2026-12-11; figures re-checked in the downloaded files): SSMSI 2025
        // commune file (34192: 52 / 43 / 37 burglaries in 2023 / 2024 / 2025, 8 625 dwellings) and département
        // file, Insee 2023 dossier complet COM-34192 (LOG T1: 4 286 résidences secondaires out of 8 526 dwellings),
        // Insee « fiche logements » (furnished tourist rentals count as résidences secondaires), CNIL Direct
        // (camera inside a rented dwelling), CNIL « chez soi » and CNIL « commerces » (how long images are kept).
        // Left out on purpose: « à quoi sert l'écran à l'entrée d'un magasin » (it is the job page's own question).
        faq: [
          {
            question: "Quel est le taux de cambriolage à Palavas-les-Flots ?",
            answer:
              "Environ 4,3 pour 1 000 logements en 2025 : 37 cambriolages de logement ont été enregistrés à Palavas-les-Flots cette année-là, contre 6,3 pour 1 000 dans l'Hérault et 5,6 en France, selon les chiffres du ministère de l'Intérieur. Ce taux est calculé sur l'ensemble des logements de la commune, résidences secondaires comprises. Le nombre a baissé deux années de suite : 52 cambriolages en 2023, 43 en 2024, puis 37 en 2025.",
          },
          {
            question: "Peut-on installer une caméra dans une location saisonnière ?",
            answer:
              "Non, pas à l'intérieur d'un logement loué : selon la CNIL, cela porterait une atteinte disproportionnée à la vie privée des locataires. En revanche, vous pouvez filmer l'intérieur d'un logement que vous occupez vous-même, comme tout particulier chez lui. C'est un point à connaître à Palavas-les-Flots, où un logement sur deux est une résidence secondaire, catégorie qui inclut selon l'Insee les meublés loués aux vacanciers (50,3 % en 2023, contre 9,7 % en France).",
          },
          {
            question: "Combien de temps sont conservées les images de vidéosurveillance d'un magasin ?",
            answer:
              "Un mois au maximum, en principe, selon la CNIL. La durée doit correspondre au but des caméras, et non à la seule capacité de stockage de l'enregistreur : en règle générale, quelques jours suffisent pour vérifier ce qui s'est passé après un incident. Si une procédure judiciaire est engagée, après une plainte par exemple, les images utiles peuvent être extraites et conservées le temps de la procédure.",
          },
          {
            question: "Avez-vous déjà installé des caméras de surveillance à Palavas-les-Flots ?",
            answer:
              "Oui : dans un commerce de Palavas-les-Flots, nous avons installé une caméra dôme Axis face à l'entrée, ainsi qu'un écran sur lequel les clients qui entrent voient qu'ils sont filmés. Basés à Castelnau-le-Lez, nous venons en général dans la semaine, le jour même en cas d'urgence, avec un devis et un déplacement gratuits. Pour une maison, la pose prend d'une demi-journée à une journée, jusqu'à 3 jours selon le projet ; pour un commerce, tout dépend du projet, du matériel et du nombre de caméras. Aucun abonnement n'est obligatoire.",
          },
        ],
      },
    },
  },
  {
    slug: "lunel",
    name: "Lunel",
    department: "Hérault (34)",
    // Wikimedia Commons, « Lovely tower of the ancient church of Lunel - panoramio.jpg », by Henk Monster, CC BY 3.0 (attribution required, hence `credit`).
    // Resized to 1280 px; fetched 2026-12-12 because the user asked for the photo card on every town.
    photo: {
      src: "/images/villes/lunel-eglise-facade-clocher.webp",
      alt: "Façade et clocher de l'église de Lunel",
      width: 1280,
      height: 850,
      position: "50% 28%",
      credit: { label: "Photo : Henk Monster, CC BY 3.0", href: "https://commons.wikimedia.org/wiki/File:Lovely_tower_of_the_ancient_church_of_Lunel_-_panoramio.jpg" },
    },
    realisations: ["6-cameras-surveillance-4mp-entreprise-lunel"],
    // Vidéosurveillance only for Lunel (user, 2026-12-11: « Installation vidéosurveillance Lunel »).
    pages: {
      videosurveillance: {
        // Two more keywords asked by the user (2026-12-13) on top of the main one: « installateur
        // vidéosurveillance » and « installation caméra sécurité à Lunel ». The title, the H1 and the URL keep the
        // main one; the description, the hero text, the needs heading and its last point carry the two others.
        metaTitle: "Installation Vidéosurveillance à Lunel | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installateur de vidéosurveillance à Lunel (34) : installation de caméras de sécurité pour maison, commerce et entreprise, alertes sur smartphone. Devis gratuit.",
        h1: "Installation de vidéosurveillance à Lunel",
        intro:
          // What we do, for the keyword — no mention of the job here (user, 2026-12-09): the job has its own section.
          "Installation de vidéosurveillance à Lunel, pour votre maison, votre commerce ou votre entreprise. Installateur de vidéosurveillance, nous posons et mettons en service vos caméras de sécurité, avec vos images en direct sur votre smartphone et une alerte dès qu'un mouvement est détecté.",
        needs: {
          title: "Ce que recherchaient nos clients pour l'installation de leur caméra de sécurité à Lunel",
          items: [
            {
              // Needs speak to homes AND businesses (user, 2026-12-11: « Savoir qui s'approche de ses locaux »
              // made "everybody think we do professional work only"), even though the Lunel job was for a company.
              icon: "/images/icons/particulier-professionnel.svg",
              title: "Savoir qui s'approche de sa maison ou de ses locaux",
              text: "Des caméras aux entrées et autour du bâtiment, chez un particulier comme chez un professionnel. À Lunel, nous en avons posé 6 pour un client qui constatait des visites suspectes.",
            },
            {
              icon: "/images/icons/intrusion.svg",
              title: "Être alerté dès qu'un mouvement est détecté",
              text: "Quand une caméra détecte un mouvement, l'alerte arrive en temps réel sur votre smartphone.",
            },
            {
              icon: "/images/icons/acces-a-distance-camera.svg",
              title: "Voir ses caméras à distance",
              text: "Vos caméras en direct sur votre téléphone, depuis chez vous ou en déplacement. Sans abonnement.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur de vidéosurveillance proche de Lunel",
              text: "Basés à Castelnau-le-Lez, nous intervenons à Lunel dans la semaine, avec un devis et un déplacement gratuits.",
            },
          ],
        },
        // Written for this page (no brands, like Mauguio), from the facts of the Lunel project.
        intervention: {
          title: "6 caméras pour surveiller les locaux d'une entreprise à Lunel",
          text: "Cette entreprise de Lunel voyait des personnes venir jusqu'à ses portes, puis repartir. Nous avons posé 6 caméras 4 MP autour de ses locaux, pour qu'elle voie tout ce qui s'y passe. Les images se consultent à distance, et une alerte arrive en temps réel dès qu'un mouvement est détecté.",
        },
        // Sourced (city-faq-researcher, 2026-12-11; figures and CNIL sentences re-checked in the downloaded
        // files): SSMSI 2025 commune file (34145: 96 / 71 / 71 / 54 burglaries in 2022–2025, 12 660 dwellings,
        // 54 = lowest since 2016) and département file, Insee dossier complet COM-34145 (LOG T3 RP2023: 7 185
        // houses out of 12 705 dwellings; RES T1: 1 079 établissements employeurs fin 2024), CNIL
        // « vidéosurveillance au travail » and « chez soi ».
        // The list of accesses in « Où placer… » is general advice, not a sourced fact (flagged to the user).
        faq: [
          {
            question: "Les cambriolages sont-ils en baisse à Lunel ?",
            answer:
              "Oui : 54 cambriolages de logement ont été enregistrés à Lunel en 2025, contre 71 en 2023 comme en 2024, et 96 en 2022, selon les chiffres du ministère de l'Intérieur. C'est le nombre le plus bas enregistré dans la commune depuis 2016, première année publiée. Cela représente environ 4,3 cambriolages pour 1 000 logements, contre 6,3 dans l'Hérault et 5,6 en France la même année.",
          },
          {
            question: "Que peut-on filmer avec des caméras de surveillance dans une entreprise ?",
            answer:
              "Les accès et les zones de stockage, mais pas les salariés à leur poste. Selon la CNIL, les caméras d'une entreprise peuvent filmer les entrées et sorties des bâtiments, les issues de secours, les voies de circulation et les zones où sont entreposés marchandises ou biens de valeur. Elles ne doivent filmer ni les zones de pause, ni les toilettes, ni les employés à leur poste, sauf cas particulier : devant une caisse, elles visent la caisse plutôt que le caissier. À Lunel, l'Insee recensait 1 079 établissements employeurs fin 2024.",
          },
          {
            question: "Où placer ses caméras de surveillance extérieures ?",
            answer:
              "Face aux accès : portail, allée, porte d'entrée, porte de garage et baies vitrées. Orientez chaque caméra vers votre terrain : selon la CNIL, un particulier peut filmer son jardin et son chemin d'accès privé, mais pas la voie publique. La question concerne une majorité de logements à Lunel : 56,6 % sont des maisons en 2023 selon l'Insee, contre 46,9 % dans l'Hérault et 54,7 % en France.",
          },
          {
            question: "Avez-vous déjà installé des caméras de surveillance à Lunel ?",
            answer:
              "Oui : nous avons équipé une entreprise de Lunel qui constatait des visites suspectes, des personnes venant jusqu'à ses portes avant de repartir. Nous y avons posé 6 caméras 4 MP pour couvrir l'ensemble du site : les images se consultent à distance, et une alerte arrive en temps réel dès qu'un mouvement est détecté. Basés à Castelnau-le-Lez, nous venons en général dans la semaine, le jour même en cas d'urgence, avec un devis et un déplacement gratuits et sans abonnement obligatoire.",
          },
        ],
      },
    },
  },
  {
    slug: "saint-mathieu-de-treviers",
    name: "Saint-Mathieu-de-Tréviers",
    department: "Hérault (34)",
    // Wikimedia Commons, « Saint Mathieu de Tréviers depuis le chemin du château de Montferrand 2020 02.jpg », by Stclementader, CC0 (no attribution required).
    // Resized to 1280 px; fetched 2026-12-12 because the user asked for the photo card on every town.
    photo: {
      src: "/images/villes/saint-mathieu-de-treviers-village.webp",
      alt: "Le village de Saint-Mathieu-de-Tréviers vu depuis le chemin du château de Montferrand",
      width: 1280,
      height: 491,
      position: "50% 45%",
    },
    realisations: ["alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers"],
    // Two pages for Saint-Mathieu-de-Tréviers (user, 2026-12-11): alarme and vidéosurveillance.
    // Both speak to homes AND businesses (user, same day), though the job there was in a house.
    pages: {
      alarme: {
        metaTitle: "Installation Alarme à Saint-Mathieu-de-Tréviers | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installation d'alarme à Saint-Mathieu-de-Tréviers (34), pour particuliers et professionnels : remplacement ou pose d'un système neuf, détecteurs à prise de photo, alerte sur smartphone. Devis gratuit.",
        h1: "Installation d'alarme à Saint-Mathieu-de-Tréviers",
        intro:
          // What we do, for the keyword — no mention of the job here (user, 2026-12-09): the job has its own section.
          "Installation d'alarme à Saint-Mathieu-de-Tréviers, pour les particuliers comme pour les professionnels. Nous remplaçons votre ancienne alarme ou posons un système neuf, avec détecteurs de mouvement à prise de photo, détecteurs d'ouverture et alerte sur votre smartphone.",
        needs: {
          title: "Ce que recherchaient nos clients pour leur alarme à Saint-Mathieu-de-Tréviers",
          items: [
            {
              icon: "/images/icons/alarme-intrusion.svg",
              title: "Une alarme qui prend une photo quand elle se déclenche",
              text: "Des détecteurs de mouvement avec prise de photo, à l'intérieur comme à l'extérieur.",
            },
            {
              icon: "/images/icons/intrusion.svg",
              title: "Protéger chaque point d'entrée",
              text: "Un détecteur d'ouverture sur les portes et les fenêtres : à Saint-Mathieu-de-Tréviers, nous en avons protégé jusqu'à 10 sur une même installation.",
            },
            {
              icon: "/images/icons/particulier-professionnel.svg",
              title: "Pour la maison comme pour les locaux professionnels",
              text: "Une installation adaptée à chaque lieu, que nous posons neuve ou en remplacement d'une ancienne alarme.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur proche de Saint-Mathieu-de-Tréviers",
              text: "Basés à Castelnau-le-Lez, nous intervenons à Saint-Mathieu-de-Tréviers dans la semaine, avec un devis et un déplacement gratuits.",
            },
          ],
        },
        // Written for this page (no brands, like Mauguio), from the facts of the Saint-Mathieu-de-Tréviers project.
        intervention: {
          title: "Une alarme avec détecteurs à prise de photo dans une maison à Saint-Mathieu-de-Tréviers",
          text: "Dans cette maison de Saint-Mathieu-de-Tréviers, nous avons remplacé l'alarme en place par un système neuf : des détecteurs de mouvement avec prise de photo et des détecteurs d'ouverture sur les points d'entrée, jusqu'à 10. L'alarme fonctionne avec les 3 caméras de la maison : si quelqu'un franchit la ligne d'intrusion, la sirène se déclenche.",
        },
        // Sourced (city-faq-researcher, 2026-12-11; figures re-checked in the downloaded files): SSMSI 2025
        // commune file (34276: 13 / 9 / 6 burglaries in 2023–2025, 27 in 2018, 2 139 dwellings, 6 = lowest since
        // 2016) and département file, Insee dossier complet COM-34276 (LOG T3 RP2023: 1 622 houses out of 2 181
        // dwellings; LOG T5: 924 of 2 040 main residences with 5 rooms or more), ministère de l'Intérieur
        // « Ma Sécurité » (what to do after a burglary). The vidéosurveillance page uses other figures on purpose.
        // To confirm with the user: the detector's photo is viewable on the smartphone (question 3).
        faq: [
          {
            question: "Y a-t-il beaucoup de cambriolages à Saint-Mathieu-de-Tréviers ?",
            answer:
              "Non, moins qu'en moyenne : 6 cambriolages de logement y ont été enregistrés en 2025, soit environ 2,8 pour 1 000 logements, contre 6,3 dans l'Hérault et 5,6 en France, selon les chiffres du ministère de l'Intérieur. C'est le nombre le plus bas enregistré dans la commune depuis 2016, première année publiée. Sur une commune de cette taille, il varie toutefois beaucoup d'une année à l'autre : 13 en 2023, 9 en 2024, et jusqu'à 27 en 2018.",
          },
          {
            question: "Quelle alarme choisir pour une maison ?",
            answer:
              "Une alarme qui surveille à la fois les accès et l'intérieur : des détecteurs d'ouverture sur les portes et fenêtres, des détecteurs de mouvement dans les pièces, une sirène et des alertes sur votre smartphone. Le nombre de détecteurs dépend ensuite du nombre d'accès et de pièces. À Saint-Mathieu-de-Tréviers, près de trois logements sur quatre sont des maisons (74,4 % en 2023 selon l'Insee, contre 46,9 % dans l'Hérault), et 45,3 % des résidences principales comptent 5 pièces ou plus, contre 27,6 % dans le département.",
          },
          {
            question: "Que faire si mon alarme se déclenche pendant mon absence ?",
            answer:
              "Vérifiez d'abord sur votre smartphone ce qui l'a déclenchée, grâce à la photo prise par le détecteur de mouvement si votre alarme en est équipée, ou à l'image de vos caméras. S'il s'agit d'une intrusion, appelez le 17 immédiatement, comme le recommande le ministère de l'Intérieur. Une fois chez vous, ne touchez à rien, sans nettoyer ni ranger, afin de préserver les traces pour les forces de l'ordre. Vous pourrez ensuite porter plainte en ligne ou sur place.",
          },
          {
            question: "Intervenez-vous à Saint-Mathieu-de-Tréviers pour installer une alarme ?",
            answer:
              "Oui : à Saint-Mathieu-de-Tréviers, nous avons remplacé l'ancienne alarme d'une maison par un système neuf, avec des détecteurs de mouvement qui prennent une photo, des détecteurs d'ouverture protégeant jusqu'à 10 points d'entrée et une sirène. Basés à Castelnau-le-Lez, nous venons en général dans la semaine, le jour même en cas d'urgence, avec un devis et un déplacement gratuits. Pour une maison, la pose prend d'une demi-journée à une journée, jusqu'à 3 jours selon le projet ; pour un local professionnel, tout dépend du projet et du matériel. Aucun abonnement n'est obligatoire.",
          },
        ],
      },
      videosurveillance: {
        metaTitle: "Installation Vidéosurveillance à Saint-Mathieu-de-Tréviers | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installation de vidéosurveillance à Saint-Mathieu-de-Tréviers (34), pour particuliers et professionnels : caméras jusqu'en 4K, enregistreur et images en direct sur smartphone. Devis gratuit.",
        h1: "Installation de vidéosurveillance à Saint-Mathieu-de-Tréviers",
        intro:
          "Installation de vidéosurveillance à Saint-Mathieu-de-Tréviers, pour votre maison comme pour vos locaux professionnels. Nous posons des caméras de surveillance jusqu'en 4K, avec enregistreur, détection de mouvement et images en direct sur votre smartphone.",
        needs: {
          title: "Ce que recherchaient nos clients pour leur caméra de surveillance à Saint-Mathieu-de-Tréviers",
          items: [
            {
              icon: "/images/icons/videosurveillance.svg",
              title: "Des images nettes, jusqu'en 4K",
              text: "Des caméras 8 MP (4K) : à Saint-Mathieu-de-Tréviers, nous en avons posé 3 sur une même propriété.",
            },
            {
              icon: "/images/icons/intrusion.svg",
              title: "Faire sonner la sirène si quelqu'un franchit une limite",
              text: "Une ligne d'intrusion est tracée dans l'image de la caméra : si quelqu'un la franchit, la sirène se déclenche.",
            },
            {
              icon: "/images/icons/particulier-professionnel.svg",
              title: "Retrouver ce qui s'est passé, chez soi comme au travail",
              text: "Un enregistreur conserve tous les mouvements détectés par les caméras, chez un particulier comme chez un professionnel.",
            },
            {
              icon: "/images/icons/installateur-local.svg",
              title: "Un installateur proche de Saint-Mathieu-de-Tréviers",
              text: "Basés à Castelnau-le-Lez, nous nous déplaçons à Saint-Mathieu-de-Tréviers dans la semaine. Devis et déplacement gratuits, sans abonnement obligatoire.",
            },
          ],
        },
        intervention: {
          title: "3 caméras 4K reliées à l'alarme d'une maison à Saint-Mathieu-de-Tréviers",
          text: "Nous avons posé 3 caméras 8 MP (4K) sur cette maison de Saint-Mathieu-de-Tréviers, avec un enregistreur qui enregistre tous les mouvements. Les caméras détectent les mouvements et surveillent une ligne d'intrusion : si quelqu'un la franchit, une commande est envoyée à la sirène de l'alarme, qui se déclenche.",
        },
        // Sourced (city-faq-researcher, 2026-12-11; figures re-checked): SSMSI 2025 commune file (34276: 9 / 6 / 5
        // thefts from vehicles in 2023–2025, population 4 979) and département file, Insee dossier complet
        // COM-34276 (LOG T12: 55,0 % of households with 2 cars or more; LOG T13: 79,2 % of main residences with
        // a reserved parking space), CNIL « chez soi », article 427 of the Code de procédure pénale (free proof).
        faq: [
          {
            question: "Les vols dans les voitures sont-ils fréquents à Saint-Mathieu-de-Tréviers ?",
            answer:
              "Assez peu : 5 vols dans des véhicules y ont été enregistrés en 2025, soit environ 1 pour 1 000 habitants, contre 5,4 dans l'Hérault et 3,4 en France, selon les chiffres du ministère de l'Intérieur. Les voitures y sont pourtant nombreuses : 55 % des ménages en ont au moins deux, contre 31,9 % dans l'Hérault, et 79,2 % des résidences principales disposent d'un garage, d'un box ou d'une place réservée (Insee, 2023). Selon la CNIL, une caméra peut surveiller cet emplacement s'il se trouve sur votre propriété.",
          },
          {
            question: "Une caméra 4K, c'est combien de mégapixels ?",
            answer:
              "Environ 8 mégapixels : une image 4K, ou Ultra HD, mesure 3840 × 2160 pixels, soit près de 8,3 millions de pixels. C'est quatre fois plus qu'une image Full HD (1920 × 1080 pixels, environ 2 MP) et plus de deux fois plus qu'une caméra 4 MP. Sur un enregistrement, vous pouvez donc zoomer davantage sur une partie de l'image, par exemple une silhouette au fond du terrain, avant qu'elle ne devienne floue.",
          },
          {
            question: "Une vidéo de surveillance peut-elle servir de preuve en cas de vol ?",
            answer:
              "Oui. En matière pénale, la preuve est en principe libre : selon le Code de procédure pénale, une infraction peut être établie par tout mode de preuve, et le juge en apprécie la valeur après un débat contradictoire. Les images de vos caméras peuvent donc appuyer votre plainte, aux côtés des constatations des enquêteurs, pour un vol comme pour une dégradation. Pensez à mentionner l'enregistrement au moment de porter plainte, en ligne ou sur place.",
          },
          {
            question: "Avez-vous déjà installé des caméras de surveillance à Saint-Mathieu-de-Tréviers ?",
            answer:
              "Oui : dans une maison de Saint-Mathieu-de-Tréviers, nous avons posé 3 caméras 8 MP (4K) et un enregistreur qui enregistre chaque mouvement. Les caméras détectent les mouvements et le franchissement d'une ligne d'intrusion : si quelqu'un la traverse, la sirène de l'alarme se déclenche. Basés à Castelnau-le-Lez, nous intervenons en général dans la semaine, le jour même en cas d'urgence, avec un devis et un déplacement gratuits. Pour un commerce ou une entreprise, la durée de pose dépend du projet, du matériel et du nombre de caméras. Vous suivez vos images sur smartphone, sans abonnement obligatoire.",
          },
        ],
      },
    },
  },
  {
    slug: "montpellier",
    name: "Montpellier",
    department: "Hérault (34)",
    // Wikimedia Commons, « Montpellier- Place de la Comédie - 52262234358.jpg », by Jorge Franganillo, CC BY 2.0 (attribution required, hence `credit`).
    // Resized to 1280 px; fetched 2026-12-12 because the user asked for the photo card on every town.
    photo: {
      src: "/images/villes/montpellier-place-de-la-comedie.webp",
      alt: "La place de la Comédie à Montpellier",
      width: 1280,
      height: 768,
      position: "50% 55%",
      credit: { label: "Photo : Jorge Franganillo, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Montpellier-_Place_de_la_Com%C3%A9die_-_52262234358.jpg" },
    },
    // The jobs done in Montpellier itself (shown on the Zones d'intervention hub). The Ajax page below lists
    // its own jobs in `projects`: none of the Ajax alarms was installed in Montpellier itself.
    realisations: ["installation-videosurveillance-primeur-montpellier", "installation-videosurveillance-residence-montpellier"],
    pages: {
      // « Installation alarme Ajax à Montpellier » (user, 2026-12-11: a page "où on va parler de toutes nos
      // installations Ajax, où on va mettre nos installations Ajax"). Checked the same day with the SEO coach
      // (compact-keywords-coach) against the live Google results: build it, as a sales page for Ajax
      // installation with the jobs as proof; « Installation » in URL / title / H1; « Sans Abonnement » in the
      // title because no competing title has it; never claim a job in Montpellier itself (« et autour »).
      // Not on the page until the user confirms them: any « installateur agréé / certifié Ajax » claim, a
      // guarantee specific to Ajax, prices. Never « sans fil ».
      alarmeAjax: {
        metaTitle: "Installation Alarme Ajax à Montpellier | Sans Abonnement | Alarme Occitanie",
        // No « basé à Castelnau-le-Lez » in this description (user, 2026-12-13: "I don't want it to appear").
        metaDescription:
          "Installation d'alarme Ajax à Montpellier pour votre maison ou vos locaux : alertes sur smartphone, sans abonnement. 20 ans d'expérience, devis gratuit.",
        h1: "Installation d'alarme Ajax à Montpellier",
        intro:
          "Installation d'alarme Ajax à Montpellier et dans les communes autour, pour les particuliers comme pour les professionnels. Basés à Castelnau-le-Lez, nous posons et réglons la centrale, les détecteurs et les sirènes, et vous recevez les alertes sur votre smartphone, sans abonnement.",
        // Every job on the site that involves an Ajax alarm. Anduze last: there the cameras were connected to an
        // Ajax alarm the client already had (not an Ajax installation) — the text says so.
        projects: {
          title: "Nos installations d'alarmes Ajax autour de Montpellier",
          text: "Cinq alarmes Ajax posées dans des maisons de l'Hérault et du Gard, et des caméras reliées à l'alarme Ajax qu'un client avait déjà. Chaque projet présente le besoin du client, notre intervention et les photos du chantier.",
          slugs: [
            "alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers",
            "installation-cameras-hikvision-alarme-ajax-prades-le-lez",
            "installation-camera-alarme-maison-mauguio",
            "installation-cameras-dahua-alarme-ajax-villa-montbazin",
            "installation-alarme-videosurveillance-maison-corconne",
            "installation-8-cameras-surveillance-villa-anduze",
          ],
        },
        // Each point comes from one of the jobs above; wording for homes AND businesses (user, 2026-12-11).
        needs: {
          title: "Ce que recherchaient nos clients pour leur alarme Ajax",
          items: [
            {
              icon: "/images/icons/alarme-intrusion.svg",
              title: "Remplacer une ancienne alarme",
              text: "Nous remplaçons l'ancien système par une alarme Ajax : nous l'avons fait à Montbazin, à Prades-le-Lez et à Saint-Mathieu-de-Tréviers.",
            },
            {
              icon: "/images/icons/tranquillite.svg",
              title: "Être protégé rapidement après un vol",
              text: "À Mauguio, un propriétaire nous a appelés la semaine même de son vol : son alarme Ajax protège depuis toutes les entrées et le parking de sa maison.",
            },
            {
              icon: "/images/icons/particulier-professionnel.svg",
              title: "Voir en photo ce qui a déclenché l'alarme",
              text: "Des détecteurs de mouvement avec prise de photo, à l'intérieur comme à l'extérieur, pour une maison comme pour un local professionnel.",
            },
            {
              icon: "/images/icons/videosurveillance.svg",
              title: "Une alarme qui fonctionne avec les caméras",
              text: "À Saint-Mathieu-de-Tréviers, la sirène se déclenche si quelqu'un franchit la ligne d'intrusion d'une caméra. À Anduze, 8 caméras sont reliées à l'alarme Ajax du client.",
            },
          ],
        },
        // Only products already confirmed for at least one of the jobs above (see the catalogue).
        products: {
          title: "Le matériel Ajax que nous installons",
          items: [
            products.ajaxHub4g,
            products.ajaxKeypad,
            products.ajaxMotionProtect,
            products.ajaxDoorProtect,
            products.ajaxMotionCamOutdoor,
            products.ajaxStreetSiren,
            products.ajaxHomeSiren,
            products.ajaxSpaceControl,
          ],
          // The whole Ajax range is on its own page (src/lib/ajax.ts).
          link: { label: "Voir tout le matériel Ajax", href: "/materiel-ajax" },
        },
        // Answers built only from confirmed business facts and from the facts of the job pages — no price, no
        // technical claim about Ajax equipment (those need Ajax's official documentation). The coach's other
        // questions (price, working without internet, pets, DIY, Ajax vs Somfy) wait for the user's facts.
        faq: [
          {
            question: "Faut-il un abonnement pour une alarme Ajax ?",
            answer:
              "Non, aucun abonnement n'est obligatoire. Une fois votre alarme Ajax installée et mise en service, les alertes arrivent directement sur votre smartphone, où que vous soyez. Le devis et le déplacement sont gratuits.",
          },
          {
            question: "Combien de temps dure l'installation d'une alarme Ajax ?",
            answer:
              "D'une demi-journée à une journée pour une maison, et jusqu'à 3 jours selon le projet. Pour un local professionnel, la durée dépend du projet et de la quantité de matériel à poser. Nous intervenons en général dans la semaine, et le jour même en cas d'urgence.",
          },
          {
            question: "Peut-on remplacer son ancienne alarme par une alarme Ajax ?",
            answer:
              "Oui. À Montbazin, nous avons remplacé une ancienne alarme Risco par une alarme Ajax, à Prades-le-Lez une alarme Somfy hors service, et à Saint-Mathieu-de-Tréviers une alarme Diagral. Nous nous déplaçons gratuitement pour voir l'installation en place avant de vous envoyer un devis.",
          },
          {
            question: "Une alarme Ajax peut-elle fonctionner avec des caméras de surveillance ?",
            answer:
              "Oui. À Saint-Mathieu-de-Tréviers, nous avons posé 3 caméras Ajax avec l'alarme : si quelqu'un franchit la ligne d'intrusion d'une caméra, la sirène se déclenche. À Anduze, nous avons relié 8 caméras de surveillance à l'alarme Ajax que le client avait déjà.",
          },
          {
            question: "Intervenez-vous à Montpellier pour installer une alarme Ajax ?",
            answer:
              "Oui. Basés à Castelnau-le-Lez, aux portes de Montpellier, nous intervenons à Montpellier et dans les communes autour, dans l'Hérault comme dans le Gard. Nos dernières alarmes Ajax ont été posées à Saint-Mathieu-de-Tréviers, Prades-le-Lez, Mauguio, Montbazin et Corconne. Le devis et le déplacement sont gratuits.",
          },
        ],
      },
    },
  },
];

export const villes = allVilles.filter((v) => !v.hidden);

export const zonesHref = "/zones-intervention";

export const villeSlug = (service: VilleService, ville: Ville) => `${villeServices[service].slugPrefix}-${ville.slug}`;
export const villeHref = (service: VilleService, ville: Ville) => `/${villeSlug(service, ville)}`;

// Every city page, flattened: what the /[slug] route, the hub and the sitemap read.
export const villePages = villes.flatMap((ville) =>
  (Object.keys(ville.pages) as VilleService[]).map((service) => ({
    slug: villeSlug(service, ville),
    href: villeHref(service, ville),
    service,
    ville,
    page: ville.pages[service]!,
  })),
);

// The « Installation d'alarme Ajax à Montpellier » page, for internal links (brands paragraph).
export const alarmeAjaxHref = villePages.find((p) => p.service === "alarmeAjax")?.href;
