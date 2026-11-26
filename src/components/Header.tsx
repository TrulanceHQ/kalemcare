"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PhoneIcon } from "./ui";

const nav = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Families", href: "/families" },
  { label: "Organizations", href: "/organizations" },
  { label: "About", href: "/about" },
];

/** Floating pill navigation. Collapses to a menu button below the lg breakpoint. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-12 lg:pt-5">
      <div
        className={`mx-auto max-w-[1344px] border border-line bg-white/90 backdrop-blur-xl transition-shadow ${
          open ? "rounded-[28px]" : "rounded-[28px] lg:rounded-full"
        } ${scrolled || open ? "shadow-[0_12px_32px_-20px_rgb(46_15_61/0.35)]" : ""}`}
      >
        <div className="flex items-center justify-between gap-3 py-2.5 pr-2.5 pl-5">
          <Link href="/" aria-label="KALEM Home Care Services, home" className="block shrink-0">
            <Image
              src="/brand/kalem-horizontal-colour.svg"
              alt="KALEM Home Care Services"
              width={227}
              height={63}
              priority
              className="h-9 w-auto sm:h-11"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="rounded-full px-4 py-3 text-[15px] font-medium text-ink no-underline hover:bg-ivory hover:text-purple aria-[current=page]:bg-lilac aria-[current=page]:text-purple"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+14374608142"
              className="hidden px-4 py-3 text-[15px] font-semibold whitespace-nowrap text-plum no-underline hover:text-purple xl:inline-flex"
            >
              (437) 460-8142
            </a>
            <Link href="/contact" className="btn-primary px-5 py-3 text-[15px] whitespace-nowrap max-sm:px-4 max-sm:text-[14px]">
              Get in touch
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-lilac text-purple lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="max-h-[calc(100dvh-100px)] overflow-y-auto border-t border-line px-3 pt-2 pb-4 lg:hidden"
          >
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-3 py-3.5 text-[17px] font-medium text-ink no-underline aria-[current=page]:bg-lilac aria-[current=page]:text-purple"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href="tel:+14374608142" className="btn mt-3 w-full bg-lilac text-purple hover:text-violet">
              <PhoneIcon /> Call (437) 460-8142
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
