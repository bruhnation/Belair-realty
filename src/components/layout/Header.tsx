"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data/homepage";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const heroEnd = window.innerHeight * 2.4;
      setScrolled(window.scrollY > heroEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const NavLink = ({
    label,
    href,
    children,
  }: (typeof navLinks)[number]) => (
    <li
      className="relative"
      onMouseEnter={() => children && setOpenDropdown(label)}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <Link
        href={href}
        className={cn(
          "flex items-center gap-1 px-3 py-2 text-xs font-medium uppercase tracking-widest transition-colors duration-300",
          scrolled
            ? "text-neutral-800 hover:text-teal"
            : "text-white hover:text-white/80",
        )}
      >
        {label}
        {children && <ChevronDown className="h-3 w-3 opacity-70" />}
      </Link>

      {children && (
        <AnimatePresence>
          {openDropdown === label && (
            <motion.ul
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full z-50 min-w-[200px] border border-neutral-100 bg-white py-2 shadow-lg"
            >
              {children.map((child) => (
                <li key={child.label}>
                  <Link
                    href={child.href}
                    className="block px-4 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-teal/5 hover:text-teal"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      )}
    </li>
  );

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-neutral-200/60 bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="relative h-10 w-48 shrink-0">
          <Image
            src={
              scrolled
                ? "https://belairrealty.ca/wp-content/uploads/2020/10/belair-logo-color.png"
                : "https://belairrealty.ca/wp-content/uploads/2020/03/belair-logo-white.png"
            }
            alt="Bel-Air Realty Group"
            fill
            className="object-contain object-left transition-opacity duration-300"
            priority
          />
        </Link>

        <nav className="hidden items-center lg:flex">
          <ul className="flex items-center">
            {navLinks.map((link) => (
              <NavLink key={link.label} {...link} />
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            "rounded-md p-2 lg:hidden",
            scrolled ? "text-neutral-800" : "text-white",
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-white lg:hidden"
          >
            <ul className="flex flex-col p-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-neutral-100 py-4 text-sm font-medium uppercase tracking-widest text-neutral-800"
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="pb-2 pl-4">
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-sm text-neutral-600 hover:text-teal"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
