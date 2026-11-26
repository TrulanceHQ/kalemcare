import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const linkClass = "text-white no-underline hover:text-gold";

/** Rounded plum footer card with the reversed logo. */
export default function Footer() {
  return (
    <footer className="px-4 pb-28 sm:px-6 md:pb-6 lg:px-12">
      <div className="mx-auto max-w-[1344px] rounded-[28px] bg-plum p-7 text-white sm:p-10 lg:rounded-[40px] lg:p-14">
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-white/15 pb-10">
          <div className="max-w-[380px]">
            <Image src="/brand/kalem-horizontal-reversed.svg" alt="KALEM Home Care Services" width={227} height={63} className="h-[52px] w-auto" />
            <p className="mt-5 font-serif text-[20px] leading-snug">Care You Can Count On. Dignity You Can Feel.</p>
            <p className="mt-3 text-[15px] text-white/75">Excellence in Care · Compassionate Care · Reliable Support</p>
          </div>

          <div className="flex flex-wrap gap-12">
            <FooterCol title="Services">
              <li><Link href="/services#personal-support" className={linkClass}>Personal Support</Link></li>
              <li><Link href="/services#meal-and-home-support" className={linkClass}>Meal &amp; Home Support</Link></li>
              <li><Link href="/services#companionship" className={linkClass}>Companionship</Link></li>
              <li><Link href="/services#respite-care" className={linkClass}>Respite Care</Link></li>
              <li><Link href="/services#community-support" className={linkClass}>Community Support</Link></li>
              <li><Link href="/services#flexible-support" className={linkClass}>Flexible Support</Link></li>
            </FooterCol>
            <FooterCol title="Explore">
              <li><Link href="/how-it-works" className={linkClass}>How it works</Link></li>
              <li><Link href="/families" className={linkClass}>Families</Link></li>
              <li><Link href="/organizations" className={linkClass}>Organizations</Link></li>
              <li><Link href="/about" className={linkClass}>About</Link></li>
              <li><Link href="/contact" className={linkClass}>Contact</Link></li>
            </FooterCol>
            <FooterCol title="Contact">
              <li><a href="tel:+14374608142" className={linkClass}>(437) 460-8142</a></li>
              <li><a href="mailto:hello@kalemcare.com" className={linkClass}>hello@kalemcare.com</a></li>
              <li><a href="mailto:careers@kalemcare.com" className={linkClass}>Careers</a></li>
            </FooterCol>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-[14px] text-white/70 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[720px]">
            © 2026 KALEM Home Care Services · Serving Families. KALEM provides non-medical home care and support services.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[13px] font-semibold tracking-[0.14em] text-gold uppercase">{title}</p>
      <ul className="mt-4 space-y-2.5 text-[15px]">{children}</ul>
    </div>
  );
}
