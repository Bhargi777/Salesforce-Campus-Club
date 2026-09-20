"use client";

import Link from "next/link";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    number: "01",
    title: "About",
    description: "Who we are",
    href: "/about",
  },
  {
    number: "02",
    title: "Events",
    description: "What we're doing",
    href: "/events",
  },
  {
    number: "03",
    title: "Projects",
    description: "What we're building",
    href: "/projects",
  },
  {
    number: "04",
    title: "Team",
    description: "Meet the community",
    href: "/team",
  },
];

export default function Navbar({
  open,
  onClose,
}: MenuOverlayProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#050B18]/98 backdrop-blur-xl">

      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-[#0066FF]/15 blur-[150px]" />

      <div className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col px-6 py-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="flex items-center justify-between">

          <Link
            href="/"
            onClick={onClose}
            className="text-lg font-bold tracking-tight text-white"
          >
            Agent<span className="text-[#69D7FF]">Blazer</span>
          </Link>

          <button
            onClick={onClose}
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl text-white transition hover:border-[#69D7FF]/50 hover:bg-white/10"
            aria-label="Close menu"
          >
            ×
          </button>

        </div>


        {/* Navigation */}
        <div className="flex flex-1 items-center">

          <div className="w-full">

            <p className="mb-10 text-[10px] uppercase tracking-[0.35em] text-white/30">
              Explore AgentBlazer
            </p>

            <div className="divide-y divide-white/[0.08]">

              {menuItems.map((item) => (
                <Link
                  key={item.number}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-center justify-between py-7 transition sm:py-8"
                >

                  <div className="flex items-center gap-6 sm:gap-10">

                    <span className="text-xs font-medium text-white/20">
                      {item.number}
                    </span>

                    <div>

                      <h2 className="text-4xl font-bold tracking-tight text-white transition group-hover:translate-x-2 group-hover:text-[#69D7FF] sm:text-6xl lg:text-7xl">
                        {item.title}
                      </h2>

                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/25">
                        {item.description}
                      </p>

                    </div>

                  </div>

                  <span className="text-2xl text-white/20 transition group-hover:translate-x-2 group-hover:text-[#69D7FF]">
                    →
                  </span>

                </Link>
              ))}

            </div>

          </div>

        </div>


        {/* Footer */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] py-5 text-[9px] uppercase tracking-[0.25em] text-white/25 sm:flex-row">

          <span>Salesforce Student Community</span>

          <span>Learn • Build • Connect</span>

        </div>

      </div>

    </div>
  );
}