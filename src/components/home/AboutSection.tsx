import { Button } from "@/components/ui/Button";

const BR_LOGO =
  "https://belairrealty.ca/wp-content/themes/realtybloc-wp-child-theme-belairrealty/assets/img/belair-logo-bg.png";

export function AboutSection() {
  return (
    <section id="about" className="relative z-30 overflow-hidden bg-white pb-16 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 z-0 select-none"
        aria-hidden
      >
        <div className="absolute top-[10%] left-0 sm:left-[2%] lg:top-[14%] lg:left-[4%]">
          <div className="relative flex items-end leading-none">
            <span className="font-serif text-[16rem] font-bold tracking-[-0.06em] text-teal/[0.09] sm:text-[22rem] lg:text-[40rem] xl:text-[48rem]">
              B
            </span>
            <span className="font-serif relative z-[1] -ml-[0.12em] text-[16rem] font-bold tracking-[-0.06em] text-teal/[0.12] sm:text-[22rem] lg:-ml-[0.1em] lg:text-[40rem] xl:text-[48rem]">
              R
            </span>
          </div>
          <div
            className="absolute top-1/2 left-1/2 hidden h-72 w-72 -translate-x-1/4 -translate-y-1/2 bg-contain bg-center bg-no-repeat opacity-[0.06] lg:block xl:h-96 xl:w-96"
            style={{ backgroundImage: `url(${BR_LOGO})` }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 lg:px-8 lg:pt-20">
        <div className="grid items-start lg:grid-cols-12">
          <div className="hidden lg:col-span-4 lg:block" aria-hidden />

          <div className="relative z-10 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-6">
            <p className="font-display mb-6 text-base font-medium uppercase tracking-[0.28em] text-teal md:text-lg">
              About us
            </p>
            <h2 className="font-display mb-8 max-w-2xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-teal md:text-5xl lg:mb-10 lg:text-[3.75rem] lg:leading-[1.02] xl:text-[4.25rem]">
              The highest degree of loyalty and care in Metro Vancouver real
              estate
            </h2>
            <p className="mb-6 max-w-xl text-lg leading-relaxed text-neutral-600 md:text-xl md:leading-relaxed">
              Bel-Air Realty Group is one of Greater Vancouver&apos;s first
              remaining boutique brokerages, established in 1992. We are locally
              based in Vancouver, BC, specializing in marketing Greater Vancouver
              real estate.
            </p>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-neutral-500 md:mb-12 md:text-xl">
              For over three decades, our team has built lasting relationships
              through honest guidance, local expertise, and a boutique approach to
              every transaction.
            </p>
            <Button
              href="#"
              variant="outline"
              className="px-12 py-4 text-base tracking-wide"
            >
              Read More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
