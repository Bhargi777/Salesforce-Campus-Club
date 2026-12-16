import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const navigation = [
  {
    title: "Explore",
    links: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      { name: "Events", href: "/events" },
      { name: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Community",
    links: [
      { name: "Team", href: "/team" },
      { name: "Join Us", href: "https://forms.cloud.microsoft/r/uayWukJAGZ" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050B18] text-white">

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#0066FF]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1500px] px-6 py-16 sm:px-10 lg:px-16">

        {/* Main footer */}
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-20">

          {/* ==================================================
              BRAND
          ================================================== */}

          <div className="max-w-md">

            <Link
              href="/"
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#69D7FF]/40 bg-[#00A1E0]/10 transition group-hover:bg-[#00A1E0]/20">
                <Image
                  src="/images/club logo.jpg"
                  alt="Salesforce Campus Club Logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="text-xl font-bold tracking-tight">
                Salesforce <span className="text-[#69D7FF]">Campus Club</span>
              </span>
            </Link>

            <h2 className="mt-8 max-w-sm text-2xl font-semibold leading-tight sm:text-3xl">
              Community. Collaboration. Growth.
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">
              Empowering the next generation of AI &amp; Salesforce innovators
              at Amrita Vishwa Vidyapeetham, Coimbatore Campus.
            </p>


            {/* College logo + Social links */}
            <div className="mt-8 flex items-end justify-between border-t border-white/[0.07] pt-7">

              {/* College logo — left */}
              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.3em] text-white/20">
                  Official Club Of
                </p>
                <Image
                  src="/images/monochromatic-logo-02.svg"
                  alt="College Logo"
                  width={140}
                  height={40}
                  className="opacity-30 brightness-200 grayscale transition duration-300 hover:opacity-50"
                />
              </div>

              {/* Social icons — right */}
              <div className="flex items-center gap-2">

                {/* LinkedIn */}
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-white/60 transition hover:border-[#69D7FF]/40 hover:bg-[#00A1E0]/10 hover:text-[#69D7FF]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M6.5 8.5H3V21h3.5V8.5ZM4.75 3A2.05 2.05 0 1 0 4.75 7.1 2.05 2.05 0 0 0 4.75 3ZM21 13.85c0-3.76-2-5.5-4.67-5.5-2.15 0-3.11 1.18-3.65 2.01V8.5H9.2V21h3.48v-6.19c0-1.63.31-3.21 2.33-3.21 1.99 0 2.01 1.86 2.01 3.31V21H21v-7.15Z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-white/60 transition hover:border-[#69D7FF]/40 hover:bg-[#00A1E0]/10 hover:text-[#69D7FF]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href="#"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-white/60 transition hover:border-[#69D7FF]/40 hover:bg-[#00A1E0]/10 hover:text-[#69D7FF]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .94-.3 3.1 1.16a10.76 10.76 0 0 1 5.64 0c2.16-1.46 3.1-1.16 3.1-1.16.61 1.56.23 2.71.11 3 .72.79 1.16 1.8 1.16 3.03 0 4.33-2.63 5.29-5.14 5.57.4.35.75 1.04.75 2.1v3.12c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                  </svg>
                </a>

              </div>
            </div>

          </div>


          {/* ==================================================
              NAVIGATION
          ================================================== */}

          <div className="grid grid-cols-2 gap-8">

            {navigation.map((section) => (
              <div key={section.title}>

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/30">
                  {section.title}
                </p>

                <div className="mt-6 flex flex-col gap-4">

                  {section.links.map((link) =>
                    link.href.startsWith("https") ? (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 text-sm font-medium text-white/65 transition hover:text-white"
                      >
                        <span className="h-px w-0 bg-[#69D7FF] transition-all duration-300 group-hover:w-3" />
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="group flex items-center gap-2 text-sm font-medium text-white/65 transition hover:text-white"
                      >
                        <span className="h-px w-0 bg-[#69D7FF] transition-all duration-300 group-hover:w-3" />
                        {link.name}
                      </Link>
                    )
                  )}

                </div>

              </div>
            ))}

          </div>


          {/* ==================================================
              JOIN COMMUNITY
          ================================================== */}

          <div>

            <p className="text-2xl font-bold">
              Join our community.
            </p>

            <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">
              Stay connected with workshops, events, projects and
              opportunities to learn and build together.
            </p>

            <a
              href="https://forms.cloud.microsoft/r/uayWukJAGZ"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-5 rounded-xl border border-white/10 px-6 py-4 text-sm font-semibold transition hover:border-[#69D7FF]/40 hover:bg-white/[0.03]"
            >
              Join Salesforce Campus Club

              <span className="transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

          </div>

        </div>


        {/* ==================================================
            BOTTOM BAR
        ================================================== */}

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-[10px] uppercase tracking-[0.2em] text-white/25 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 SALESFORCE CAMPUS CLUB. All rights reserved.
          </p>

          <p>
            Amrita Vishwa Vidyapeetham, Coimbatore Campus
          </p>

        </div>

      </div>
    </footer>
  );
}
