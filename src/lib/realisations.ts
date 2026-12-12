// Client projects ("Nos dernières réalisations" on the homepage + one page per project).
// To publish a new project: add an entry here with its photos in public/images/realisations/.
// Projects with a `page` get their own page at /realisations/<slug> (and their homepage card links to it).

import type { FaqItem } from "./faq";

export type Photo = { src: string; alt: string; width: number; height: number };

export type Brand = { name: string; logo?: { src: string; width: number; height: number } };

export type Realisation = {
  slug: string;
  // Kept for later but not shown anywhere (homepage card, page, sitemap).
  hidden?: boolean;
  // false: listed only on the /realisations page, not in the homepage section (reached from its
  // « Voir toutes nos réalisations » button). Its own page, sitemap entry and city links are unchanged.
  homepage?: boolean;
  title: string;
  tags: string[];
  year: string;
  city: string;
  location: string;
  // Cover photo: the homepage card image and the first photo of the page.
  image: Photo;
  // Which part of the cover the homepage card shows (CSS object-position), when the centre isn't right.
  coverPosition?: string;
  page?: {
    metaTitle: string;
    metaDescription: string;
    client: string;
    intro: string;
    besoin: string;
    intervention: string[];
    brands: Brand[];
    // Extra photos shown under the cover in "Photos du chantier".
    photos: Photo[];
    // Questions about this project (accordion + FAQPage JSON-LD on its page). Facts from this project only.
    faq?: FaqItem[];
    // « Le matériel installé » section: the products used on this job (pick them from `products` below).
    // Only what the user confirmed for the job; left out, the section doesn't show.
    products?: Product[];
  };
};

// A product shown on a project page: the manufacturer's official picture on a transparent background, and its
// name. No model references on the job pages (user, 2026-12-08) — the model is only noted in a comment here.
// `model` (shown in small under the name) is only set on the Ajax equipment page, see src/lib/ajax.ts.
export type Product = { name: string; image: Photo; model?: string };

const brands = {
  hikvision: { name: "Hikvision", logo: { src: "/images/brands/hikvision.webp", width: 320, height: 63 } },
  dahua: { name: "Dahua", logo: { src: "/images/brands/dahua.webp", width: 262, height: 80 } },
  ajax: { name: "Ajax", logo: { src: "/images/brands/ajax.webp", width: 320, height: 71 } },
  // Same logo file as the homepage « marques » strip.
  axis: { name: "Axis", logo: { src: "/images/brands/axis-communications.webp", width: 222, height: 80 } },
} satisfies Record<string, Brand>;

// Product catalogue for the project pages. Pictures: official Dahua / Ajax product images (transparent
// background, white versions), trimmed and converted to WebP in public/images/produits. To add a product, add
// its picture there and an entry here, then list it in the project's `products`.
// Titles carry no « Ajax » (user, 2026-12-09: brand removed from the product titles; « Dahua » stays).
export const products = {
  dahuaHfw2449: {
    name: "Caméra extérieure Dahua 4 MP", // IPC-HFW2449S-S-IL
    image: {
      src: "/images/produits/camera-dahua-ipc-hfw2449s-s-il.webp",
      alt: "Caméra de surveillance extérieure Dahua 4 MP blanche",
      width: 800,
      height: 395,
    },
  },
  ajaxStreetSiren: {
    name: "Sirène extérieure", // StreetSiren
    image: {
      src: "/images/produits/sirene-exterieure-ajax-streetsiren.webp",
      alt: "Sirène d'alarme extérieure Ajax blanche",
      width: 543,
      height: 545,
    },
  },
  ajaxDoorProtect: {
    name: "Détecteur d'ouverture", // DoorProtect
    image: {
      src: "/images/produits/detecteur-ouverture-ajax-doorprotect.webp",
      alt: "Détecteur d'ouverture de porte Ajax blanc",
      width: 236,
      height: 512,
    },
  },
  ajaxMotionProtect: {
    name: "Détecteur de mouvement", // MotionProtect
    image: {
      src: "/images/produits/detecteur-mouvement-ajax-motionprotect.webp",
      alt: "Détecteur de mouvement Ajax blanc",
      width: 440,
      height: 752,
    },
  },
  // Hub (4G) — the standard hub, not Hub 2 (user, 2026-12-08). Picture from Ajax's Hub page (same casing).
  ajaxHub4g: {
    name: "Centrale d'alarme 4G",
    image: {
      src: "/images/produits/centrale-ajax-hub-4g.webp",
      alt: "Centrale d'alarme Ajax 4G blanche",
      width: 449,
      height: 449,
    },
  },
  // KeyPad (standard indoor keypad — model to confirm).
  ajaxKeypad: {
    name: "Clavier intérieur",
    image: {
      src: "/images/produits/clavier-interieur-ajax-keypad.webp",
      alt: "Clavier d'alarme intérieur Ajax blanc",
      width: 366,
      height: 534,
    },
  },
  ajaxHomeSiren: {
    name: "Sirène intérieure", // HomeSiren
    image: {
      src: "/images/produits/sirene-interieure-ajax-homesiren.webp",
      alt: "Sirène d'alarme intérieure Ajax blanche",
      width: 440,
      height: 441,
    },
  },
  // IPC-HDW3449 (model given by the user for Montbazin, 2026-12-09). Picture: Dahua's render of the HDW3449
  // turret (smart dual light version) — the exact variant wasn't given.
  dahuaHdw3449: {
    name: "Caméra tourelle Dahua 4 MP",
    image: {
      src: "/images/produits/camera-tourelle-dahua-ipc-hdw3449.webp",
      alt: "Caméra de surveillance tourelle Dahua 4 MP blanche",
      width: 800,
      height: 784,
    },
  },
  // Mauguio's turret camera: the user gave no model, so no megapixels in the name. Same picture as above.
  dahuaTurret: {
    name: "Caméra tourelle Dahua",
    image: {
      src: "/images/produits/camera-tourelle-dahua-ipc-hdw3449.webp",
      alt: "Caméra de surveillance tourelle Dahua blanche",
      width: 800,
      height: 784,
    },
  },
  ajaxSpaceControl: {
    name: "Télécommande", // SpaceControl
    image: {
      src: "/images/produits/telecommande-ajax-spacecontrol.webp",
      alt: "Télécommande d'alarme Ajax blanche",
      width: 291,
      height: 512,
    },
  },
  ajaxMotionCamOutdoor: {
    name: "Détecteur de mouvement extérieur avec prise de photo", // MotionCam Outdoor
    image: {
      src: "/images/produits/detecteur-mouvement-exterieur-photo-ajax-motioncam-outdoor.webp",
      alt: "Détecteur de mouvement extérieur Ajax blanc avec prise de photo",
      width: 339,
      height: 760,
    },
  },
  ajaxStreetSirenBlack: {
    name: "Sirène extérieure noire", // StreetSiren, black
    image: {
      src: "/images/produits/sirene-exterieure-ajax-streetsiren-noire.webp",
      alt: "Sirène d'alarme extérieure Ajax noire",
      width: 545,
      height: 545,
    },
  },
  // Hub 2 (4G) — Montbazin (user, 2026-12-09). Same title as the other hub: no model references on the site.
  ajaxHub2: {
    name: "Centrale d'alarme 4G",
    image: {
      src: "/images/produits/centrale-ajax-hub-2-4g.webp",
      alt: "Centrale d'alarme Ajax 4G blanche",
      width: 449,
      height: 449,
    },
  },
  ajaxRex2: {
    name: "Répéteur de signal", // ReX 2
    image: {
      src: "/images/produits/repeteur-signal-ajax-rex-2.webp",
      alt: "Répéteur de signal radio Ajax blanc",
      width: 449,
      height: 449,
    },
  },
} satisfies Record<string, Product>;

