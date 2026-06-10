import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bath, Bed, Maximize2, MapPin } from "lucide-react";
import type { Listing } from "@/lib/data/homepage";
import { Button } from "@/components/ui/Button";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-neutral-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg md:flex-row">
      <Link
        href={listing.href}
        className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden md:aspect-[16/11] md:w-[55%] md:min-h-[280px]"
      >
        <Image
          src={listing.image}
          alt={listing.address}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 55vw"
          unoptimized
        />
      </Link>

      <div className="flex flex-1 flex-col justify-center p-6 md:p-8 lg:p-10">
        {listing.type && (
          <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
            {listing.type}
          </span>
        )}

        <h3 className="mb-2 font-serif text-xl font-bold uppercase leading-tight text-neutral-900 md:text-2xl">
          <Link href={listing.href} className="hover:text-teal transition-colors">
            {listing.address}
          </Link>
        </h3>

        <p className="mb-4 flex items-center gap-1.5 text-sm text-neutral-500">
          <MapPin className="h-4 w-4 shrink-0 text-teal" />
          {listing.neighbourhood}
        </p>

        {listing.price && (
          <p className="mb-4 text-2xl font-bold text-neutral-900">
            {listing.price}
          </p>
        )}

        <div className="mb-6 flex flex-wrap gap-4 text-sm text-neutral-600">
          <span className="flex items-center gap-1.5">
            <Bed className="h-4 w-4 text-teal" />
            {listing.beds}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-teal" />
            {listing.baths}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 className="h-4 w-4 text-teal" />
            {listing.sqft}
          </span>
        </div>

        <Button href={listing.href} variant="primary" className="w-fit">
          More Info
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </article>
  );
}
