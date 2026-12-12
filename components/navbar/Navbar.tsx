"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

interface NavbarProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    number: "01",
    label: "HOME",
    href: "/",
  },
  {
    number: "02",
    label: "ABOUT",
    href: "/about",
  },
  {
    number: "03",
    label: "EVENTS",
    href: "/events",
  },
  {
    number: "04",
    label: "PROJECTS",
    href: "/projects",
  },
  {
    number: "05",
    label: "TEAM",
    href: "/team",
  },
  {
    number: "06",
    label: "JOIN US",
    href: "/join",
  },
];

export default function Navbar({ open, onClose }: NavbarProps) {
  /* =====================================================
     ESCAPE KEY
  ===================================================== */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  /* =====================================================
     PREVENT BACKGROUND SCROLL
  ===================================================== */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={`
        fixed
        inset-0
        z-[200]
        overflow-hidden
        bg-[#050B18]
        transition-all
        duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          open
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }
      `}
    >
      {/* =================================================
          BACKGROUND GRID
      ================================================= */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(255,255,255,0.7) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255,255,255,0.7) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* =================================================
          GLOW — TOP RIGHT
      ================================================= */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#0066FF]/15 blur-[150px]" />

      {/* =================================================
          GLOW — BOTTOM LEFT
      ================================================= */}
      <div className="pointer-events-none absolute -bottom-60 -left-40 h-[600px] w-[600px] rounded-full bg-[#8B5CF6]/10 blur-[150px]" />

      {/* =================================================
          MAIN
      ================================================= */}
      <div className="relative flex h-full flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
        {/* =================================================
            HEADER
        ================================================= */}
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#69D7FF]/50 bg-[#00A1E0]/10">
              <Image
                src="/images/club logo.jpg"
                alt="Salesforce Campus Club Logo"
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-sm font-bold tracking-tight text-white">
                Salesforce <span className="text-[#69D7FF]">Campus Club</span>
              </p>

              <p className="mt-0.5 text-[8px] uppercase tracking-[0.3em] text-white/30">
                Student Community
              </p>
            </div>
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="
              group
              flex
              items-center
              gap-3
              rounded-full
              border
              border-white/15
              bg-white/[0.04]
              px-5
              py-3
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-white/70
              backdrop-blur-md
              transition
              duration-300
              hover:border-[#69D7FF]/50
              hover:bg-white/[0.08]
              hover:text-white
            "
          >
            CLOSE

            <span className="text-xl font-light leading-none transition duration-300 group-hover:rotate-90">
              ×
            </span>
          </button>
        </header>

        {/* =================================================
            NAVIGATION
        ================================================= */}
        <nav className="flex flex-1 items-center">
          <div className="w-full">
            {menuItems.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`
                  group
                  flex
                  items-center
                  border-b
                  border-white/10
                  py-3
                  transition-all
                  duration-500
                  sm:py-4
                  lg:py-3
                  ${
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-8 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: open
                    ? `${index * 60 + 100}ms`
                    : "0ms",
                }}
              >
                {/* Number */}
                <span className="w-10 shrink-0 text-[9px] font-semibold tracking-[0.2em] text-white/20 transition duration-300 group-hover:text-[#69D7FF] sm:w-16">
                  {item.number}
                </span>

                {/* Label */}
                <span
                  className="
                    text-[clamp(2rem,5.5vw,5.5rem)]
                    font-black
                    leading-[0.9]
                    tracking-[-0.055em]
                    text-white/70
                    transition-all
                    duration-300
                    group-hover:translate-x-3
                    group-hover:text-white
                  "
                >
                  {item.label}
                </span>

                {/* Arrow */}
                <span
                  className="
                    ml-auto
                    mr-2
                    text-xl
                    text-[#69D7FF]
                    opacity-0
                    transition-all
                    duration-300
                    group-hover:mr-0
                    group-hover:opacity-100
                    sm:text-2xl
                  "
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </nav>

        {/* =================================================
            FOOTER
        ================================================= */}
        <footer className="flex items-center justify-between border-t border-white/10 pt-5">
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
            Community • Collaboration • Growth
          </p>

          <p className="text-[9px] uppercase tracking-[0.25em] text-white/25">
            Amrita Vishwa Vidyapeetham
          </p>
        </footer>
      </div>
    </div>
  );
}
