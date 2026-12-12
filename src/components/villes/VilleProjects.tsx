import { RealisationCard } from "@/components/home/Realisations";
import type { Realisation } from "@/lib/realisations";

// Several jobs on one city-template page (the « alarme Ajax » page): the heading of « Notre dernière
// intervention » with the cards and the grid of /realisations. No new design.
export function VilleProjects({ title, text, projects }: { title: string; text: string; projects: Realisation[] }) {
  return (
    <section className="px-[1.3rem] pt-16 min-[769px]:px-8 min-[769px]:pt-20">
      <div className="mx-auto mb-10 text-center leading-[1.65]">
        <h2 className="mx-auto max-w-[53.125rem] font-poppins text-[1.6rem] leading-[1.2] font-bold tracking-[-0.5px] text-[#1a1a1a] min-[769px]:text-[2.2rem]">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-[43.75rem] text-[1.05rem] text-[#555] min-[769px]:text-[1.15rem]">{text}</p>
      </div>

      <div className="mx-auto grid max-w-[75rem] grid-cols-3 gap-8 [line-height:normal] max-[968px]:grid-cols-2 max-[640px]:grid-cols-1 max-[640px]:gap-6">
        {projects.map((project) => (
          <RealisationCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
