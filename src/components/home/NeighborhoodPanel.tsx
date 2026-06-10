import { MapPin } from "lucide-react";
import { neighbourhoods } from "@/lib/data/homepage";
import { cn } from "@/lib/utils";

type NeighborhoodPanelProps = {
  variant?: "card" | "inline";
  className?: string;
};

export function NeighborhoodPanel({
  variant = "card",
  className,
}: NeighborhoodPanelProps) {
  return (
    <div
      className={cn(
        variant === "card" &&
          "rounded-sm border border-neutral-100 bg-neutral-50 p-6 shadow-sm lg:p-8",
        className,
      )}
    >
      <h3
        className={cn(
          "font-display font-medium tracking-[-0.02em] text-teal",
          variant === "card"
            ? "mb-6 text-center text-xl md:text-2xl"
            : "mb-4 text-xl md:text-2xl",
        )}
      >
        Search by Neighborhood
      </h3>

      <ul
        className={cn(
          variant === "inline"
            ? "grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4"
            : "space-y-0",
        )}
      >
        {neighbourhoods.map((name) => (
          <li key={name}>
            <a
              href="#listings"
              className="group flex items-center justify-between border-b border-neutral-200/80 py-2.5 transition-colors hover:border-teal/30 md:py-2"
            >
              <span className="font-serif text-sm text-neutral-800 transition-colors group-hover:text-teal md:text-base">
                {name}
              </span>
              {variant === "card" && (
                <MapPin className="h-4 w-4 shrink-0 text-neutral-300 transition-all group-hover:translate-x-0.5 group-hover:text-teal" />
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
