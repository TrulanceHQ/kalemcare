import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ServiceIcon from "@/components/ServiceIcon";
import { Arrow, CheckIcon, MailIcon, PhoneIcon } from "@/components/ui";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/* Shared layout helpers for the homepage's rounded-panel look. */
const shell = "px-4 sm:px-6 lg:px-12";
const inner = "mx-auto w-full max-w-[1344px]";
const panel = "rounded-[28px] lg:rounded-[40px]";
const eyebrow = "text-[13px] font-semibold tracking-[0.14em] uppercase";
const h2 = "font-serif text-[clamp(34px,4.4vw,60px)] leading-[1.04] tracking-[-0.03em] font-normal";

const values = [
  { title: "Excellence in Care", body: "We have high standards." },
  { title: "Compassion", body: "People, never tasks." },
  { title: "Reliability", body: "We do what we say we will do." },
];

const photoServices = [
  {
    slug: "personal-support",
    title: "Personal Support",
    body: "Help with dressing, grooming, bathing, toileting, eating, mobility and routine personal care, always encouraging independence.",
    src: "/photos/kalem-dressing-support.jpg",
    alt: "A KALEM caregiver helping an older woman put on her cardigan",
  },
  {
    slug: "meal-and-home-support",
    title: "Meal & Home Support",
    body: "Meal preparation, light housekeeping, laundry, linen changes and tidying, for a home that stays safe and comfortable.",
    src: "/photos/kalem-meal-preparation.jpg",
    alt: "A KALEM caregiver and an older woman preparing a fresh salad together",
  },
  {
    slug: "companionship",
    title: "Companionship & Socialization",
    body: "Conversation, reading, games, walks and social engagement, with warm encouragement to keep up routines.",
    src: "/photos/kalem-activity-exercise.jpg",
    alt: "A KALEM caregiver and a client doing a gentle exercise together",
  },
];

const iconServices = [
  {
    slug: "respite-care",
    icon: "cup",
    title: "Respite Care",
    body: "Time for family caregivers to rest, work, attend appointments or simply take a break, knowing their loved one is in good hands.",
    tone: "dark",
  },
  {
    slug: "community-support",
    icon: "pin",
    title: "Community & Daily-Living Support",
    body: "Errands, shopping, accompaniment to appointments, outings and community activities, where within scope.",
    tone: "lilac",
  },
  {
    slug: "flexible-support",
    icon: "calendar",
    title: "Short-Term & Flexible Support",
    body: "Relief for caregivers, extra help when needs increase, transition periods and cover while a regular caregiver is away.",
    tone: "white",
  },
] as const;

const steps = [
  { title: "We listen", body: "We learn what matters to the person, their routine and what the family needs." },
  { title: "We assess", body: "Routines, care needs, mobility, communication, social needs, home safety and preferences." },
  { title: "We build the plan", body: "What support is needed, when and how, and what everyone can expect." },
  { title: "We match the right caregiver", body: "By skills, experience, availability, personality and preferences." },
  { title: "We stay connected", body: "Ongoing follow-up on experience, caregiver performance, documentation and changing needs." },
];

const cycle = ["Measure", "Review", "Identify", "Correct", "Train", "Measure again"];

const systems = [
  { title: "Intake & scheduling", body: "Clear, organized and on time." },
  { title: "Documentation", body: "Every visit, properly recorded." },
  { title: "Incident management", body: "Handled and followed up." },
  { title: "Quality assurance", body: "Reviewed and always improving." },
];

const founderPoints = [
  "Compassion is supported by systems",
  "Caregivers are supported by management",
  "Families know who to call",
  "Concerns are addressed",
  "Quality is measured",
];

const familyOptions = [
  "A companion",
  "Daily routine help",
  "Personal support",
  "Respite",
  "Home help",
  "Short-term support",
  "Recurring care",
];

const orgCoverage = ["Vacation coverage", "Sick-call coverage", "Backup PSWs", "Temporary assignments", "Short-notice coverage"];

// TODO: replace with the founder's real name, title, portrait and message.
const founder = { name: "[Founder name]", role: "Founder, KALEM Home Care Services" };

