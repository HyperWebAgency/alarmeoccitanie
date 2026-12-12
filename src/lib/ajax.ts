// The Ajax equipment page (/materiel-ajax): every device of Ajax's « Baseline » range sold in France, as listed
// on ajax.systems on 2026-12-11 (its four families: intrusion protection, video surveillance, fire detection,
// comfort and automation). Asked by the user (2026-12-11): "a page on the materials we install with Ajax … every
// single baseline material that Ajax has with its pictures".
//
// - Pictures: Ajax's official product pictures (spec pages of ajax.systems, white versions, transparent
//   background), trimmed and converted to WebP in public/images/produits/ajax/. Three devices only exist with a
//   white background (GlassProtect, MotionProtect Plus, DoubleButton), two only as small pictures (Transmitter,
//   StreetSiren DoubleDeck — the large one shows a placeholder logo), Relay and WallSwitch only exist in black.
// - No light switches (LightSwitch): the user had the « Interrupteurs » group removed (2026-12-11), after
//   finding that their pictures show nothing (a flat touch panel with no button). Don't add them back unasked.
// - One card per device: versions that only differ by a detail share a card (2G / 4G hubs, 5 or 8 MP cameras,
//   lens length, battery or mains power for FireProtect 2, 8 or 16 channels for the recorders, valve diameter).
// - Left out on purpose: versions not sold in France (US 120 V switches, UL detectors, type B / F / G plugs,
//   Takeover Module), spare boards and accessories (power-supply boards, Hub BP without casing, CoverPlate), and
//   HomeSiren Plus (« bientôt disponible » on ajax.systems that day).
// - `name` is our own short French description, written from Ajax's official one-line description (never the
//   words « sans fil »); `model` is Ajax's product name. This page is the only place where model names are
//   shown (the job pages keep titles only — user, 2026-12-08): 70 devices can't be told apart without them.

import type { Product } from "./realisations";

export type AjaxFamily = { id: string; title: string; intro: string; groups: { title: string; products: Product[] }[] };

export const materielAjaxHref = "/materiel-ajax";

const p = (slug: string, name: string, model: string, width: number, height: number): Product => ({
  name,
  model,
  image: { src: `/images/produits/ajax/${slug}.webp`, alt: `${name} Ajax ${model}`, width, height },
});

