import Link from "next/link";
import { quoteHref } from "@/lib/navigation";
import { site } from "@/lib/site";

// Navy call-to-action box (same as the réalisation pages): title, one line of copy, devis button + phone.
export function CtaBanner({ title, text, className = "" }: { title: string; text: string; className?: string }) {
  return (
    <section data-nav-dark className={`rounded-[1.125rem] bg-navy px-6 py-10 text-center text-white min-[769px]:px-12 ${className}`}>
      <h2 className="font-poppins text-[1.5rem] leading-[1.25] font-bold min-[769px]:text-[1.8rem]">{title}</h2>
      <p className="mx-auto mt-3 max-w-[35rem] text-white/80">{text}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
        <Link
          href={quoteHref}
          className="rounded-full bg-gold px-7 py-3 font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
        >
          Obtenir mon devis
        </Link>
        <a
          href={site.phone.href}
          className="rounded-full border-2 border-white/30 px-7 py-[0.65rem] font-semibold transition-colors hover:border-gold hover:text-gold"
        >
          {site.phone.display}
        </a>
      </div>
    </section>
  );
}
