"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredListings, soldListings } from "@/lib/data/homepage";
import { ListingCard } from "@/components/home/ListingCard";
import { NeighborhoodPanel } from "@/components/home/NeighborhoodPanel";
import { cn } from "@/lib/utils";

type Tab = "featured" | "sold";

export function ListingsSection() {
  const [tab, setTab] = useState<Tab>("featured");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const listings = tab === "featured" ? featuredListings : soldListings;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [tab]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, tab]);

  return (
    <section id="listings" className="relative z-20 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 lg:mb-12">
          <NeighborhoodPanel variant="inline" />
        </div>

        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex gap-8">
            {(["featured", "sold"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "relative pb-3 text-sm font-medium uppercase tracking-widest transition-colors",
                  tab === t
                    ? "text-neutral-900"
                    : "text-neutral-400 hover:text-neutral-600",
                )}
              >
                {t === "featured" ? "Featured" : "Recent Solds"}
                {tab === t && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-teal" />
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              className="flex h-10 w-10 items-center justify-center bg-teal text-white transition-colors hover:bg-teal-dark"
              aria-label="Previous listing"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="flex h-10 w-10 items-center justify-center bg-teal text-white transition-colors hover:bg-teal-dark"
              aria-label="Next listing"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="min-h-[320px]">
          <div className="overflow-hidden" ref={emblaRef} key={tab}>
            <div className="flex gap-6">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="min-w-0 shrink-0 grow-0 basis-full lg:basis-[92%]"
                >
                  <ListingCard listing={listing} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {listings.map((listing, index) => (
              <button
                key={listing.id}
                type="button"
                onClick={() => scrollTo(index)}
                aria-label={`Go to listing ${index + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  selectedIndex === index
                    ? "w-6 bg-teal"
                    : "w-2 bg-neutral-300 hover:bg-teal/50",
                )}
              />
            ))}
          </div>

          <p className="mt-3 text-center text-xs text-neutral-400 lg:hidden">
            Swipe to browse listings
          </p>
        </div>
      </div>
    </section>
  );
}
