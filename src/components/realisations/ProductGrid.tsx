import Image from "next/image";
import type { Product } from "@/lib/realisations";

// Product cards (manufacturer picture + name): « Le matériel installé » on a job page, and the Ajax page's
// equipment section. No tile behind the pictures (user, 2026-12-08): they sit straight on the page.
export function ProductGrid({ products, className = "" }: { products: Product[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-6 min-[640px]:grid-cols-3 min-[1000px]:grid-cols-4 ${className}`}>
      {products.map((product) => (
        <li key={`${product.name}|${product.model ?? ""}`}>
          <div className="flex aspect-square items-center justify-center p-3">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              sizes="(min-width: 1537px) 16vw, (min-width: 1000px) 250px, (min-width: 640px) 30vw, 45vw"
              className="size-full object-contain"
            />
          </div>
          {/* Centred under its picture (user, 2026-12-09): the pictures sit in the middle of their column. */}
          <p className="mt-3 text-center text-[0.95rem] leading-[1.35] font-semibold text-[#1a1a1a]">{product.name}</p>
          {/* The manufacturer's product name, only on the Ajax equipment page. */}
          {product.model && <p className="mt-1 text-center text-[0.8rem] leading-[1.35] text-[#777]">{product.model}</p>}
        </li>
      ))}
    </ul>
  );
}
