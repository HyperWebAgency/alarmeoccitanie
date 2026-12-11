// City pages ("Installation d'alarme à <Ville>", "Installation de vidéosurveillance à <Ville>") + the
// "Zones d'intervention" hub that lists them. One entry per city, one `pages` entry per service:
// each page is served at /<service slug prefix>-<city slug> (e.g. /installation-alarme-anduze).
// The shared sections are written once per service; each city adds its own local copy and real photos
// (no pages that only swap the city name — Google treats those as doorway pages).

import type { FaqItem } from "./faq";
import type { Photo } from "./realisations";

export type VilleService = "alarme" | "videosurveillance";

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
  pages: Partial<Record<VilleService, VillePage>>;
};

const allVilles: Ville[] = [
  {
    slug: "anduze",
    name: "Anduze",
    department: "Gard (30)",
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
              icon: "/images/icons/commerce.svg",
              // Not « Montrer aux clients qu'ils sont filmés » (user, 2026-12-11: "a bit weird").
              title: "Dissuader le vol dès l'entrée du commerce",
              text: "Une caméra à l'entrée et un écran qui affiche son image en direct. À Palavas-les-Flots, nous avons équipé un commerce de cette façon.",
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
    realisations: ["6-cameras-surveillance-4mp-entreprise-lunel"],
    // Vidéosurveillance only for Lunel (user, 2026-12-11: « Installation vidéosurveillance Lunel »).
    pages: {
      videosurveillance: {
        metaTitle: "Installation Vidéosurveillance à Lunel | Devis Gratuit | Alarme Occitanie",
        metaDescription:
          "Installation de vidéosurveillance à Lunel (34) : caméras de surveillance pour maison, commerce et entreprise, images à distance et alertes sur smartphone. Devis gratuit.",
        h1: "Installation de vidéosurveillance à Lunel",
        intro:
          // What we do, for the keyword — no mention of the job here (user, 2026-12-09): the job has its own section.
          "Installation de vidéosurveillance à Lunel, pour votre maison, votre commerce ou votre entreprise. Nous posons et mettons en service vos caméras de surveillance, avec vos images en direct sur votre smartphone et une alerte dès qu'un mouvement est détecté.",
        needs: {
          title: "Ce que recherchaient nos clients pour leur caméra de surveillance à Lunel",
          items: [
            {
              icon: "/images/icons/entrepot.svg",
              title: "Savoir qui s'approche de ses locaux",
              text: "Des caméras sur les façades et aux entrées : à Lunel, nous en avons posé 6 pour une entreprise qui constatait des visites suspectes.",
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
              title: "Un installateur proche de Lunel",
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