export const ajaxCatalogue: AjaxFamily[] = [
  {
    id: "alarme",
    title: "Alarme anti-intrusion",
    intro: "Les centrales, les détecteurs, les sirènes, les claviers et les télécommandes d'un système d'alarme Ajax.",
    groups: [
      {
        title: "Centrales d'alarme",
        products: [
          p("hub", "Centrale d'alarme", "Hub (2G / 4G)", 449, 449),
          p("hub-2", "Centrale d'alarme avec vérification photo", "Hub 2 (2G / 4G)", 449, 449),
          p("hub-2-plus", "Centrale d'alarme Wi-Fi avec vérification photo", "Hub 2 Plus", 449, 449),
          p("hub-bp", "Centrale d'alarme sur batterie", "Hub BP", 520, 640),
          p("superior-hub-hybrid", "Centrale d'alarme hybride, filaire et radio", "Superior Hub Hybrid (4G)", 433, 640),
        ],
      },
      {
        title: "Répéteurs de signal",
        products: [
          p("rex", "Répéteur de signal", "ReX", 449, 449),
          p("rex-2", "Répéteur de signal avec vérification photo", "ReX 2", 449, 449),
        ],
      },
      {
        title: "Détecteurs d'ouverture et de bris de vitre",
        products: [
          p("doorprotect", "Détecteur d'ouverture", "DoorProtect", 236, 512),
          p("doorprotect-plus", "Détecteur d'ouverture, de chocs et d'inclinaison", "DoorProtect Plus", 236, 512),
          p("glassprotect", "Détecteur de bris de vitre", "GlassProtect", 154, 640),
        ],
      },
      {
        title: "Détecteurs de mouvement intérieurs",
        products: [
          p("motionprotect", "Détecteur de mouvement", "MotionProtect", 374, 640),
          p("motionprotect-plus", "Détecteur de mouvement infrarouge et micro-ondes", "MotionProtect Plus", 381, 640),
          p("motionprotect-curtain", "Détecteur de mouvement rideau", "MotionProtect Curtain", 167, 640),
          p("combiprotect", "Détecteur de mouvement et de bris de vitre", "CombiProtect", 374, 640),
          p("motioncam", "Détecteur de mouvement avec prise de photo", "MotionCam / MotionCam (PhOD)", 300, 624),
        ],
      },
      {
        title: "Détecteurs de mouvement extérieurs",
        products: [
          p("motionprotect-outdoor", "Détecteur de mouvement extérieur", "MotionProtect Outdoor", 191, 532),
          p("motioncam-outdoor", "Détecteur de mouvement extérieur avec prise de photo", "MotionCam Outdoor / MotionCam Outdoor (PhOD)", 285, 640),
          p("motioncam-outdoor-highmount", "Détecteur extérieur avec prise de photo, pose entre 2 et 4 m de haut", "MotionCam Outdoor HighMount (PhOD)", 260, 640),
          p("dualcurtain-outdoor", "Détecteur de mouvement rideau extérieur, deux directions", "DualCurtain Outdoor", 342, 448),
          p("curtain-outdoor", "Détecteur de mouvement rideau extérieur", "Curtain Outdoor", 244, 463),
          p("curtain-outdoor-mini", "Détecteur de mouvement rideau extérieur compact", "Curtain Outdoor Mini", 186, 640),
          p("curtaincam-outdoor-highmount", "Détecteur rideau extérieur avec prise de photo, pose entre 2 et 4 m de haut", "CurtainCam Outdoor HighMount (PhOD)", 263, 640),
        ],
      },
      {
        title: "Sirènes",
        products: [
          p("homesiren", "Sirène intérieure", "HomeSiren", 440, 441),
          p("streetsiren", "Sirène extérieure", "StreetSiren", 543, 545),
          p("streetsiren-doubledeck", "Sirène extérieure à façade personnalisable", "StreetSiren DoubleDeck", 208, 208),
        ],
      },
      {
        title: "Claviers",
        products: [
          p("keypad", "Clavier tactile", "KeyPad", 367, 534),
          p("keypad-plus", "Clavier tactile avec lecteur de cartes et de badges", "KeyPad Plus", 366, 536),
          p("keypad-touchscreen", "Clavier à écran tactile", "KeyPad TouchScreen", 258, 632),
          p("keypad-outdoor", "Clavier pour l'extérieur", "KeyPad Outdoor", 170, 640),
        ],
      },
      {
        title: "Télécommandes et boutons",
        products: [
          p("spacecontrol", "Télécommande", "SpaceControl", 291, 512),
          p("button", "Bouton de panique", "Button", 422, 558),
          p("doublebutton", "Bouton d'urgence", "DoubleButton", 438, 564),
        ],
      },
      {
        title: "Relais et modules",
        products: [
          p("relay", "Relais à contact sec", "Relay", 602, 508),
          p("wallswitch", "Relais de puissance", "WallSwitch", 602, 508),
          p("speakerphone", "Module d'interphonie pour la levée de doute audio", "SpeakerPhone", 462, 462),
          p("multitransmitter", "Module d'intégration pour 18 appareils d'autres marques", "MultiTransmitter", 521, 640),
          p("transmitter", "Module d'intégration pour un appareil d'une autre marque", "Transmitter", 75, 182),
          p("vhfbridge", "Module de liaison avec un émetteur VHF", "vhfBridge", 372, 527),
        ],
      },
    ],
  },
  {
    id: "videosurveillance",
    title: "Vidéosurveillance",
    intro: "Les caméras Ajax, en 5 ou 8 mégapixels, et leurs enregistreurs.",
    groups: [
      {
        title: "Caméras",
        products: [
          p("turretcam", "Caméra tourelle", "TurretCam (5 ou 8 MP)", 530, 560),
          p("turretcam-hl", "Caméra tourelle à éclairage hybride", "TurretCam HL (5 ou 8 MP)", 528, 556),
          p("turretcam-hlvf", "Caméra tourelle à objectif varifocal motorisé", "TurretCam HLVF (5 ou 8 MP)", 542, 554),
          p("bulletcam", "Caméra tube", "BulletCam (5 ou 8 MP)", 551, 315),
          p("bulletcam-hl", "Caméra tube à éclairage hybride", "BulletCam HL (5 ou 8 MP)", 640, 490),
          p("bulletcam-hlvf", "Caméra tube à objectif varifocal motorisé", "BulletCam HLVF (5 ou 8 MP)", 640, 515),
          p("domecam-mini", "Caméra dôme", "DomeCam Mini (5 ou 8 MP)", 523, 436),
          p("domecam-mini-hl", "Caméra dôme à éclairage hybride", "DomeCam Mini HL (5 ou 8 MP)", 640, 400),
          p("domecam-hlvf", "Caméra dôme à objectif varifocal motorisé", "DomeCam HLVF (5 ou 8 MP)", 640, 588),
          p("indoorcam", "Caméra intérieure Wi-Fi", "IndoorCam", 412, 505),
          p("doorbell", "Sonnette vidéo", "DoorBell", 196, 606),
        ],
      },
      {
        title: "Enregistreurs vidéo",
        products: [
          p("nvr", "Enregistreur vidéo 8 ou 16 canaux", "NVR / NVR DC", 448, 447),
          p("nvr-h", "Enregistreur vidéo avec sortie HDMI", "NVR HAC / NVR HDC", 496, 462),
          p("nvr-h2d", "Enregistreur vidéo HDMI 4K à deux disques durs", "NVR H2DAC", 640, 326),
          p("nvr-h2d-poe", "Enregistreur vidéo HDMI 4K à deux disques durs et ports PoE", "NVR H2D8PAC / NVR H2D16PAC", 640, 326),
        ],
      },
    ],
  },
  {
    id: "incendie",
    title: "Détection incendie",
    intro: "Les détecteurs de fumée, de chaleur et de monoxyde de carbone, et les déclencheurs manuels.",
    groups: [
      {
        title: "Détecteurs",
        products: [
          p("fireprotect-2-fumee", "Détecteur de fumée et de chaleur", "FireProtect 2 (Heat/Smoke)", 449, 449),
          p("fireprotect-2-fumee", "Détecteur de fumée, de chaleur et de monoxyde de carbone", "FireProtect 2 (Heat/Smoke/CO)", 449, 449),
          p("fireprotect-2", "Détecteur de chaleur", "FireProtect 2 (Heat)", 449, 449),
          p("fireprotect-2", "Détecteur de monoxyde de carbone", "FireProtect 2 (CO)", 449, 449),
          p("fireprotect-2", "Détecteur de chaleur et de monoxyde de carbone", "FireProtect 2 (Heat/CO)", 449, 449),
          p("fireprotect", "Détecteur de fumée et de chaleur", "FireProtect", 544, 544),
          p("fireprotect", "Détecteur de fumée, de chaleur et de monoxyde de carbone", "FireProtect Plus", 544, 544),
        ],
      },
      {
        title: "Déclencheurs manuels",
        products: [
          p("manualcallpoint-rouge", "Déclencheur manuel d'alarme incendie", "ManualCallPoint (Red)", 447, 446),
          p("manualcallpoint", "Déclencheur manuel programmable", "ManualCallPoint (blanc, bleu, vert ou jaune)", 384, 383),
        ],
      },
    ],
  },
  {
    id: "confort",
    title: "Confort et automatisation",
    intro: "Les prises, les détecteurs de fuite d'eau et les moniteurs de qualité de l'air.",
    groups: [
      {
        title: "Prises",
        products: [
          p("outlet", "Prise murale connectée avec suivi de la consommation", "Outlet [type E]", 450, 450),
          p("outlet-basic", "Prise murale avec terre", "Outlet (basic) [type E]", 450, 450),
          p("outlet-lan", "Prise murale Ethernet double", "Outlet (LAN)", 448, 448),
          p("socket", "Prise connectée avec suivi de la consommation", "Socket (type F)", 406, 310),
        ],
      },
      {
        title: "Eau et qualité de l'air",
        products: [
          p("leaksprotect", "Détecteur de fuite d'eau", "LeaksProtect", 542, 543),
          p("waterstop", "Vanne d'arrêt d'eau télécommandée", "WaterStop", 301, 630),
          p("lifequality", "Moniteur de température, d'humidité et de CO₂", "LifeQuality", 447, 445),
          p("lifequality-lite", "Moniteur de température et d'humidité", "LifeQuality Lite", 500, 500),
        ],
      },
    ],
  },
];

export const ajaxProductCount = ajaxCatalogue.reduce((n, f) => n + f.groups.reduce((m, g) => m + g.products.length, 0), 0);
