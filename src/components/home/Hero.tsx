"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap, registerGsap, ScrollTrigger, useGSAP } from "@/lib/gsap-client";

const HERO_VIDEO = "/videos/vancouverharbour.webm";
const HERO_POSTER =
  "https://belairrealty.ca/wp-content/uploads/2020/08/wallpaper-1333x1000.jpg";

/**
 * Section height controls pinned scroll distance (height − 100vh).
 * 250vh = 150vh of scroll while the stage stays fixed.
 */
const HERO_SECTION_HEIGHT = "250vh";

registerGsap();

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLDivElement>(null);
  const whiteRef = useRef<HTMLDivElement>(null);
  const introLinesRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const section = sectionRef.current;
      const stage = stageRef.current;
      const media = mediaRef.current;
      const headline = headlineRef.current;
      const secondary = secondaryRef.current;
      const white = whiteRef.current;
      const introLines = introLinesRef.current?.children;

      if (!section || !stage || !media || !headline || !secondary || !white)
        return;

      gsap.set(secondary, { y: 48, opacity: 0 });
      gsap.set(white, { yPercent: 100, force3D: true });
      gsap.set(media, { scale: 1, transformOrigin: "center center" });
      gsap.set(headline, { transformOrigin: "center center" });

      gsap.fromTo(
        media,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: "power2.out" },
      );

      if (introLines?.length) {
        gsap.from(introLines, {
          opacity: 0,
          y: 28,
          duration: 0.85,
          stagger: 0.14,
          delay: 0.35,
          ease: "power2.out",
        });
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          pin: stage,
          pinSpacing: false,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      scrollTl
        .fromTo(
          secondary,
          { y: 48, opacity: 0 },
          { y: 0, opacity: 1, ease: "none" },
          0,
        )
        .to(
          headline,
          { y: -130, scale: 0.9, opacity: 0, ease: "none" },
          0.1,
        )
        .to(secondary, { y: -16, opacity: 1, ease: "none" }, 0.35)
        .to(media, { scale: 1.06, ease: "none", duration: 0.55 }, 0)
        .to(secondary, { opacity: 0, ease: "none" }, 0.52)
        .fromTo(
          white,
          { yPercent: 100, force3D: true },
          { yPercent: 0, ease: "none", force3D: true },
          0.55,
        );

      const video = section.querySelector("video");
      const onMediaReady = () => ScrollTrigger.refresh();
      video?.addEventListener("loadeddata", onMediaReady);

      return () => {
        video?.removeEventListener("loadeddata", onMediaReady);
      };
    },
    {
      scope: sectionRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-0"
      style={{ height: HERO_SECTION_HEIGHT }}
    >
      <div
        ref={stageRef}
        className="relative h-screen w-full overflow-hidden"
      >
        <div ref={mediaRef} className="absolute inset-0">
          {prefersReducedMotion ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${HERO_POSTER})` }}
            />
          ) : (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={HERO_POSTER}
              className="absolute inset-0 h-full w-full object-cover"
              aria-hidden
            >
              <source src={HERO_VIDEO} type="video/webm" />
            </video>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/60" />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_42%,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.2)_45%,transparent_72%)]"
            aria-hidden
          />
        </div>

        <div className="relative z-10 flex h-full flex-col text-white">
          <div className="flex flex-1 flex-col items-center justify-center px-6 pt-20">
            <div
              ref={headlineRef}
              className="relative mx-auto max-w-4xl origin-center text-center"
            >
              <div ref={introLinesRef}>
                <p className="mb-6 flex items-center justify-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-white/75 md:text-xs">
                  <span className="inline-block h-1.5 w-1.5 rotate-45 bg-white/80" />
                  Bel-Air Realty Group
                </p>

                <h1 className="font-serif text-[2.35rem] font-normal leading-[0.98] tracking-[-0.02em] text-shadow-hero md:text-6xl lg:text-[4.75rem] lg:leading-[0.95]">
                  The highest degree of loyalty and care
                </h1>

                <p className="font-sans mt-5 text-lg font-normal leading-snug tracking-[0.02em] text-white/70 md:mt-6 md:text-xl md:tracking-[0.12em] md:uppercase">
                  Metro Vancouver &amp; Victoria real estate
                </p>
              </div>
            </div>

            <p className="mt-10 text-xs font-medium uppercase tracking-[0.25em] text-white/45 md:hidden">
              Scroll to explore
            </p>
          </div>

          <div
            ref={secondaryRef}
            className="mx-auto w-full max-w-7xl px-4 pb-14 pt-6 md:px-8 md:pb-20"
          >
            <div className="border-t border-white/25 pt-8 md:pt-10">
              <div className="grid gap-6 md:grid-cols-12 md:gap-12">
                <p className="flex items-start gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white md:col-span-4 md:justify-center md:pt-1">
                  <span className="mt-0.5 inline-block h-1.5 w-1.5 rotate-45 bg-white" />
                  Boutique real estate
                </p>
                <p className="font-sans text-base leading-relaxed text-white/90 md:col-span-7 md:col-start-6 md:text-lg md:leading-relaxed lg:text-xl">
                  Bel-Air Realty Group guides you through each part of the buying
                  and selling process across Metro Vancouver and Victoria — with
                  local expertise, honest advice, and a boutique approach built
                  since 1992.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={whiteRef}
          className="pointer-events-none absolute inset-0 z-20 bg-white"
          aria-hidden
        />
      </div>
    </section>
  );
}
