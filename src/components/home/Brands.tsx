import Image from "next/image";
import Link from "next/link";
import { alarmeAjaxHref } from "@/lib/villes";
import { StatCounter } from "./StatCounter";

type Logo = { src: string; alt: string; width: number; height: number };

// Left column, scrolling up. Sizes = actual file dimensions after downscale (2x displayed size).
const columnUp: Logo[] = [
  { src: "/images/brands/hikvision.webp", alt: "Hikvision vidéosurveillance Montpellier", width: 320, height: 63 },
  { src: "/images/brands/dahua.webp", alt: "Dahua caméra surveillance Montpellier", width: 262, height: 80 },
  { src: "/images/brands/ajax.webp", alt: "Ajax alarme Montpellier", width: 320, height: 71 },
  { src: "/images/brands/bosch.webp", alt: "Bosch système sécurité Montpellier", width: 320, height: 71 },
  { src: "/images/brands/honeywell.webp", alt: "Honeywell alarme intrusion Montpellier", width: 320, height: 66 },
  { src: "/images/brands/axis-communications.webp", alt: "Axis Communications sécurité Montpellier", width: 222, height: 80 },
  { src: "/images/brands/vanderbilt.webp", alt: "Vanderbilt alarme Montpellier", width: 317, height: 80 },
];

// Right column, scrolling down.
const columnDown: Logo[] = [
  { src: "/images/brands/visonic.webp", alt: "Visonic alarme sans fil Montpellier", width: 320, height: 64 },
  { src: "/images/brands/optex.webp", alt: "Optex détection extérieure Montpellier", width: 192, height: 80 },
  { src: "/images/brands/2n.webp", alt: "2N interphonie Montpellier", width: 169, height: 80 },
  { src: "/images/brands/neutronic.webp", alt: "Neutronic détection incendie Montpellier", width: 301, height: 80 },
  { src: "/images/brands/izyx.webp", alt: "Izyx contrôle accès Montpellier", width: 221, height: 80 },
  { src: "/images/brands/intratone.webp", alt: "Intratone interphonie Montpellier", width: 320, height: 56 },
  { src: "/images/brands/eden-innovations.webp", alt: "Eden Innovations sécurité Montpellier", width: 169, height: 80 },
];

// Key figures under the copy; each number counts up from 0 when it scrolls into view.
const stats = [
  { value: 1000, prefix: "+", suffix: "", label: "Installations réalisées" },
  { value: 20, prefix: "", suffix: " ans", label: "D'expertise" },
  { value: 100, prefix: "", suffix: "%", label: "Local" },
];

// 3 copies per column so the loop can scroll exactly one copy (33.33%) and repeat seamlessly.
const sets = [0, 1, 2];

function LogoColumn({ logos, direction }: { logos: Logo[]; direction: "up" | "down" }) {
  const scrollClass = direction === "up" ? "animate-brands-scroll-up" : "animate-brands-scroll-down";

  return (
    <div className="h-[31.25rem] shrink-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-[1001px]:h-[21.875rem] max-[1001px]:flex-[1_1_calc(50%-0.5rem)]">
      <div
        className={`flex flex-col gap-6 ${scrollClass} hover:[animation-play-state:paused] motion-reduce:animate-none`}
      >
        {sets.map((set) =>
          logos.map((logo) => (
            <div
              key={`${set}-${logo.src}`}
              className="flex min-h-[4.375rem] min-w-[13.75rem] items-center justify-center rounded-xl bg-white px-10 py-6 shadow-[0_0.125rem_0.625rem_rgba(0,0,0,0.06)] max-[1001px]:min-h-[3.4375rem] max-[1001px]:min-w-[9.375rem] max-[1001px]:px-6 max-[1001px]:py-4"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                aria-hidden={set > 0 || undefined}
                width={logo.width}
                sizes={`(min-width: 1537px) ${(logo.width / 15.36).toFixed(2)}vw, ${logo.width}px`}
                height={logo.height}
                className="h-10 w-auto max-w-40 object-contain max-[1001px]:h-[1.875rem] max-[1001px]:max-w-[7.5rem]"
              />
            </div>
          )),
        )}
      </div>
    </div>
  );
}

// "Les marques qu'on maîtrise" — scrolling logo columns either side of the copy, copied
// from zozo's video-surveillance page (the brand to exclude per the brief isn't present
// in this block to begin with — see final report).
export function Brands({ ajaxLink = true }: { ajaxLink?: boolean }) {
  return (
    <section className="bg-white px-16 py-20 [line-height:normal] max-[1001px]:px-6 max-[1001px]:py-12">
      <div className="mx-auto flex max-w-[75rem] items-center gap-16 max-[1001px]:flex-wrap max-[1001px]:justify-center max-[1001px]:gap-x-4 max-[1001px]:gap-y-8 max-[1001px]:text-center">
        <LogoColumn logos={columnUp} direction="up" />

        {/* Desktop: the copy sits in the upper part of the column instead of its vertical middle. */}
        <div className="min-w-[17.5rem] flex-1 self-start pt-6 text-center max-[1001px]:order-[-1] max-[1001px]:self-auto max-[1001px]:pt-0 max-[1001px]:min-w-0 max-[1001px]:flex-[1_1_100%]">
          <h2 className="mb-6 font-poppins text-[2.2rem] leading-[1.2] font-bold tracking-[-0.5px] text-[#1a1a1a] max-[1001px]:text-[1.5rem]">
            {/* One colour for the whole heading: no gold on « maîtrise » (user, 2026-12-11). */}
            Les marques qu&apos;on maîtrise
          </h2>
          <p className="text-[0.95rem] leading-[1.7] text-[#666]">
            Nous travaillons exclusivement avec les leaders du secteur de la sécurité. De la vidéosurveillance
            Hikvision et Dahua aux{" "}
            {/* Internal link to the « Installation d'alarme Ajax à Montpellier » page (SEO coach, 2026-12-11): one
                click from the homepage and from every city page. */}
            {ajaxLink && alarmeAjaxHref ? (
              <Link
                href={alarmeAjaxHref}
                className="font-medium text-[#2d2d2d] underline underline-offset-2 transition-colors duration-300 hover:text-gold-dark"
              >
                systèmes d&apos;alarme Ajax
              </Link>
            ) : (
              <>systèmes d&apos;alarme Ajax</>
            )}
            , chaque marque est sélectionnée pour sa fiabilité et ses performances.
          </p>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-[#e5e7eb] max-[1001px]:mt-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1.5 px-2">
                <dt className="text-[0.8rem] leading-[1.3] text-[#666] max-[1001px]:text-[0.75rem]">{s.label}</dt>
                <dd className="font-poppins text-[2rem] leading-none font-bold text-navy max-[1001px]:text-[1.6rem]">
                  <StatCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <LogoColumn logos={columnDown} direction="down" />
      </div>
    </section>
  );
}
