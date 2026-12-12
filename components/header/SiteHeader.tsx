"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/navbar/Navbar";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Navbar open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* =====================================================
          HEADER BAR
      ===================================================== */}
      <header className="absolute left-0 top-0 z-30 flex w-full items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#69D7FF]/50 bg-[#00A1E0]/10">
            <Image
              src="/images/club logo.jpg"
              alt="Salesforce Campus Club Logo"
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-sm font-bold tracking-tight text-white">
            Salesforce <span className="text-[#69D7FF]">Campus Club</span>
          </p>
        </Link>

        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="
            group
            flex
            items-center
            gap-3
            rounded-full
            border
            border-white/15
            bg-white/5
            px-4
            py-2.5
            backdrop-blur-md
            transition
            duration-300
            hover:border-[#69D7FF]/50
            hover:bg-white/10
          "
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition group-hover:text-white">
            Menu
          </span>

          <span className="flex flex-col gap-1.5">
            <span className="h-px w-5 bg-white" />
            <span className="ml-1 h-px w-4 bg-[#69D7FF]" />
          </span>
        </button>
      </header>
    </>
  );
}
