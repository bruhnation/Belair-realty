"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap-client";

registerGsap();

type GsapRevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  stagger?: number;
  start?: string;
};

export function GsapReveal({
  children,
  className,
  id,
  as = "section",
  stagger = 0.12,
  start = "top 88%",
}: GsapRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  useGSAP(
    () => {
      if (prefersReducedMotion || !ref.current) return;

      const targets = ref.current.querySelectorAll("[data-reveal]");
      const els = targets.length ? targets : [ref.current];

      gsap.from(els, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none none",
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [prefersReducedMotion, start, stagger] },
  );

  return (
    <Tag ref={ref as never} id={id} className={className}>
      {children}
    </Tag>
  );
}

export function GsapRevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-reveal className={className}>
      {children}
    </div>
  );
}