const allRealisations: Realisation[] = [
  {
    // Slug and meta title deliberately NOT « installation-alarme-… » / « installation-videosurveillance-… »: those
    // keywords belong to the two city pages of Saint-Mathieu-de-Tréviers (see the Saint-Gély-du-Fesc entry below).
    slug: "alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers",
    // Only on /realisations: the homepage keeps its 6 projects (see the Mauguio entry).
    homepage: false,
    title: "Alarme Ajax et 3 caméras 4K pour une maison à Saint-Mathieu-de-Tréviers",
    tags: ["Alarme", "Vidéosurveillance"],
    year: "2026",
    city: "Saint-Mathieu-de-Tréviers",
    location: "Saint-Mathieu-de-Tréviers (34 - Hérault)",
    // Cropped on the right and at the bottom: the original showed the client's swimsuit drying on the fence.
    image: {
      src: "/images/realisations/alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers/detecteur-mouvement-exterieur-photo-ajax-maison-saint-mathieu-de-treviers.webp",
      alt: "Détecteur de mouvement extérieur Ajax avec prise de photo, fixé sur un mur ocre d'une maison à Saint-Mathieu-de-Tréviers (Hérault)",
      width: 975,
      height: 1300,
    },
    // Keeps the whole detector in the 4:3 card on /realisations.
    coverPosition: "50% 62%",
    // Facts from the user (2026-12-11): alarm + video surveillance in a client's house; motion detectors with
    // photo capture; « jusqu'à 10 points d'entrée » with opening contacts; 3 Ajax cameras, 8 MP / 4K; a recorder
    // that records every movement; on the cameras, motion detection and an intrusion line — if someone crosses
    // it, a command is sent to the siren, which goes off; an existing alarm was replaced.
    // ⚠️ The old alarm's brand was dictated as « diagramme » → written « Diagral » (to confirm with the user).
    // From the photos: an outdoor photo motion detector, two indoor ones, two turret cameras, and an Ajax keypad
    // fixed outdoors (the keypad was not mentioned by the user).
    // NOT given: the exact number of entry points (« jusqu'à 10 » kept as dictated), the hub, the siren model,
    // the recorder model — so no `products` yet (never guess a reference).
    page: {
      metaTitle: "Alarme Ajax et caméras 4K à Saint-Mathieu-de-Tréviers | Alarme Occitanie",
      metaDescription:
        "Réalisation à Saint-Mathieu-de-Tréviers (34) : alarme Ajax avec détecteurs à prise de photo et 3 caméras 4K dans une maison, en remplacement d'une alarme Diagral.",
      client: "Particulier",
      intro:
        "Remplacement d'une alarme Diagral par une alarme Ajax dans une maison à Saint-Mathieu-de-Tréviers, complétée par 3 caméras Ajax 8 MP (4K) et un enregistreur. Si quelqu'un franchit la ligne d'intrusion tracée sur une caméra, la sirène se déclenche.",
      besoin:
        "Cette maison de Saint-Mathieu-de-Tréviers était équipée d'une alarme Diagral. Le client souhaitait la remplacer et faire installer de la vidéosurveillance.",
      intervention: [
        "Remplacement de l'alarme Diagral en place par une alarme Ajax.",
        "Détecteurs de mouvement avec prise de photo, à l'intérieur comme à l'extérieur.",
        "Détecteurs d'ouverture sur les points d'entrée de la maison, jusqu'à 10.",
        "Pose de 3 caméras Ajax 8 MP (4K).",
        "Enregistreur qui enregistre tous les mouvements.",
        "Détection de mouvement et ligne d'intrusion sur les caméras : si quelqu'un franchit la ligne, une commande est envoyée à la sirène, qui se déclenche.",
        "Clavier à code posé à l'extérieur de la maison.",
      ],
      faq: [
        {
          question: "À quoi sert un détecteur de mouvement avec prise de photo ?",
          answer:
            "C'est un détecteur de mouvement équipé d'un appareil photo : quand il se déclenche, il prend une photo de ce qui se passe devant lui. Dans cette maison de Saint-Mathieu-de-Tréviers, nous en avons posé à l'intérieur et à l'extérieur.",
        },
        {
          question: "Qu'est-ce qu'une ligne d'intrusion sur une caméra de surveillance ?",
          answer:
            "C'est une limite tracée dans l'image de la caméra. Sur cette installation, si quelqu'un la franchit, une commande est envoyée à la sirène de l'alarme, qui se déclenche.",
        },
        {
          question: "Peut-on remplacer une alarme Diagral par une alarme Ajax ?",
          answer:
            "Oui. À Saint-Mathieu-de-Tréviers, nous avons remplacé l'alarme Diagral en place par une alarme Ajax, avec des détecteurs de mouvement à prise de photo et des détecteurs d'ouverture sur les points d'entrée de la maison.",
        },
      ],
      brands: [brands.ajax],
      photos: [
        {
          src: "/images/realisations/alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers/camera-ajax-4k-facade-maison-saint-mathieu-de-treviers.webp",
          alt: "Caméra Ajax 4K fixée sur la façade d'une maison à Saint-Mathieu-de-Tréviers, au-dessus d'un toit de tuiles",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers/detecteur-mouvement-photo-ajax-angle-piece-saint-mathieu-de-treviers.webp",
          alt: "Détecteur de mouvement Ajax avec prise de photo, dans l'angle d'une pièce d'une maison à Saint-Mathieu-de-Tréviers",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers/camera-ajax-4k-sous-toiture-maison-saint-mathieu-de-treviers.webp",
          alt: "Caméra Ajax 4K posée sous le bord du toit d'une maison à Saint-Mathieu-de-Tréviers",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers/detecteur-mouvement-photo-ajax-mur-pierre-saint-mathieu-de-treviers.webp",
          alt: "Détecteur de mouvement Ajax avec prise de photo, posé dans un angle près d'un mur en pierre, à Saint-Mathieu-de-Tréviers",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/alarme-ajax-cameras-4k-maison-saint-mathieu-de-treviers/clavier-exterieur-ajax-maison-saint-mathieu-de-treviers.webp",
          alt: "Clavier à code Ajax fixé sur un mur extérieur d'une maison à Saint-Mathieu-de-Tréviers",
          width: 1200,
          height: 1600,
        },
      ],
    },
  },
  {
    // Slug and meta title deliberately NOT « installation-videosurveillance-… »: that keyword belongs to the
    // city page (/installation-videosurveillance-lunel), see the Saint-Gély-du-Fesc entry below.
    slug: "6-cameras-surveillance-4mp-entreprise-lunel",
    // Only on /realisations: the homepage keeps its 6 projects (see the Mauguio entry).
    homepage: false,
    // The user's wording (2026-12-11). It is the title shown on the page and on the cards; the meta title below
    // stays different on purpose (their rule of the same day: a job's Google title must not copy the city
    // page's « Installation … à <Ville> ») — told the user.
    title: "Installation de vidéosurveillance pour professionnels à Lunel",
    tags: ["Vidéosurveillance"],
    year: "2026",
    city: "Lunel",
    location: "Lunel (34 - Hérault)",
    // Cropped from the landscape original (3 cameras on the corner of the building): the gallery tiles are
    // portrait, and its automatic crop cut the third camera.
    image: {
      src: "/images/realisations/6-cameras-surveillance-4mp-entreprise-lunel/cameras-dahua-4mp-facade-entreprise-lunel.webp",
      alt: "Une caméra dôme et deux caméras tubes Dahua à l'angle du bâtiment d'une entreprise à Lunel (Hérault)",
      width: 900,
      height: 1200,
    },
    // Keeps the three cameras in the 4:3 card on /realisations.
    coverPosition: "50% 42%",
    // Facts from the user (2026-12-11): the last project done; a company that had « weird visits », people
    // coming to the doors and leaving, « in a bad area »; 6 cameras « to see everything », all 4 MP; everything
    // viewable remotely; real-time alerts on motion detection.
    // From the photos: Dahua logo on the cameras (the user did not name the brand), dome and bullet cameras on
    // a metal-clad building, at its entrance and under a canopy.
    // Left out of the copy on purpose: « bad area » (the page is read by people from Lunel) — told the user.
    // ⚠️ NOT given: the type of company, the camera models (no `products`), a recorder.
    // Photo « camera-tube-angle-… » is cropped: the original showed a third party's van (company name, phone
    // number and licence plate readable).
    page: {
      metaTitle: "6 caméras Dahua 4 MP pour une entreprise à Lunel | Alarme Occitanie",
      metaDescription:
        "Réalisation à Lunel (34) : 6 caméras de surveillance Dahua 4 MP pour une entreprise, après des visites suspectes. Images à distance et alertes en temps réel.",
      client: "Professionnel",
      intro:
        "Pose de 6 caméras de surveillance Dahua 4 MP dans les locaux d'une entreprise à Lunel, après des visites suspectes. Les images se consultent à distance, et une alerte est envoyée en temps réel dès qu'un mouvement est détecté.",
      besoin:
        "Cette entreprise de Lunel constatait des visites suspectes : des personnes venaient jusqu'à ses portes, puis repartaient. Elle voulait voir tout ce qui se passe autour de ses locaux.",
      intervention: [
        "Pose de 6 caméras de surveillance Dahua 4 MP, pour voir l'ensemble du site.",
        "Caméras dômes et caméras tubes fixées sur les façades et aux entrées du bâtiment.",
        "Consultation des images à distance.",
        "Alertes en temps réel en cas de détection de mouvement.",
      ],
      faq: [
        {
          question: "Que faire quand des inconnus viennent rôder autour de son entreprise ?",
          answer:
            "Cette entreprise de Lunel voyait des personnes venir jusqu'à ses portes, puis repartir. Nous avons posé 6 caméras 4 MP autour de ses locaux : elle voit désormais qui s'approche, et reçoit une alerte en temps réel dès qu'un mouvement est détecté.",
        },
        {
          question: "Est-on prévenu quand une caméra détecte un mouvement ?",
          answer:
            "Oui. Sur cette installation à Lunel, une alerte est envoyée en temps réel dès qu'une caméra détecte un mouvement, et les images se consultent à distance.",
        },
        {
          question: "Combien de caméras faut-il pour surveiller les locaux d'une entreprise ?",
          answer:
            "Cela dépend de la taille du site et du nombre d'accès. À Lunel, nous avons posé 6 caméras 4 MP pour que l'entreprise voie tout ce qui se passe autour de ses locaux.",
        },
      ],
      brands: [brands.dahua],
      photos: [
        {
          src: "/images/realisations/6-cameras-surveillance-4mp-entreprise-lunel/camera-dome-dahua-auvent-entreprise-lunel.webp",
          alt: "Caméra dôme Dahua fixée sous un auvent, près d'un projecteur, sur le bâtiment d'une entreprise à Lunel",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/6-cameras-surveillance-4mp-entreprise-lunel/camera-tube-angle-batiment-entreprise-lunel.webp",
          alt: "Caméra tube fixée à l'angle du bardage métallique d'une entreprise à Lunel",
          width: 810,
          height: 1080,
        },
        {
          src: "/images/realisations/6-cameras-surveillance-4mp-entreprise-lunel/camera-dome-dahua-mur-entreprise-lunel.webp",
          alt: "Caméra dôme Dahua fixée sur un mur crépi, avec son câble sous gaine, dans une entreprise à Lunel",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/6-cameras-surveillance-4mp-entreprise-lunel/camera-dome-bardage-entreprise-lunel.webp",
          alt: "Caméra dôme fixée en hauteur sur un bardage métallique, dans les locaux d'une entreprise à Lunel",
          width: 1200,
          height: 1600,
        },
      ],
    },
  },
  {
    // Slug and meta title deliberately NOT « installation-videosurveillance-… »: that keyword belongs to the
    // city page (/installation-videosurveillance-palavas-les-flots), see the Saint-Gély-du-Fesc entry below.
    slug: "camera-axis-ecran-entree-commerce-palavas-les-flots",
    // Only on /realisations: the homepage keeps its 6 projects (see the Mauguio entry).
    homepage: false,
    title: "Caméra Axis et écran à l'entrée d'un commerce à Palavas-les-Flots",
    tags: ["Vidéosurveillance"],
    year: "2026",
    city: "Palavas-les-Flots",
    location: "Palavas-les-Flots (34 - Hérault)",
    image: {
      src: "/images/realisations/camera-axis-ecran-entree-commerce-palavas-les-flots/camera-dome-axis-commerce-palavas-les-flots.webp",
      alt: "Caméra dôme Axis blanche fixée sur un mur bleu, dans un commerce à Palavas-les-Flots (Hérault)",
      width: 1200,
      height: 1600,
    },
    // Keeps the whole camera in the 4:3 card on /realisations (the photo is a portrait).
    coverPosition: "50% 38%",
    // Facts from the user (2026-12-11): a shop (« un commerce ») in Palavas-les-Flots; Axis camera, « une marque
    // suédoise »; a screen so that customers coming in see that they are filmed.
    // From the two photos: one white Axis dome camera on a blue wall, the screen right under it, showing the
    // entrance live (so the camera faces the entrance).
    // ⚠️ NOT given by the user: the number of cameras (the copy only speaks of the one in the photos), the type
    // of shop, the camera model (no `products` — never guess a reference), recording / remote access.
    page: {
      metaTitle: "Caméra Axis dans un commerce à Palavas-les-Flots | Alarme Occitanie",
      metaDescription:
        "Réalisation à Palavas-les-Flots (34) : caméra dôme Axis à l'entrée d'un commerce, avec un écran sur lequel les clients qui entrent voient qu'ils sont filmés.",
      client: "Professionnel",
      intro:
        "Pose d'une caméra dôme Axis, une marque suédoise, à l'entrée d'un commerce à Palavas-les-Flots. Un écran fixé juste en dessous affiche son image en direct : les clients qui entrent voient qu'ils sont filmés.",
      besoin:
        "Ce commerce de Palavas-les-Flots voulait une caméra de surveillance à son entrée, et que les clients qui entrent voient qu'ils sont filmés.",
      intervention: [
        "Pose d'une caméra dôme Axis, une marque suédoise, en hauteur sur le mur face à l'entrée du commerce.",
        "Installation d'un écran juste sous la caméra, tourné vers l'entrée.",
        "Affichage en direct de l'image de la caméra sur cet écran : les clients qui entrent voient qu'ils sont filmés.",
      ],
      faq: [
        {
          question: "À quoi sert un écran à l'entrée d'un commerce ?",
          answer:
            "Il montre aux clients qui entrent qu'ils sont filmés. Dans ce commerce de Palavas-les-Flots, l'écran est fixé sous la caméra Axis et affiche son image en direct : chaque personne qui passe la porte se voit à l'écran.",
        },
        {
          question: "Quelle marque de caméra a été installée dans ce commerce ?",
          answer:
            "Une caméra Axis, une marque suédoise. Il s'agit d'une caméra dôme, fixée en hauteur sur un mur du commerce.",
        },
        {
          question: "Où la caméra est-elle placée dans ce commerce ?",
          answer:
            "En hauteur, sur le mur face à l'entrée. De là, elle filme les personnes qui entrent dans le commerce, et son image s'affiche sur l'écran posé juste en dessous.",
        },
      ],
      brands: [brands.axis],
      photos: [
        {
          src: "/images/realisations/camera-axis-ecran-entree-commerce-palavas-les-flots/camera-axis-ecran-entree-commerce-palavas-les-flots.webp",
          alt: "Caméra dôme Axis au-dessus d'un écran qui affiche en direct l'entrée d'un commerce à Palavas-les-Flots",
          width: 1600,
          height: 1200,
        },
      ],
    },
  },
  {
    slug: "installation-alarme-maison-saint-gely-du-fesc",
    // Only on /realisations: the homepage keeps its 6 projects (see the Mauguio entry).
    homepage: false,
    title: "Remplacement d'une alarme de 12 ans dans une maison à Saint-Gély-du-Fesc",
    tags: ["Alarme"],
    year: "2026",
    city: "Saint-Gély-du-Fesc",
    location: "Saint-Gély-du-Fesc (34 - Hérault)",
    image: {
      src: "/images/realisations/installation-alarme-maison-saint-gely-du-fesc/sirene-exterieure-alarme-occitanie-facade-maison-saint-gely-du-fesc.webp",
      alt: "Sirène extérieure d'alarme au logo Alarme Occitanie, fixée sous la gouttière sur la façade d'une maison à Saint-Gély-du-Fesc (Hérault)",
      width: 1536,
      height: 2048,
    },
    // Facts from the user (2026-12-08): the owner (a woman) wanted to secure her house with a system without
    // subscription, on a very tight budget; we replaced her whole 12-year-old Cooper Security alarm: 3 motion
    // detectors, several opening contacts on the windows, an indoor and an outdoor siren, a keypad and a remote
    // control, plus arming/disarming from the phone.
    // The two siren photos were retouched at the user's request (2026-12-08): the old « ZOZO sécurité » marking
    // on the devices is replaced by the Alarme Occitanie logo (originals: IMG_3305 / IMG_3308).
    // ⚠️ The new system's brand is NOT confirmed (dictated as "IT system", "our exclusive brand partner"; the
    // photos look like Dahua's alarm range). Until the user confirms it: no brand in the copy, `brands` empty,
    // no `products`. Then add the brand to the title, intro, alts and `brands`, and the "partenaire exclusif" claim.
    page: {
      // Deliberately NOT « Installation alarme … à Saint-Gély-du-Fesc » (user, 2026-12-11): that keyword belongs to
      // the city page (/installation-alarme-saint-gely-du-fesc). With the old title Google ranked this job page
      // instead of the city page for it.
      metaTitle: "Projet d'alarme chez un client à Saint-Gély-du-Fesc | Alarme Occitanie",
      metaDescription:
        "Réalisation à Saint-Gély-du-Fesc (34) : remplacement d'une alarme de 12 ans par un système sans abonnement, avec détecteurs, sirènes, clavier et télécommande.",
      client: "Particulier",
      intro:
        "Remplacement complet d'une alarme vieille de 12 ans dans une maison à Saint-Gély-du-Fesc. Le nouveau système, sans abonnement, sécurise chaque recoin de la maison : 3 détecteurs de mouvement, des détecteurs d'ouverture sur les fenêtres, une sirène intérieure et une sirène extérieure.",
      besoin:
        "La propriétaire de cette maison à Saint-Gély-du-Fesc souhaitait sécuriser son domicile. Son alarme, de marque Cooper Security, datait de 12 ans. Elle voulait un système sans abonnement, avec un budget très serré : nous avons adapté notre proposition à ce budget, avec le matériel d'une très bonne marque.",
      intervention: [
        "Remplacement complet de l'ancienne alarme Cooper Security, installée 12 ans plus tôt.",
        "Pose de 3 détecteurs de mouvement, pour sécuriser chaque recoin de la maison.",
        "Détecteurs d'ouverture sur les fenêtres.",
        "Sirène intérieure et sirène extérieure, pour la dissuasion.",
        "Clavier et télécommande pour armer et désarmer l'alarme.",
        "Armement et désarmement de l'alarme depuis le téléphone.",
        "Système sans abonnement, adapté au budget de la cliente.",
      ],
      faq: [
        {
          question: "Peut-on remplacer une ancienne alarme par un système récent ?",
          answer:
            "Oui. À Saint-Gély-du-Fesc, nous avons remplacé entièrement une alarme Cooper Security installée 12 ans plus tôt : 3 détecteurs de mouvement, des détecteurs d'ouverture sur les fenêtres, une sirène intérieure, une sirène extérieure, un clavier et une télécommande.",
        },
        {
          question: "Peut-on avoir une alarme sans abonnement avec un budget serré ?",
          answer:
            "Oui. La propriétaire de cette maison à Saint-Gély-du-Fesc voulait un système sans abonnement et disposait d'un budget très serré. Nous avons adapté l'installation à ce budget, tout en sécurisant chaque recoin de la maison.",
        },
        {
          question: "Comment arme-t-on et désarme-t-on l'alarme au quotidien ?",
          answer:
            "De trois façons dans cette maison de Saint-Gély-du-Fesc : avec le clavier, avec la télécommande, ou directement depuis le téléphone.",
        },
      ],
      brands: [],
      photos: [
        {
          src: "/images/realisations/installation-alarme-maison-saint-gely-du-fesc/clavier-alarme-maison-saint-gely-du-fesc.webp",
          alt: "Clavier tactile de l'alarme fixé au mur, pour armer et désarmer le système, dans une maison à Saint-Gély-du-Fesc",
          width: 1536,
          height: 2048,
        },
        {
          src: "/images/realisations/installation-alarme-maison-saint-gely-du-fesc/detecteur-mouvement-alarme-angle-piece-saint-gely-du-fesc.webp",
          alt: "Détecteur de mouvement posé sous le plafond, dans l'angle d'une pièce d'une maison à Saint-Gély-du-Fesc",
          width: 1536,
          height: 2048,
        },
        {
          src: "/images/realisations/installation-alarme-maison-saint-gely-du-fesc/detecteur-ouverture-fenetre-alarme-maison-saint-gely-du-fesc.webp",
          alt: "Détecteur d'ouverture posé sur le montant d'une fenêtre, dans une maison à Saint-Gély-du-Fesc",
          width: 1536,
          height: 2048,
        },
        {
          src: "/images/realisations/installation-alarme-maison-saint-gely-du-fesc/sirene-interieure-alarme-occitanie-maison-saint-gely-du-fesc.webp",
          alt: "Sirène intérieure d'alarme au logo Alarme Occitanie, fixée en hauteur sur un mur d'une maison à Saint-Gély-du-Fesc",
          width: 1536,
          height: 2046,
        },
        {
          src: "/images/realisations/installation-alarme-maison-saint-gely-du-fesc/detecteur-mouvement-alarme-salon-saint-gely-du-fesc.webp",
          alt: "Détecteur de mouvement posé en hauteur dans l'angle d'un salon, au-dessus d'un cadre doré, à Saint-Gély-du-Fesc",
          width: 1536,
          height: 2048,
        },
      ],
    },
  },
  {
    slug: "installation-videosurveillance-primeur-montpellier",
    title: "3 caméras Dahua 4 MP pour un primeur de fruits à Montpellier",
    tags: ["Vidéosurveillance"],
    year: "2026",
    city: "Montpellier",
    location: "Montpellier (34 - Hérault)",
    image: {
      src: "/images/realisations/installation-videosurveillance-primeur-montpellier/camera-dahua-4mp-exterieur-primeur-montpellier.webp",
      alt: "Caméra Dahua 4 MP sur le mur extérieur d'un primeur de fruits à Montpellier, face aux véhicules",
      width: 960,
      height: 1280,
    },
    page: {
      metaTitle: "Vidéosurveillance primeur de fruits à Montpellier | Alarme Occitanie",
      metaDescription:
        "Réalisation à Montpellier : 3 caméras Dahua 4 MP chez un primeur de fruits, contre le vol de carburant et de stock, visibles à distance jour et nuit.",
      client: "Professionnel",
      intro:
        "Installation de vidéosurveillance chez un primeur de fruits à Montpellier : 3 caméras Dahua 4 MP, une à l'extérieur face aux véhicules, une à l'intérieur face au stock et une dans le bureau. Elles offrent une image nette même dans l'obscurité totale et se consultent à distance. L'installation a été réalisée en une journée.",
      besoin:
        "Le client voulait protéger ses camions contre le vol de carburant, surveiller son stock et assurer sa sécurité dans son bureau. Il souhaitait aussi pouvoir tout voir à distance, et partager cet accès avec ses collaborateurs.",
      intervention: [
        "Pose d'une caméra à l'extérieur, face aux véhicules, contre le vol de carburant.",
        "Pose d'une caméra à l'intérieur, face au stock.",
        "Pose d'une caméra dans le bureau du client.",
        "3 caméras Dahua 4 MP avec vision nocturne : une image nette même dans l'obscurité totale.",
        "Mise en place de la consultation à distance, avec un accès partagé entre le client et ses collaborateurs.",
        "Installation réalisée en une journée, puis prise en main avec le client.",
      ],
      faq: [
        {
          question: "Comment protéger ses camions contre le vol de carburant ?",
          answer:
            "Chez ce primeur de fruits à Montpellier, nous avons installé une caméra Dahua 4 MP à l'extérieur, orientée vers les véhicules. Grâce à sa vision nocturne, elle filme une image nette jour et nuit, y compris dans l'obscurité totale.",
        },
        {
          question: "Peut-on voir ses caméras à distance et partager l'accès avec ses collaborateurs ?",
          answer:
            "Oui. C'était une demande du client : nous avons mis en place la consultation à distance de ses 3 caméras, puis partagé l'accès avec ses collaborateurs, pour que chacun puisse voir les images sans être sur place.",
        },
        {
          question: "Les caméras de surveillance voient-elles dans le noir complet ?",
          answer:
            "Oui, avec un modèle adapté. Les 3 caméras Dahua 4 MP installées ici offrent une image nette même dans l'obscurité totale, ce qui permet de surveiller les véhicules et le stock pendant la nuit.",
        },
        {
          question: "Combien de temps dure l'installation de caméras chez un professionnel ?",
          answer:
            "Cela dépend du projet, du matériel et du nombre de caméras. Pour ce primeur, la pose des 3 caméras (extérieur, stock et bureau) et la mise en place de l'accès à distance ont été réalisées en une journée.",
        },
      ],
      brands: [brands.dahua],
      photos: [
        {
          src: "/images/realisations/installation-videosurveillance-primeur-montpellier/camera-dahua-stock-primeur-montpellier.webp",
          alt: "Caméra Dahua dans l'angle d'un mur en béton, face au stock d'un primeur de fruits à Montpellier",
          width: 1086,
          height: 1448,
        },
        {
          src: "/images/realisations/installation-videosurveillance-primeur-montpellier/camera-dome-dahua-bureau-primeur-montpellier.webp",
          alt: "Caméra dôme Dahua fixée au plafond, dans l'angle du bureau d'un primeur de fruits à Montpellier",
          width: 1536,
          height: 2048,
        },
      ],
    },
  },
  {
    slug: "installation-cameras-dahua-alarme-ajax-villa-montbazin",
    title: "Caméras Dahua 4 MP et alarme Ajax pour une villa à Montbazin",
    tags: ["Vidéosurveillance", "Alarme"],
    year: "2026",
    city: "Montbazin",
    location: "Montbazin (34 - Hérault)",
    image: {
      src: "/images/realisations/installation-cameras-dahua-alarme-ajax-villa-montbazin/camera-dahua-4mp-mur-pierre-villa-montbazin.webp",
      alt: "Caméra de surveillance Dahua 4 MP fixée sur un mur en pierre d'une villa à Montbazin (Hérault)",
      width: 960,
      height: 1280,
    },
    page: {
      metaTitle: "Installation vidéosurveillance et alarme à Montbazin | Alarme Occitanie",
      metaDescription:
        "Réalisation à Montbazin (34) : caméras Dahua 2 MP remplacées par des modèles 4 MP avec IVS, et alarme Risco remplacée par Ajax dans une villa de 400 m².",
      client: "Particulier",
      intro:
        "Modernisation du système de sécurité d'une villa de 400 m² à Montbazin : les anciennes caméras Dahua de 1ère génération en 2 MP ont laissé place à des caméras Dahua de 3ème génération en 4 MP, avec les fonctions intelligentes IVS, et l'ancienne alarme Risco a été remplacée par un système Ajax.",
      besoin:
        "Le client était déjà équipé d'un système de vidéosurveillance et d'une alarme, mais ces équipements étaient vieillissants. Il souhaitait les remplacer par des solutions plus récentes : une image plus précise pour ses caméras et une alarme plus moderne et simple à utiliser au quotidien.",
      intervention: [
        "Remplacement des anciennes caméras Dahua de 1ère génération en 2 MP par des caméras Dahua de 3ème génération en 4 MP.",
        "Intégration des fonctions intelligentes IVS : franchissement de ligne et détection d'intrusion, pour une surveillance plus précise et efficace.",
        "Remplacement de l'ancienne alarme Risco par un système d'alarme Ajax, plus moderne et simple à utiliser au quotidien.",
        "Mise en service et prise en main de l'installation avec le client.",
      ],
      faq: [
        {
          question: "Peut-on moderniser un système de vidéosurveillance déjà installé ?",
          answer:
            "Oui. Dans cette villa de 400 m² à Montbazin, nous avons remplacé les anciennes caméras Dahua de 1ère génération en 2 MP par des caméras Dahua de 3ème génération en 4 MP, pour une image plus détaillée.",
        },
        {
          question: "Quelle est la différence entre une caméra 2 MP et une caméra 4 MP ?",
          answer:
            "Le nombre de mégapixels (MP) indique la définition de l'image. Une caméra 2 MP filme en 1920 × 1080 pixels (Full HD), une caméra 4 MP en 2560 × 1440 pixels, soit près de deux fois plus de détails. Sur un enregistrement, on peut donc zoomer davantage sans que l'image devienne floue, et mieux distinguer un visage ou une silhouette à distance. C'est ce gain de précision que nous avons apporté à cette villa de Montbazin en passant de caméras 2 MP à des caméras 4 MP.",
        },
        {
          question: "Que sont les fonctions IVS d'une caméra Dahua ?",
          answer:
            "IVS désigne les fonctions d'analyse vidéo intelligente des caméras Dahua. Ici, nous avons intégré le franchissement de ligne, qui alerte lorsqu'une personne franchit une ligne virtuelle, et la détection d'intrusion, qui alerte lorsqu'une personne entre dans une zone définie.",
        },
        {
          question: "Peut-on remplacer une alarme Risco par une alarme Ajax ?",
          answer:
            "Oui. À Montbazin, nous avons remplacé l'ancien système d'alarme Risco du client par une solution Ajax, plus moderne et simple à utiliser au quotidien.",
        },
      ],
      brands: [brands.dahua, brands.ajax],
      // User's list (2026-12-09, in two messages): the outdoor camera is an HDW3449; Hub 2 4G, motion detector,
      // door contacts, outdoor motion detector with photo capture, a white outdoor siren, a black outdoor siren
      // and a ReX 2 repeater.
      products: [
        products.dahuaHdw3449,
        products.ajaxHub2,
        products.ajaxMotionProtect,
        products.ajaxDoorProtect,
        products.ajaxMotionCamOutdoor,
        products.ajaxStreetSiren,
        products.ajaxStreetSirenBlack,
        products.ajaxRex2,
      ],
      photos: [
        {
          src: "/images/realisations/installation-cameras-dahua-alarme-ajax-villa-montbazin/sirene-exterieure-ajax-mur-pierre-villa-montbazin.webp",
          alt: "Sirène extérieure Ajax blanche fixée sur un mur en pierre d'une villa à Montbazin",
          width: 960,
          height: 1280,
        },
        {
          src: "/images/realisations/installation-cameras-dahua-alarme-ajax-villa-montbazin/detecteur-exterieur-ajax-villa-montbazin.webp",
          alt: "Détecteur de mouvement extérieur Ajax posé dans l'angle d'un mur crépi d'une villa à Montbazin",
          width: 960,
          height: 1280,
        },
        {
          src: "/images/realisations/installation-cameras-dahua-alarme-ajax-villa-montbazin/clavier-tactile-ajax-villa-montbazin.webp",
          alt: "Clavier tactile de l'alarme Ajax qui remplace l'ancienne alarme Risco d'une villa à Montbazin",
          width: 960,
          height: 1280,
        },
        {
          src: "/images/realisations/installation-cameras-dahua-alarme-ajax-villa-montbazin/detecteur-ouverture-ajax-fenetre-villa-montbazin.webp",
          alt: "Détecteur d'ouverture Ajax blanc posé sur le cadre d'une fenêtre d'une villa à Montbazin",
          width: 960,
          height: 1280,
        },
        {
          src: "/images/realisations/installation-cameras-dahua-alarme-ajax-villa-montbazin/sirene-ajax-noire-poutre-villa-montbazin.webp",
          alt: "Sirène Ajax noire fixée sur une poutre en bois, dans une villa à Montbazin",
          width: 960,
          height: 1280,
        },
      ],
    },
  },
  {
    slug: "installation-alarme-videosurveillance-maison-corconne",
    title: "Alarme Ajax et caméras Dahua pour une maison à Corconne",
    tags: ["Vidéosurveillance", "Alarme"],
    year: "2026",
    city: "Corconne",
    location: "Corconne (30 - Gard)",
    image: {
      src: "/images/realisations/installation-alarme-videosurveillance-maison-corconne/technicien-installation-alarme-camera-corconne.webp",
      alt: "Technicien Alarme Occitanie en pleine installation sous la gouttière d'une maison à Corconne (Gard)",
      width: 960,
      height: 1280,
    },
    page: {
      metaTitle: "Installation alarme et vidéosurveillance à Corconne | Alarme Occitanie",
      metaDescription:
        "Réalisation à Corconne (30) : alarme Ajax et caméras Dahua posées dès l'achat d'une maison, après une intrusion, pour protéger l'intérieur et l'extérieur.",
      client: "Particulier",
      intro:
        "Installation d'une alarme Ajax et de caméras de surveillance Dahua dans une maison à Corconne, sécurisée dès son achat. L'alarme et les caméras couvrent l'ensemble de la maison, à l'intérieur comme à l'extérieur.",
      besoin:
        "Pendant l'achat de leur maison, les nouveaux propriétaires ont subi une intrusion. Ils souhaitaient donc la sécuriser dès l'achat finalisé, avec une protection complète de l'intérieur et de l'extérieur.",
      intervention: [
        "Installation réalisée dès l'achat de la maison.",
        "Pose de caméras de surveillance Dahua sur les façades de la maison.",
        "Installation d'une alarme Ajax : détecteurs de mouvement, détecteurs d'ouverture sur les portes et fenêtres, clavier et sirène extérieure.",
        "Couverture complète de la maison, à l'intérieur comme à l'extérieur.",
        "Mise en service et prise en main de l'installation avec les propriétaires.",
      ],
      faq: [
        {
          question: "Peut-on faire installer une alarme dès l'achat d'une maison ?",
          answer:
            "Oui. À Corconne, les propriétaires avaient subi une intrusion pendant l'achat de leur maison : nous avons installé leur alarme Ajax et leurs caméras de surveillance Dahua dès l'achat, pour qu'elle soit protégée sans attendre.",
        },
        {
          question: "Une alarme et des caméras peuvent-elles protéger l'intérieur et l'extérieur d'une maison ?",
          answer:
            "Oui. Dans cette maison, les caméras Dahua surveillent les extérieurs, et l'alarme Ajax protège les accès et les pièces avec des détecteurs d'ouverture et de mouvement, un clavier et une sirène extérieure.",
        },
        {
          question: "À quoi sert un détecteur d'ouverture ?",
          answer:
            "Posé sur une porte ou une fenêtre, il déclenche l'alarme dès qu'elle est ouverte pendant que le système est activé. À Corconne, nous en avons notamment installé sur les portes-fenêtres de la maison.",
        },
      ],
      brands: [brands.dahua, brands.ajax],
      // Listed by the user (2026-12-08): camera reference HFW2449, standard 4G hub, indoor keypad, motion
      // detector, door contacts, outdoor siren and indoor siren (all Ajax).
      products: [
        products.dahuaHfw2449,
        products.ajaxHub4g,
        products.ajaxKeypad,
        products.ajaxMotionProtect,
        products.ajaxDoorProtect,
        products.ajaxStreetSiren,
        products.ajaxHomeSiren,
      ],
      photos: [
        {
          src: "/images/realisations/installation-alarme-videosurveillance-maison-corconne/camera-dahua-sous-gouttiere-maison-corconne.webp",
          alt: "Caméra de surveillance Dahua fixée sous la gouttière d'une maison à Corconne (Gard)",
          width: 960,
          height: 1280,
        },
        {
          src: "/images/realisations/installation-alarme-videosurveillance-maison-corconne/sirene-exterieure-ajax-maison-corconne.webp",
          alt: "Sirène extérieure Ajax blanche fixée sur la façade d'une maison à Corconne, sous le toit",
          width: 960,
          height: 1280,
        },
        {
          src: "/images/realisations/installation-alarme-videosurveillance-maison-corconne/camera-dahua-facade-crepie-maison-corconne.webp",
          alt: "Caméra de surveillance Dahua blanche fixée sur la façade crépie d'une maison à Corconne",
          width: 960,
          height: 1280,
        },
        {
          src: "/images/realisations/installation-alarme-videosurveillance-maison-corconne/detecteur-mouvement-alarme-maison-corconne.webp",
          alt: "Détecteur de mouvement de l'alarme fixé dans l'angle d'un mur d'une maison à Corconne",
          width: 960,
          height: 1280,
        },
      ],
    },
  },
  {
    slug: "installation-cameras-hikvision-alarme-ajax-prades-le-lez",
    title: "2 caméras Hikvision et alarme Ajax pour une maison à Prades-le-Lez",
    tags: ["Vidéosurveillance", "Alarme"],
    year: "2026",
    city: "Prades-le-Lez",
    location: "Prades-le-Lez (34 - Hérault)",
    image: {
      src: "/images/realisations/installation-cameras-hikvision-alarme-ajax-prades-le-lez/installation-camera-surveillance-hikvision-alarme-somfy-prades-le-lez.webp",
      alt: "Caméra de surveillance Hikvision noire installée sous l'avant-toit d'une maison à Prades-le-Lez (34 - Hérault), avec remplacement de l'alarme Somfy par une alarme Ajax",
      width: 960,
      height: 1280,
    },
    page: {
      metaTitle: "Installation vidéosurveillance et alarme à Prades-le-Lez | Alarme Occitanie",
      metaDescription:
        "Réalisation à Prades-le-Lez (34) : remplacement d'une alarme Somfy par un système Ajax et pose de 2 caméras de surveillance Hikvision noires chez un particulier.",
      client: "Particulier",
      intro:
        "Installation de vidéosurveillance Hikvision et remplacement d'une ancienne alarme Somfy hors service par un système Ajax, chez un particulier à Prades-le-Lez. Tous les points d'entrée de la maison sont désormais sécurisés, et l'extérieur est protégé par 2 caméras Hikvision noires, choisies par le client, et des détecteurs extérieurs.",
      besoin:
        "Le client souhaitait moderniser son système de sécurité en remplaçant son ancienne alarme Somfy et en installant un système de vidéosurveillance pour assurer la protection des espaces extérieurs de son habitation. Pour une intégration esthétique et discrète, il avait également exprimé une préférence pour des caméras de couleur noire.",
      intervention: [
        "Remplacement de l'ancienne alarme Somfy par un système d'alarme Ajax.",
        "Pose de 2 caméras de surveillance Hikvision en extérieur, de couleur noire, demandée par le client.",
        "Mise en service et prise en main de l'installation avec le client.",
      ],
      faq: [
        {
          question: "Peut-on remplacer une ancienne alarme qui ne fonctionne plus ?",
          answer:
            "Oui. À Prades-le-Lez, l'ancienne alarme Somfy du client était hors service : nous l'avons remplacée par un système d'alarme Ajax, qui sécurise désormais tous les points d'entrée de la maison.",
        },
        {
          question: "Peut-on choisir la couleur des caméras de surveillance ?",
          answer:
            "Oui, selon les modèles. Ici, le client souhaitait des caméras noires pour une intégration plus esthétique et discrète : nous avons posé 2 caméras de surveillance Hikvision de couleur noire.",
        },
        {
          question: "Comment l'extérieur de la maison est-il protégé ?",
          answer:
            "Par les 2 caméras de surveillance Hikvision, ainsi que par des détecteurs extérieurs et une sirène extérieure reliés à la nouvelle alarme Ajax.",
        },
      ],
      brands: [brands.hikvision, brands.ajax],
      photos: [
        {
          src: "/images/realisations/installation-cameras-hikvision-alarme-ajax-prades-le-lez/camera-hikvision-noire-mur-pierre-prades-le-lez.webp",
          alt: "Caméra de surveillance Hikvision noire fixée sur un mur en parement pierre, à l'extérieur d'une maison à Prades-le-Lez",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/installation-cameras-hikvision-alarme-ajax-prades-le-lez/detecteur-exterieur-ajax-maison-prades-le-lez.webp",
          alt: "Détecteur de mouvement extérieur Ajax blanc posé dans l'angle d'une terrasse couverte, sous le plafond en bois, à Prades-le-Lez",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/installation-cameras-hikvision-alarme-ajax-prades-le-lez/sirene-exterieure-ajax-prades-le-lez.webp",
          alt: "Sirène extérieure Ajax installée sur la façade d'une maison à Prades-le-Lez, reliée à la nouvelle alarme Ajax",
          width: 1200,
          height: 1600,
        },
      ],
    },
  },
  {
    slug: "installation-videosurveillance-residence-montpellier",
    title: "4 caméras dont 2 à double objectif pour une résidence à Montpellier",
    tags: ["Vidéosurveillance"],
    year: "2026",
    city: "Montpellier",
    location: "Montpellier (34 - Hérault)",
    image: {
      src: "/images/realisations/installation-videosurveillance-residence-montpellier/camera-double-objectif-dahua-parking-residence-montpellier.webp",
      alt: "Caméra de surveillance Dahua à double objectif fixée au plafond du parking souterrain d'une résidence à Montpellier",
      width: 1087,
      height: 1447,
    },
    coverPosition: "center 35%",
    page: {
      metaTitle: "Installation vidéosurveillance résidence à Montpellier | Alarme Occitanie",
      metaDescription:
        "Réalisation à Montpellier : 4 caméras de surveillance, dont 2 caméras Dahua à double objectif, pour couvrir toute une résidence avec moins de matériel et un budget maîtrisé.",
      client: "Copropriété",
      intro:
        "Installation de vidéosurveillance pour une résidence à Montpellier : 4 caméras de surveillance, dont 2 caméras Dahua à double objectif, couvrent toutes les surfaces à surveiller, là où 6 caméras classiques auraient été nécessaires.",
      besoin:
        "La copropriété souhaitait sécuriser les parties communes de la résidence, dont le parking souterrain, en couvrant toutes les zones nécessaires tout en respectant son budget.",
      intervention: [
        "Étude de la couverture : 6 caméras classiques étaient prévues au départ pour surveiller toutes les zones.",
        "Choix de 2 caméras Dahua à double objectif, qui filment chacune deux directions à la fois : 4 caméras suffisent au lieu de 6.",
        "Moins de matériel et moins de main-d'œuvre, pour un coût réduit qui respecte le budget du client.",
        "Pose des 4 caméras et du coffret technique, puis mise en service : toutes les surfaces prévues sont couvertes.",
      ],
      faq: [
        {
          question: "Qu'est-ce qu'une caméra à double objectif ?",
          answer:
            "C'est une caméra équipée de deux objectifs qui filment chacun une direction différente. Une seule caméra couvre ainsi deux zones, là où il en faudrait sinon deux.",
        },
        {
          question: "Comment réduire le coût d'une installation de vidéosurveillance en copropriété ?",
          answer:
            "En adaptant le matériel au lieu. Dans cette résidence de Montpellier, 6 caméras classiques étaient prévues ; grâce à 2 caméras à double objectif, 4 caméras ont suffi, avec moins de matériel et moins de main-d'œuvre, pour respecter le budget de la copropriété.",
        },
        {
          question: "Toutes les zones sont-elles bien couvertes avec seulement 4 caméras ?",
          answer:
            "Oui. Les 2 caméras à double objectif filment chacune deux directions : les 4 caméras couvrent toutes les surfaces que la copropriété souhaitait surveiller, dont le parking souterrain.",
        },
      ],
      brands: [brands.dahua],
      photos: [
        {
          src: "/images/realisations/installation-videosurveillance-residence-montpellier/camera-dome-parking-souterrain-residence-montpellier.webp",
          alt: "Caméra dôme de vidéosurveillance fixée sur un mur en béton du parking souterrain d'une résidence à Montpellier",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/installation-videosurveillance-residence-montpellier/coffret-technique-videosurveillance-residence-montpellier.webp",
          alt: "Coffret technique de l'installation de vidéosurveillance, fixé au mur dans les parties communes d'une résidence à Montpellier",
          width: 1086,
          height: 1448,
        },
      ],
    },
  },
  {
    slug: "installation-camera-alarme-maison-mauguio",
    // Only on /realisations (user, 2026-12-02): the homepage keeps its 6 projects.
    homepage: false,
    title: "Installation caméra de surveillance et alarme Ajax pour particulier à Mauguio",
    tags: ["Vidéosurveillance", "Alarme"],
    year: "2026",
    city: "Mauguio",
    location: "Mauguio (34 - Hérault)",
    image: {
      src: "/images/realisations/installation-camera-alarme-maison-mauguio/installation-camera-dahua-alarme-ajax-maison-mauguio.webp",
      alt: "Caméra de surveillance Dahua et détecteur de mouvement Ajax dans l'angle du plafond d'une maison à Mauguio (Hérault)",
      width: 960,
      height: 1280,
    },
    // Facts from the user (2026-12-02): the owner had just been robbed and called us the same week; one camera
    // inside the house with motion detection, recording 24/7; the alarm covers every entrance and the parking.
    // The outdoor siren and the indoor motion detector are what the photos show.
    page: {
      metaTitle: "Installation alarme et vidéosurveillance à Mauguio | Alarme Occitanie",
      metaDescription:
        "Réalisation à Mauguio (34) : après un vol, alarme Ajax sur toutes les entrées et le parking d'une maison, et caméra intérieure qui enregistre 24 h/24.",
      client: "Particulier",
      intro:
        "Installation d'une alarme Ajax et d'une caméra de surveillance Dahua dans une maison à Mauguio, après un vol. L'alarme protège toutes les entrées et le parking de la maison, et la caméra intérieure enregistre 24 h/24.",
      besoin:
        "Le propriétaire de cette maison à Mauguio venait d'être victime d'un vol. La semaine même, il nous a contactés pour installer une alarme et un système de vidéosurveillance, afin d'être protégé en cas de nouvelle intrusion.",
      intervention: [
        "Prise de contact la semaine même du vol.",
        "Pose d'une caméra de surveillance Dahua à l'intérieur de la maison, avec détection de mouvement.",
        "Enregistrement vidéo 24 h/24.",
        "Installation d'une alarme Ajax : détecteurs d'ouverture sur toutes les entrées de la maison et détecteurs de mouvement.",
        "Détection d'intrusion jusque dans le parking de la maison.",
        "Sirène extérieure sur la façade.",
      ],
      faq: [
        {
          question: "Peut-on faire installer une alarme juste après un vol ?",
          answer:
            "Oui. À Mauguio, le propriétaire nous a contactés la semaine même du vol : nous avons protégé toutes les entrées et le parking de sa maison avec une alarme Ajax, et installé une caméra de surveillance à l'intérieur. Nous intervenons en général dans la semaine, et le jour même en cas d'urgence.",
        },
        {
          question: "Une caméra de surveillance peut-elle enregistrer 24 h/24 ?",
          answer:
            "Oui. La caméra Dahua installée à l'intérieur de cette maison à Mauguio enregistre en continu, 24 h/24, et détecte les mouvements. En cas d'intrusion, les images permettent de voir ce qui s'est passé.",
        },
        {
          question: "Une alarme peut-elle aussi protéger le parking d'une maison ?",
          answer:
            "Oui. À Mauguio, nous avons posé un détecteur de mouvement Ajax dans le parking de la maison : une intrusion à cet endroit déclenche l'alarme, comme sur les entrées de la maison.",
        },
      ],
      brands: [brands.dahua, brands.ajax],
      // User's list (2026-12-09): turret camera, motion detector, Ajax keypad, door contact, sirens, remote
      // control, "etc.". The hub is my addition for that "etc." (whether it is the 4G one is NOT confirmed),
      // and « sirens » is read as outdoor + indoor.
      products: [
        products.dahuaTurret,
        products.ajaxHub4g,
        products.ajaxKeypad,
        products.ajaxMotionProtect,
        products.ajaxDoorProtect,
        products.ajaxStreetSiren,
        products.ajaxHomeSiren,
        products.ajaxSpaceControl,
      ],
      photos: [
        {
          src: "/images/realisations/installation-camera-alarme-maison-mauguio/detecteur-ouverture-ajax-porte-maison-mauguio.webp",
          alt: "Détecteur d'ouverture Ajax posé en haut d'une porte d'une maison à Mauguio",
          width: 1536,
          height: 2048,
        },
        {
          src: "/images/realisations/installation-camera-alarme-maison-mauguio/detecteur-mouvement-ajax-interieur-maison-mauguio.webp",
          alt: "Détecteur de mouvement Ajax dans l'angle d'une pièce, au-dessus d'une porte, dans une maison à Mauguio",
          width: 1536,
          height: 2048,
        },
        {
          src: "/images/realisations/installation-camera-alarme-maison-mauguio/detecteur-mouvement-ajax-parking-maison-mauguio.webp",
          alt: "Détecteur de mouvement Ajax fixé sur une poutre en bois dans le parking d'une maison à Mauguio",
          width: 1536,
          height: 2048,
        },
        {
          src: "/images/realisations/installation-camera-alarme-maison-mauguio/sirene-exterieure-ajax-facade-maison-mauguio.webp",
          alt: "Sirène extérieure Ajax fixée sur la façade crépie d'une maison à Mauguio (Hérault)",
          width: 1536,
          height: 2048,
        },
      ],
    },
  },
  {
    slug: "installation-8-cameras-surveillance-villa-anduze",
    title: "8 caméras de surveillance à détection humaine pour une villa à Anduze",
    tags: ["Vidéosurveillance"],
    year: "2026",
    city: "Anduze",
    location: "Anduze (30 - Gard)",
    image: {
      src: "/images/realisations/installation-8-cameras-surveillance-villa-anduze/installation-8-cameras-surveillance-villa-anduze.webp",
      alt: "Caméra de surveillance Dahua avec détection humaine, flash et sirène, installée sur une villa à Anduze (Gard)",
      width: 960,
      height: 1280,
    },
    page: {
      metaTitle: "8 caméras Dahua avec détection humaine à Anduze | Alarme Occitanie",
      metaDescription:
        "Réalisation à Anduze (30) : 8 caméras de surveillance Dahua avec détection humaine, flash et sirène intégrés, couplées à l'alarme Ajax déjà en place dans une villa.",
      client: "Particulier",
      intro:
        "Installation de vidéosurveillance à Anduze : 8 caméras de surveillance Dahua avec détection humaine intelligente, flash lumineux et sirène intégrés, couplées au système d'alarme Ajax déjà en place dans cette villa. Toute présence humaine aux abords de la propriété est détectée et l'intrus est dissuadé immédiatement.",
      besoin:
        "Le propriétaire de cette villa, déjà équipé d'une alarme Ajax, souhaitait compléter sa protection avec un système de vidéosurveillance capable de repérer une présence humaine et de dissuader les intrus avant qu'ils n'atteignent la maison.",
      intervention: [
        "Pose de 8 caméras de surveillance Dahua autour de la villa.",
        "Détection humaine intelligente : les caméras distinguent une personne d'un animal ou d'un mouvement de végétation, pour limiter les fausses alertes.",
        "Flash lumineux et sirène intégrés aux caméras, déclenchés en cas d'intrusion pour faire fuir l'intrus.",
        "Couplage des caméras avec le système d'alarme Ajax déjà installé chez le client.",
        "Mise en service et prise en main de l'installation avec le client.",
      ],
      faq: [
        {
          question: "Qu'est-ce que la détection humaine sur une caméra de surveillance ?",
          answer:
            "C'est une fonction intelligente qui permet à la caméra de distinguer une personne d'un animal ou d'un mouvement de végétation. Les alertes ne se déclenchent que pour une présence humaine, ce qui limite les fausses alertes.",
        },
        {
          question: "Peut-on relier des caméras de surveillance à une alarme déjà installée ?",
          answer:
            "Oui. Dans cette villa à Anduze, le propriétaire avait déjà une alarme Ajax : nous y avons couplé les 8 caméras de surveillance Dahua, sans remplacer son système d'alarme.",
        },
        {
          question: "À quoi servent le flash et la sirène intégrés aux caméras ?",
          answer:
            "Lorsqu'une présence humaine est détectée, la caméra déclenche son flash lumineux et sa sirène : l'intrus sait qu'il est repéré et il est dissuadé avant d'atteindre la maison.",
        },
      ],
      brands: [brands.dahua, brands.ajax],
      photos: [
        {
          src: "/images/realisations/installation-8-cameras-surveillance-villa-anduze/camera-dahua-flash-sirene-detection-humaine-villa-anduze.webp",
          alt: "Caméra tourelle Dahua avec projecteurs pour le flash dissuasif, installée près d'une lanterne sur la façade d'une villa à Anduze",
          width: 1200,
          height: 1600,
        },
        {
          src: "/images/realisations/installation-8-cameras-surveillance-villa-anduze/camera-dome-dahua-sous-plafond-villa-anduze.webp",
          alt: "Caméra dôme Dahua fixée sous un plafond, au-dessus d'un mur en pierre, dans une villa à Anduze (Gard)",
          width: 1086,
          height: 1448,
        },
        {
          src: "/images/realisations/installation-8-cameras-surveillance-villa-anduze/camera-dome-dahua-interieur-villa-anduze.webp",
          alt: "Caméra dôme Dahua installée au plafond, dans l'angle d'une pièce d'une villa à Anduze",
          width: 1200,
          height: 1600,
        },
      ],
    },
  },
];

export const realisations = allRealisations.filter((r) => !r.hidden);

// The homepage « Nos dernières réalisations » section.
export const homepageRealisations = realisations.filter((r) => r.homepage !== false);

// Page listing every project (linked from the menu, the footer and each project's breadcrumb).
export const realisationsHref = "/realisations";
export const realisationHref = (slug: string) => `/realisations/${slug}`;

// Projects that have their own page.
export const publishedRealisations = realisations.filter((r) => r.page);