export default function Home() {
  return (
    <div className="bg-ivory">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={`${shell} pt-10 pb-12 md:pt-20`}>
        <div className={`${inner} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex flex-col gap-8">
            <p className="inline-flex items-center gap-2.5 self-start rounded-full bg-lilac py-2 pr-4 pl-2 text-[14px] font-medium text-purple">
              <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-purple">
                <span className="h-2 w-2 rounded-full bg-gold" />
              </span>
              Non-medical home care &amp; support
            </p>
            <h1 className="text-[clamp(40px,6.6vw,96px)] leading-[0.98] tracking-[-0.035em] font-normal">
              More than care. <em className="text-purple">A partner you can trust.</em>
            </h1>
            <p className="max-w-[540px] text-[clamp(17px,1.4vw,20px)] leading-[1.6] text-muted">
              Families looking for support for a loved one want someone they can trust, not just someone to handle daily
              tasks. KALEM provides care built around the person, so they can stay comfortable, independent and dignified
              at home.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary px-7 py-4 max-sm:w-full">
                Start a conversation <Arrow />
              </Link>
              <a href="tel:+14374608142" className="btn-secondary px-7 py-4 max-sm:w-full">
                <PhoneIcon /> Call (437) 460-8142
              </a>
            </div>
            <dl className="grid grid-cols-1 gap-5 border-t border-line pt-6 sm:grid-cols-3">
              {values.map((v) => (
                <div key={v.title}>
                  <dt className="font-serif text-[22px] text-plum">{v.title}</dt>
                  <dd className="mt-1 text-[14px] text-muted">{v.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`relative min-h-[420px] overflow-hidden bg-lilac sm:min-h-[560px] lg:min-h-[620px] ${panel}`}>
            <Image
              src="/photos/kalem-companionship-tea.jpg"
              alt="A KALEM caregiver holding hands with an older woman over a cup of tea in her living room"
              fill
              priority
              sizes="(min-width: 1024px) 650px, 100vw"
              className="object-cover object-[60%_center]"
            />
            <div className="absolute inset-x-4 bottom-4 max-w-[380px] rounded-3xl bg-white/95 p-5 shadow-[0_24px_48px_-24px_rgb(46_15_61/0.45)] backdrop-blur sm:p-6">
              <p className={`${eyebrow} text-[12px] text-purple`}>Our promise</p>
              <p className="mt-2 font-serif text-[24px] leading-tight text-plum">
                Care you can count on. <em className="text-plum">Dignity you can feel.</em>
              </p>
            </div>
            <div className="absolute top-6 right-6 hidden max-w-[260px] items-center gap-3 rounded-[20px] bg-plum px-[18px] py-4 text-white sm:flex">
              <ServiceIcon name="heart" className="h-[22px] w-[22px] shrink-0 text-gold" />
              <span className="text-[14px] leading-snug">More time for your family to just be family.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section id="services" className={`${shell} py-16 md:py-28`}>
        <div className={`${inner} flex flex-col gap-12`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[760px]">
              <p className={`${eyebrow} text-purple`}>Services</p>
              <h2 className={`${h2} mt-4`}>
                Support built around the person, <em>not the task list.</em>
              </h2>
            </div>
            <p className="max-w-[400px] text-[17px] leading-[1.6] text-muted">
              Non-medical home care that encourages independence and keeps home safe, comfortable and familiar.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {photoServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-white text-ink no-underline transition hover:-translate-y-0.5 hover:text-ink hover:shadow-[0_24px_48px_-32px_rgb(46_15_61/0.45)] lg:rounded-[32px]"
              >
                <div className="relative h-[220px] overflow-hidden lg:h-[240px]">
                  <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1280px) 440px, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-col gap-2.5 p-6 lg:p-8">
                  <h3 className="text-[26px] leading-tight tracking-[-0.02em]">{s.title}</h3>
                  <p className="text-[16px] leading-[1.6] text-muted">{s.body}</p>
                </div>
              </Link>
            ))}
            {iconServices.map((s) => {
              const dark = s.tone === "dark";
              return (
                <Link
                  key={s.slug}
                  href={`/services#${s.slug}`}
                  className={`flex min-h-[280px] flex-col justify-between gap-8 rounded-[28px] p-7 no-underline transition hover:-translate-y-0.5 lg:rounded-[32px] lg:p-8 ${
                    dark
                      ? "bg-plum text-white hover:text-white"
                      : s.tone === "lilac"
                        ? "bg-lilac text-ink hover:text-ink"
                        : "border border-line bg-white text-ink hover:text-ink"
                  }`}
                >
                  <span
                    className={`grid h-14 w-14 place-items-center rounded-[18px] ${
                      dark ? "bg-gold text-plum" : s.tone === "lilac" ? "bg-white text-purple" : "bg-gold-soft text-[#9a6b2f]"
                    }`}
                  >
                    <ServiceIcon name={s.icon} className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col gap-2.5">
                    <h3 className={`text-[26px] leading-tight tracking-[-0.02em] ${dark ? "text-white" : ""}`}>{s.title}</h3>
                    <p className={`text-[16px] leading-[1.6] ${dark ? "text-white/80" : "text-muted"}`}>{s.body}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────── */}
      <section id="how" className={`${shell} pb-16 md:pb-28`}>
        <div className={`${inner} ${panel} flex flex-col gap-12 border border-line bg-white p-6 sm:p-10 lg:p-[72px]`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[720px]">
              <p className={`${eyebrow} text-purple`}>How it works</p>
              <h2 className={`${h2} mt-4`}>Five steps to the right care.</h2>
            </div>
            <Link href="/how-it-works" className="btn bg-lilac text-purple hover:text-violet">
              See the full process <Arrow />
            </Link>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => {
              const last = i === steps.length - 1;
              return (
                <li key={s.title} className={`flex flex-col gap-4 rounded-[24px] p-6 lg:rounded-[28px] lg:p-7 ${last ? "bg-purple text-white" : "bg-ivory"}`}>
                  <span className={`font-serif text-[56px] leading-none font-light ${last ? "text-gold" : "text-purple"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={`font-sans text-[20px] font-semibold tracking-normal ${last ? "text-white" : ""}`}>{s.title}</h3>
                  <p className={`text-[15px] leading-[1.6] ${last ? "text-white/85" : "text-muted"}`}>{s.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── Quality & safety ─────────────────────────────── */}
      <section className={`${shell} pb-16 md:pb-28`}>
        <div className={`${inner} ${panel} grid items-center gap-12 bg-plum p-6 text-white sm:p-10 lg:grid-cols-2 lg:p-[72px]`}>
          <div className="flex flex-col gap-6">
            <p className={`${eyebrow} text-gold`}>Quality &amp; safety</p>
            <h2 className={`${h2} text-white`}>
              Standards we measure, <em className="text-gold">every time.</em>
            </h2>
            <p className="max-w-[520px] text-[18px] leading-[1.6] text-white/80">
              Our caregivers work within their qualifications and our defined scope. When a situation falls outside it, they
              stop, ask and escalate. No guesswork, ever.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] text-white/75">Our quality cycle</p>
            <ol className="flex flex-wrap items-center gap-2.5">
              {cycle.map((step, i) => {
                const ends = i === 0 || i === cycle.length - 1;
                return (
                  <li key={step} className="flex items-center gap-2.5">
                    <span className={`rounded-full px-[18px] py-3 ${ends ? "bg-gold font-semibold text-plum" : "border border-white/25 font-medium"}`}>
                      {step}
                    </span>
                    {i < cycle.length - 1 && <Arrow className="hidden h-4 w-4 text-white/50 sm:block" />}
                  </li>
                );
              })}
            </ol>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {systems.map((s) => (
                <div key={s.title} className="rounded-[22px] bg-white/[0.07] p-5">
                  <p className="font-semibold">{s.title}</p>
                  <p className="mt-1 text-[14px] text-white/75">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder ──────────────────────────────────────── */}
      <section id="founder" className={`${shell} pb-16 md:pb-28`}>
        <div className={`${inner} grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}>
          {/* TODO: swap this placeholder for the founder's portrait (next/image, object-cover). */}
          <div className={`relative min-h-[440px] overflow-hidden bg-lilac lg:min-h-[640px] ${panel}`}>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-muted">
              <svg aria-hidden width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
              </svg>
              <span className="text-[14px]">Founder portrait</span>
            </div>
            <div className="absolute inset-x-4 bottom-4 max-w-[340px] rounded-3xl bg-plum px-[22px] py-5 text-white">
              <p className="font-serif text-[24px] leading-tight">{founder.name}</p>
              <p className="mt-1 text-[14px] text-gold">{founder.role}</p>
            </div>
          </div>
          <div className="flex flex-col gap-7">
            <p className={`${eyebrow} text-purple`}>Meet our founder</p>
            <h2 className={h2}>
              Building a different kind of <em>care experience.</em>
            </h2>
            <blockquote className="font-serif text-[clamp(20px,1.8vw,26px)] leading-[1.4] text-ink">
              &ldquo;[A short message from the founder in their own words: why they started KALEM and what families can
              expect.]&rdquo;
            </blockquote>
            <p className="text-[17px] leading-[1.6] text-muted">
              There are many organizations that provide care. KALEM&apos;s goal is not simply to be another one. It&apos;s to
              build care where:
            </p>
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {founderPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[16px] leading-normal">
                  <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-lilac text-purple">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="font-serif text-[22px] text-purple italic">Where dignity is never treated as optional.</p>
            <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
              <div className="flex-[1_1_200px]">
                <p className="font-semibold text-plum">{founder.name}</p>
                <p className="text-[14px] text-muted">{founder.role}</p>
              </div>
              <Link href="/about" className="btn-primary max-sm:w-full">
                About KALEM <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Families + organizations ─────────────────────── */}
      <section className={`${shell} pb-16 md:pb-28`}>
        <div className={`${inner} grid gap-4 lg:grid-cols-2`}>
          <div id="families" className={`${panel} flex flex-col gap-7 border border-line bg-white p-6 sm:p-10 lg:p-14`}>
            <p className={`${eyebrow} text-purple`}>For families</p>
            <h2 className="font-serif text-[clamp(30px,3.4vw,46px)] leading-[1.08] tracking-[-0.03em] font-normal">
              One care team. <em>One clear point of contact.</em>
            </h2>
            <p className="text-[17px] leading-[1.6] text-muted">
              Clear communication and professional oversight, so you always know who to call and what&apos;s happening.
            </p>
            <ul className="flex flex-wrap gap-2">
              {familyOptions.map((o) => (
                <li key={o} className="rounded-full bg-lilac px-4 py-2.5 text-[15px] font-medium text-purple">
                  {o}
                </li>
              ))}
            </ul>
            <Link href="/families" className="btn-primary mt-auto self-start max-sm:w-full">
              Talk to us about your family
            </Link>
          </div>
          <div id="organizations" className={`${panel} flex flex-col gap-7 bg-gold-soft p-6 sm:p-10 lg:p-14`}>
            <p className={`${eyebrow} text-[#7a5220]`}>For communities &amp; care organizations</p>
            <h2 className="font-serif text-[clamp(30px,3.4vw,46px)] leading-[1.08] tracking-[-0.03em] font-normal">
              Reliable staffing support, <em className="text-plum">when you need it.</em>
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#5c4e3e]">Backed by professional systems and responsive communication.</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {orgCoverage.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-[16px]">
                  <CheckIcon className="h-5 w-5 text-purple" />
                  {c}
                </li>
              ))}
            </ul>
            <Link href="/organizations" className="btn mt-auto self-start bg-plum text-white hover:bg-purple hover:text-white max-sm:w-full">
              Request staffing support
            </Link>
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section id="contact" className={`${shell} pb-10 md:pb-16`}>
        <div className={`${inner} ${panel} grid items-start gap-12 bg-purple p-6 text-white sm:p-10 lg:grid-cols-2 lg:p-[72px]`}>
          <div className="flex flex-col gap-6">
            <p className={`${eyebrow} text-gold`}>Start a conversation</p>
            <h2 className="font-serif text-[clamp(40px,5.2vw,76px)] leading-[0.98] tracking-[-0.035em] font-normal text-white">
              Let&apos;s talk about <em className="text-gold">what matters to you.</em>
            </h2>
            <p className="max-w-[460px] text-[18px] leading-[1.6] text-white/85">
              Whether you&apos;re a family, a care organization or a caregiver looking to join our team, we&apos;d love to hear
              from you.
            </p>
            <div className="flex flex-col gap-3 pt-3">
              <a href="tel:+14374608142" className="inline-flex items-center gap-3 text-[18px] font-semibold text-white no-underline hover:text-gold">
                <PhoneIcon /> (437) 460-8142
              </a>
              <a href="mailto:hello@kalemcare.com" className="inline-flex items-center gap-3 text-[18px] font-semibold text-white no-underline hover:text-gold">
                <MailIcon /> hello@kalemcare.com
              </a>
            </div>
          </div>
          <div className="text-ink">
            <ContactForm
              enquiryTypes={[
                "A family member or individual",
                "A retirement or assisted-living community",
                "A long-term care or healthcare organization",
                "A caregiver looking to join KALEM",
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
