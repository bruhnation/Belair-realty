"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import type { Associate } from "@/lib/data/homepage";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap-client";

registerGsap();

function SocialIcon({ network }: { network: "facebook" | "linkedin" | "instagram" }) {
  if (network === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
        <path d="M13.5 22v-8h2.7l.4-3.1H13.5V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10.9H8v3.1h2.5V22h3z" />
      </svg>
    );
  }
  if (network === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
        <path d="M6.5 8.7H3.4V21h3.1V8.7zM5 3a1.8 1.8 0 100 3.6A1.8 1.8 0 005 3zm4.2 5.7H6.1V21h3.1v-5.8c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V21H18v-6.4c0-3.4-.7-6-4.7-6-1.9 0-3.2 1-3.7 2h-.1V8.7z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 4.8A3.2 3.2 0 1015.2 11 3.2 3.2 0 0012 7.8zm0 5.2a5.4 5.4 0 015.4 5.4H6.6A5.4 5.4 0 0112 13z" />
    </svg>
  );
}

function SocialLink({
  href,
  label,
  name,
  children,
}: {
  href: string;
  label: string;
  name: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on ${label}`}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-teal shadow-sm backdrop-blur-sm transition-colors hover:bg-teal hover:text-white"
    >
      {children}
    </a>
  );
}

export function AssociateCard({ associate }: { associate: Associate }) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const social = associate.social;

  useGSAP(
    () => {
      if (prefersReducedMotion || !cardRef.current) return;

      const card = cardRef.current;
      const image = card.querySelector("[data-card-image]");
      const overlay = card.querySelector("[data-card-overlay]");
      const gradient = card.querySelector("[data-card-gradient]");
      const socialBar = card.querySelector("[data-card-social]");
      const nameEl = card.querySelector("[data-card-name]");
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      const onEnter = () => {
        gsap.to(card, {
          y: -6,
          boxShadow: "0 24px 48px rgba(2, 93, 140, 0.1)",
          duration: 0.35,
          ease: "power2.out",
        });
        if (image) {
          gsap.to(image, { scale: 1.04, duration: 0.55, ease: "power2.out" });
        }
        if (overlay) {
          gsap.to(overlay, {
            backgroundColor: "rgba(2, 93, 140, 0.22)",
            duration: 0.35,
            ease: "power2.out",
          });
        }
        if (gradient) {
          gsap.to(gradient, { opacity: 1, duration: 0.35, ease: "power2.out" });
        }
        if (socialBar && isDesktop) {
          gsap.to(socialBar, { y: 0, duration: 0.4, ease: "power2.out" });
        }
        if (nameEl) {
          gsap.to(nameEl, { color: "#025d8c", duration: 0.3, ease: "power2.out" });
        }
      };

      const onLeave = () => {
        gsap.to(card, {
          y: 0,
          boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
          duration: 0.35,
          ease: "power2.out",
        });
        if (image) {
          gsap.to(image, { scale: 1, duration: 0.45, ease: "power2.out" });
        }
        if (overlay) {
          gsap.to(overlay, {
            backgroundColor: "rgba(2, 93, 140, 0)",
            duration: 0.35,
            ease: "power2.out",
          });
        }
        if (gradient) {
          gsap.to(gradient, { opacity: 0, duration: 0.3, ease: "power2.out" });
        }
        if (socialBar && isDesktop) {
          gsap.to(socialBar, { y: "100%", duration: 0.35, ease: "power2.in" });
        }
        if (nameEl) {
          gsap.to(nameEl, {
            color: "#171717",
            duration: 0.3,
            ease: "power2.out",
          });
        }
      };

      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);

      if (overlay) gsap.set(overlay, { backgroundColor: "rgba(2, 93, 140, 0)" });
      if (gradient) gsap.set(gradient, { opacity: 0 });
      if (socialBar && isDesktop) gsap.set(socialBar, { y: "100%" });

      return () => {
        card.removeEventListener("mouseenter", onEnter);
        card.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: cardRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <article
      ref={cardRef}
      className="group relative overflow-hidden rounded-lg bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-neutral-200/70"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Link href={associate.href} className="block h-full overflow-hidden">
          <Image
            data-card-image
            src={associate.image}
            alt={associate.name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          />
        </Link>
        <div
          data-card-overlay
          className="pointer-events-none absolute inset-0"
          aria-hidden
        />
        <div
          data-card-gradient
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-teal/50 to-transparent"
          aria-hidden
        />

        {social && (
          <div
            data-card-social
            className="absolute right-0 bottom-0 left-0 flex gap-2 p-4 max-lg:translate-y-0 lg:translate-y-full"
          >
            {social.facebook && (
              <SocialLink
                href={social.facebook}
                label="Facebook"
                name={associate.name}
              >
                <SocialIcon network="facebook" />
              </SocialLink>
            )}
            {social.linkedin && (
              <SocialLink
                href={social.linkedin}
                label="LinkedIn"
                name={associate.name}
              >
                <SocialIcon network="linkedin" />
              </SocialLink>
            )}
            {social.instagram && (
              <SocialLink
                href={social.instagram}
                label="Instagram"
                name={associate.name}
              >
                <SocialIcon network="instagram" />
              </SocialLink>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-neutral-100 px-5 py-5">
        <Link href={associate.href}>
          <h3
            data-card-name
            className="font-display mb-1.5 text-lg font-medium tracking-[-0.02em] text-neutral-900"
          >
            {associate.name}
          </h3>
        </Link>
        <p className="font-serif text-xs font-normal uppercase tracking-[0.22em] text-teal/80">
          {associate.title}
        </p>
        {associate.phone && (
          <p className="mt-3 flex items-center gap-2 text-sm text-neutral-600">
            <Phone className="h-3.5 w-3.5 shrink-0 text-teal/70" />
            <a
              href={`tel:${associate.phone.replace(/[^\d+]/g, "")}`}
              className="transition-colors hover:text-teal"
            >
              {associate.phone}
            </a>
          </p>
        )}
      </div>
    </article>
  );
}
