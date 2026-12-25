"use client";

import Image from "next/image";
import Link from "next/link";
import BlueprintArt from "@/components/blueprint/BlueprintArt";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

const team = [
  {
    number: "01",
    name: "Sahana Hari",
    designation: "Chair Person",
    description:
      "Guides the club's direction, brings people together and keeps the community moving forward.",
    accent: "#8FB8EE",
    image: "/images/club logo.jpg",
  },
  {
    number: "02",
    name: "Vineet Kashyap",
    designation: "Vice Chair",
    description:
      "Supports the club's vision and helps turn ideas, plans and activities into action.",
    accent: "#4A90D9",
    image: "/images/club logo.jpg",
  },
  {
    number: "03",
    name: "Jyothsna V",
    designation: "Vice Chair",
    description:
      "Supports the club's vision and helps turn ideas, plans and activities into action.",
    accent: "#4A90D9",
    image: "/images/club logo.jpg",
  },
  {
    number: "04",
    name: "Bhamini V",
    designation: "Secretary",
    description:
      "Keeps communication, coordination and the day-to-day rhythm of the club organized.",
    accent: "#8FB8EE",
    image: "/images/club logo.jpg",
  },
  {
    number: "05",
    name: "Lohit G",
    designation: "Secretary",
    description:
      "Keeps communication, coordination and the day-to-day rhythm of the club organized.",
    accent: "#8FB8EE",
    image: "/images/club logo.jpg",
  },
  {
    number: "06",
    name: "Chittesh D P",
    designation: "Tech Lead",
    description:
      "Drives technical exploration, builds and hands-on learning across Salesforce, AI and emerging technologies.",
    accent: "#C9A96A",
    image: "/images/club logo.jpg",
  },
  {
    number: "07",
    name: "Anaswar Mahesh",
    designation: "Resources and Operations",
    description:
      "Looks after learning resources, tools and the day-to-day operations of the club.",
    accent: "#0B5CAB",
    image: "/images/club logo.jpg",
  },
  {
    number: "08",
    name: "Dishitha V",
    designation: "PR & Outreach",
    description:
      "Helps Salesforce Campus Club connect with the wider community through communication, outreach and collaborations.",
    accent: "#0B5CAB",
    image: "/images/club logo.jpg",
  },
  {
    number: "09",
    name: "V M Nitesh",
    designation: "PR & Outreach",
    description:
      "Helps Salesforce Campus Club connect with the wider community through communication, outreach and collaborations.",
    accent: "#0B5CAB",
    image: "/images/club logo.jpg",
  },
  {
    number: "10",
    name: "Vedaj J Padman",
    designation: "Faculty Mentor",
    description:
      "Guides and mentors the club as a member of the faculty.",
    accent: "#C9A96A",
    image: "/images/club logo.jpg",
  },
  {
    number: "11",
    name: "Divya Bharathi P",
    designation: "Faculty Mentor",
    description:
      "Guides and mentors the club as a member of the faculty.",
    accent: "#C9A96A",
    image: "/images/club logo.jpg",
  },
];
export default function TeamPage() {
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const philosophyBgRef = useRef<HTMLDivElement | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const lenis = useLenis();
  const scrollToMember = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const total = track.offsetHeight - window.innerHeight;
    const y = start + (index / team.length) * total + total * 0.02;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Scroll parallax for the hero and philosophy sections, and the pinned team card.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (heroContentRef.current) {
        heroContentRef.current.style.transform = `translateY(${y * 0.18}px)`;
        heroContentRef.current.style.opacity = `${Math.max(0, 1 - y / 900)}`;
      }
      const rect = philosophyBgRef.current?.parentElement?.getBoundingClientRect();
      if (philosophyBgRef.current && rect) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        philosophyBgRef.current.style.transform = `translateY(${(progress - 0.5) * -60}px)`;
      }
      const track = trackRef.current?.getBoundingClientRect();
      if (track) {
        const progress = -track.top / (track.height - window.innerHeight);
        setActiveIndex(Math.max(0, Math.min(team.length - 1, Math.floor(progress * team.length))));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <main className="overflow-x-clip bg-[#0A0F1D] text-white">
      <SiteHeader />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-[78vh] overflow-hidden bg-[#0A0F1D]">
        {/* Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Glows (scroll parallax) */}
        
        

        <div ref={heroContentRef} className="relative mx-auto flex min-h-[78vh] max-w-[1500px] flex-col justify-end px-6 pb-16 pt-32 will-change-transform sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          {/* Heading */}
          <h1
            className="
              text-[16vw]
              font-black
              leading-[0.78]
              tracking-[-0.08em]
              sm:text-[12vw]
              lg:text-[9vw]
            "
          >
            THE
            <br />
            <span className="pb-3 pr-4 text-[#8FB8EE]">
              TEAM
            </span>
          </h1>

          {/* Bottom intro */}
          <div className="mt-8 grid gap-7 border-t border-white/10 pt-7 lg:grid-cols-[1fr_0.45fr] lg:items-end">
            <h2 className="max-w-4xl text-2xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Different roles.
              <br />
              <span className="text-white/65">One community.</span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-white/70">
              Salesforce Campus Club is powered by students who help create
              spaces to learn, build, compete and connect.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          TEAM CARDS
      ===================================================== */}
      <section className="relative bg-[#F7F4EE] px-6 py-20 text-[#141B2A] motion-safe:pb-0 sm:px-10 lg:px-16 lg:py-28 motion-safe:lg:pb-0">
        <div className="relative mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
                Salesforce Campus Club
              </p>

              <h2 className="mt-4 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
                THE PEOPLE
                <br />
                <span className="text-[#0B5CAB]">BEHIND IT.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#141B2A]/70">
              Our team helps turn ideas into activities, resources
              and experiences for the Salesforce Campus Club community.
            </p>
          </div>
        </div>

        {/* Pinned stage: scroll distance picks the card. Reduced motion gets a plain list. */}
        <div
          ref={trackRef}
          className="mt-14 motion-safe:h-(--track)"
          style={{ "--track": `${100 + team.length * 55}vh` } as React.CSSProperties}
        >
        <div className="motion-safe:sticky motion-safe:top-0 motion-safe:flex motion-safe:h-dvh motion-safe:items-center">
        <div className="mx-auto flex w-full max-w-[1220px] items-center justify-center gap-10">
        {/* Role index (desktop) */}
        <nav aria-label="Team roles" className="hidden w-60 shrink-0 flex-col gap-1 motion-safe:lg:flex">
          {team.map((member, i) => (
            <button
              key={member.number}
              type="button"
              onClick={() => scrollToMember(i)}
              aria-current={i === activeIndex}
              className={`rounded-full px-4 py-2.5 text-left text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] ${
                i === activeIndex
                  ? "bg-[#141B2A] text-white"
                  : "text-[#141B2A]/40 hover:bg-white hover:text-[#141B2A]"
              }`}
            >
              {member.designation}
            </button>
          ))}
        </nav>

        <ul className="flex w-full min-w-0 max-w-[940px] flex-col gap-6 motion-safe:grid motion-safe:grid-cols-1">
          {team.map((member, i) => (
            <li
              key={member.number}
              className={`grid overflow-hidden rounded-[28px] border border-[#141B2A]/10 bg-white shadow-[0_24px_60px_rgba(6,26,64,0.12)] max-sm:grid-rows-[auto_1fr] sm:min-h-[260px] sm:grid-cols-[260px_1fr] motion-safe:[grid-area:1/1] motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${
                i === activeIndex
                  ? ""
                  : `motion-safe:pointer-events-none motion-safe:opacity-0 ${i < activeIndex ? "motion-safe:-translate-y-8" : "motion-safe:translate-y-8"}`
              }`}
            >
              <div className="flex items-center justify-center bg-[#F7F4EE] p-6">
                <div className="h-36 w-36 overflow-hidden rounded-full border border-[#141B2A]/10 bg-white sm:h-48 sm:w-48">
                  <Image
                    src={member.image}
                    alt="Salesforce Campus Club logo"
                    width={192}
                    height={192}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8">
                <span aria-hidden="true" className="h-1 w-12 rounded-full" style={{ backgroundColor: member.accent }} />
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
                  {member.designation}
                </p>
                <h3 className="mt-2 text-balance text-3xl font-black leading-[0.98] tracking-[-0.05em] sm:text-4xl">
                  {member.name}
                  <span className="text-[#141B2A]/15">.</span>
                </h3>
                <p className="mt-3 max-w-xl text-base leading-7 text-[#141B2A]/65">
                  {member.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
        </div>

        {/* Progress dots */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 gap-2 motion-safe:flex" role="tablist" aria-label="Team member progress">
          {team.map((member, i) => (
            <button
              key={member.number}
              type="button"
              onClick={() => scrollToMember(i)}
              aria-label={`Go to ${member.designation}`}
              aria-current={i === activeIndex}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] ${
                i === activeIndex ? "w-8 bg-[#0B5CAB]" : "w-2 bg-[#141B2A]/20 hover:bg-[#141B2A]/40"
              }`}
            />
          ))}
        </div>
        </div>
        </div>
      </section>

      {/* =====================================================
          TEAM PHILOSOPHY
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0D1526] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        {/* Grid (scroll parallax) */}
        <div
          ref={philosophyBgRef}
          className="pointer-events-none absolute inset-0 opacity-[0.035] will-change-transform"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-[1400px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE]">
            How we work
          </p>

          <h2
            className="
              mt-6
              max-w-5xl
              text-6xl
              font-black
              leading-[0.84]
              tracking-[-0.07em]
              sm:text-8xl
              lg:text-[7vw]
            "
          >
            NO ONE
            <br />
            <span className="pb-3 pr-4 text-[#8FB8EE]">
              BUILDS ALONE.
            </span>
          </h2>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1fr_1fr]">
            <p className="max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
              Every role contributes to the same goal: creating a community
              where students can learn from one another and actually build
              things together.
            </p>

            <p className="max-w-xl text-sm leading-7 text-white/70">
              From organizing a workshop to finding the right resource, from
              planning a hackathon to helping someone with their first
              Salesforce project, the club works because people contribute in
              different ways.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          RECRUITMENT CTA
      ===================================================== */}
      <section className="bg-[#0A3A75] relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <BlueprintArt />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">
            Recruitment in progress
          </p>

          <h2
            className="
              mt-5
              text-6xl
              font-black
              leading-[0.84]
              tracking-[-0.07em]
              sm:text-8xl
              lg:text-[7vw]
            "
          >
            YOUR ROLE.
            <br />
            <span className="bg-gradient-to-r from-white to-[#BDEFFF] bg-clip-text pb-3 pr-4 text-transparent">
              YOUR IMPACT.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
            Our team is growing. Keep an eye out for recruitment updates and
            opportunities to take part in the next chapter of Salesforce
            Campus Club.
          </p>

          <Link
            href="https://forms.cloud.microsoft/r/uayWukJAGZ"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-8
              inline-flex
              items-center
              gap-4
              rounded-full
              bg-white
              px-7
              py-4
              text-sm
              font-bold
              text-[#141B2A]
              transition
              duration-300
              hover:-translate-y-1
              hover:shadow-xl
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-white
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#0A3A75]
            "
          >
            JOIN SALESFORCE CAMPUS CLUB
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Footer />

    </main>
  );
}
