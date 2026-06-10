"use client";

import Link from "next/link";
import { footerLinks } from "@/lib/data/homepage";

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <ul className="space-y-2 text-sm">
              {footerLinks.main.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-teal-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ul className="space-y-2 text-sm">
              {footerLinks.neighbourhoods.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-teal-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-serif text-lg text-white">
              Subscribe to our Newsletter
            </h4>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
              />
              <button
                type="submit"
                className="bg-teal px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-teal-dark"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <hr className="my-8 border-neutral-800" />

        <div className="flex flex-col gap-4 text-xs text-neutral-500 md:flex-row md:justify-between">
          <p>Copyright © 2026 Bel-Air Realty Group. All rights reserved.</p>
          <p className="max-w-xl">
            This representation is based in whole or in part on data generated
            by the Chilliwack &amp; District Real Estate Board, Fraser Valley
            Real Estate Board or Greater Vancouver REALTORS® which assumes no
            responsibility for its accuracy.
          </p>
        </div>
      </div>
    </footer>
  );
}
