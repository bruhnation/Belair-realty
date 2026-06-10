import { associates } from "@/lib/data/homepage";
import { AssociateCard } from "@/components/home/AssociateCard";

export function AssociatesSection() {
  return (
    <section
      id="associates"
      className="relative z-20 border-t border-neutral-200/80 bg-neutral-50 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 lg:mb-14">
          <p className="font-serif mb-3 text-sm font-normal uppercase tracking-[0.32em] text-teal md:text-base">
            Our team
          </p>
          <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-neutral-900 md:text-4xl">
            Associates
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-neutral-600 md:text-lg">
            The brokers and agents behind Bel-Air Realty Group.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 xl:grid-cols-4">
          {associates.map((associate) => (
            <AssociateCard key={associate.id} associate={associate} />
          ))}
        </div>
      </div>
    </section>
  );
}
