import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { quoteHref } from "@/lib/navigation";
import type { Photo } from "@/lib/realisations";
import type { VillePage } from "@/lib/villes";
import { GoogleIcon } from "@/components/ui/GoogleIcon";

const avatars = [
  { src: "/images/avatars/avatar1.webp", alt: "Client satisfait" },
  { src: "/images/avatars/avatar2.webp", alt: "Cliente satisfaite" },
  { src: "/images/avatars/avatar3.webp", alt: "Client satisfait" },
  { src: "/images/avatars/avatar4.webp", alt: "Cliente satisfaite" },
];

// Same fade-in + slide-up as the homepage hero (disabled for reduced motion).
const fadeUp =
  "[transform:translateY(1.875rem)] opacity-0 animate-hero-fade-in-up motion-reduce:[transform:none] motion-reduce:animate-none motion-reduce:opacity-100";

function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="#FBBC04" aria-hidden="true" className="size-4 max-[769px]:size-2.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

// City page hero: the homepage hero (photo background, dark gradient, selling points, Google badge, devis button)
// with the city's H1, intro and photo.
// "Installation de vidéosurveillance à Mauguio": on desktop « à <Ville> » starts the second line, like the
// homepage title (user, 2026-12-08: "à" was left hanging at the end of the first line on wide screens). On
// phones the title wraps by itself, with « à » glued to the city name by a non-breaking space.
function HeroTitle({ text }: { text: string }) {
  const cut = text.lastIndexOf(" à ");
  if (cut < 0) return text;
  return (
    <>
      {text.slice(0, cut)}
      <br className="max-md:hidden" />{" "}
      {/* « à <Ville> » stays in one piece: a hyphenated name (Saint-Gély-du-Fesc) must not break at a hyphen.
          inline-block + max-w-full, not nowrap: the name moves to the next line as a whole, and only wraps at a
          hyphen when it is wider than the screen (Saint-Mathieu-de-Tréviers on a small phone). */}
      <span className="inline-block max-w-full">
        à{"\u00A0"}
        {text.slice(cut + 3)}
      </span>
    </>
  );
}

export function VilleHero({ page, image, sellingPoints }: { page: VillePage; image: Photo; sellingPoints: string[] }) {
  return (
    <section
      data-nav-dark
      className="relative isolate flex min-h-[90vh] w-full items-center [line-height:normal] overflow-hidden px-[7%] max-[901px]:min-h-[50vh] max-md:px-[5%] max-md:pt-10"
    >
      {/* Faint gold glow in the center */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,153,47,0.1)_0%,transparent_50%)]"
      />

      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        sizes="100vw"
        style={page.imagePosition ? { objectPosition: page.imagePosition } : undefined}
        className="-z-10 object-cover"
      />

      {/* Dark gradient (darker on the text side) + extra dark layer behind the text, as on the homepage
          (lighter when the page asks for it). */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          page.lightOverlay
            ? "bg-[linear-gradient(to_right,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.55)_50%,rgba(0,0,0,0.25)_100%)]"
            : "bg-[linear-gradient(to_right,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0.65)_50%,rgba(0,0,0,0.35)_100%)]"
        }`}
      >
        <div
          className={`absolute inset-y-0 left-0 w-[55%] [mask-image:linear-gradient(to_right,black_70%,transparent_100%)] ${
            page.lightOverlay ? "bg-black/50" : "bg-black/65"
          }`}
        />
      </div>

      <div className="relative mt-24 max-w-[56.25rem] text-white max-md:mt-0 max-md:min-h-[12.5rem]">
        <h1
          className={`mb-[0.8rem] font-poppins text-[2.2rem] leading-[1.1] font-bold tracking-[-1px] min-[769px]:text-[clamp(2.3rem,4.1vw,3.2rem)] min-[769px]:leading-[1.12] max-md:mt-12 max-md:text-[1.4rem] ${fadeUp}`}
        >
          <HeroTitle text={page.h1} />
        </h1>

        <p
          className={`mb-6 max-w-[42.5rem] font-urbanist text-[1.2rem] font-light max-md:mb-3 max-md:text-[0.85rem] ${fadeUp} [animation-delay:0.05s]`}
        >
          {page.intro}
        </p>

        <ul className={`mb-8 flex flex-col gap-2 max-md:mb-4 max-md:gap-1.5 ${fadeUp} [animation-delay:0.4s]`}>
          {sellingPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2.5 text-[0.9rem] font-medium tracking-[0.3px] max-md:text-[0.8rem]"
            >
              <svg
                width="1.125rem"
                height="1.125rem"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="shrink-0 text-[#4CAF50]"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
              {point}
            </li>
          ))}
        </ul>

        {/* Google review badge */}
        <div className={`mb-6 flex w-fit items-center gap-[1.2rem] rounded-[3.75rem] bg-white/10 px-6 py-3 backdrop-blur-[0.625rem] max-[769px]:gap-2 max-[769px]:px-3 max-[769px]:py-1.5 ${fadeUp} [animation-delay:0.5s]`}>
          <GoogleIcon className="size-6 shrink-0 max-[769px]:size-[1.125rem]" />

          <div className="flex">
            {avatars.map((a, i) => (
              <div
                key={a.src}
                style={{ zIndex: avatars.length - i }}
                className="relative size-[2.375rem] overflow-hidden rounded-full border-2 border-white/80 not-first:-ml-3 max-[769px]:size-6"
              >
                <Image src={a.src} alt={a.alt} width={38} sizes="(min-width: 1537px) 2.47vw, 38px" height={38} className="size-full object-cover" />
              </div>
            ))}
          </div>

          <div className="flex flex-col">
            <span className="text-[1.1rem] leading-[1.2] font-bold max-[769px]:text-[0.75rem]">
              + de {site.rating.count}
            </span>
            <span className="text-[0.8rem] text-white/65 max-[769px]:text-[0.6rem]">Avis Google</span>
          </div>

          <div aria-hidden="true" className="h-[2.1875rem] w-px bg-white/25 max-[769px]:h-7" />

          <div className="flex flex-col items-center">
            <span className="text-[1.1rem] leading-[1.2] font-bold max-[769px]:text-[0.75rem]">
              {site.rating.value}/5
            </span>
            <div className="flex gap-px" aria-label={`Note de ${site.rating.value} sur 5`} role="img">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} />
              ))}
            </div>
          </div>
        </div>

        <div className={`flex min-h-[3.75rem] flex-col gap-3 max-md:mt-2 max-md:items-start ${fadeUp} [animation-delay:0.6s]`}>
          <Link
            href={quoteHref}
            className="group inline-flex w-fit items-center gap-4 rounded-full border-2 border-gold bg-gold px-14 py-5 text-[1.1rem] font-bold tracking-[1px] text-navy transition-colors duration-300 max-md:px-[1.4rem] max-md:py-2.5 max-md:text-[0.75rem] max-md:tracking-[0.5px] pointer-fine:hover:bg-white"
          >
            Demander un devis gratuit
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-6 max-md:size-4"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
