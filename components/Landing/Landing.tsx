"use client";

import Image from "next/image";
import { useState } from "react";
import Navbar from "../navbar/Navbar";


export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main id="home" className="relative min-h-screen overflow-hidden bg-[#050B18] text-white">
      <div className="pointer-events-none absolute -right-40 top-10 h-[600px] w-[600px] rounded-full bg-[#0066FF]/20 blur-[150px]" />

      <div className="pointer-events-none absolute -bottom-60 -left-40 h-[550px] w-[550px] rounded-full bg-[#00A1E0]/15 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.035]
          [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)]
          [background-size:80px_80px]
        "
      />

      <header className="absolute left-0 top-0 z-30 flex w-full items-center justify-between px-6 py-6 sm:px-10 lg:px-14">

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
            <p className="text-sm font-bold tracking-tight">
              Salesforce <span className="text-[#69D7FF]">Campus Club</span>
            </p>

          </div>

        </div>

        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(true)}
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


      <section className="relative z-10 flex min-h-screen items-center">

        <div className="mx-auto grid w-full max-w-[1600px] items-center px-6 pb-20 pt-28 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16">

          <div className="relative z-20">

            {/* Small label */}
            
            <div className="mb-8 flex items-center gap-3">

                <span className="h-px w-8 bg-[#00A1E0]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/40 sm:text-xs">
                Amrita Vishwa Vidyapeetham, Coimbatore Campus
              </span>

            </div>


            {/* Main typography */}
            <div>
              <p className="mb-1 text-sm font-medium uppercase tracking-[0.35em] text-[#69D7FF]">
                Welcome to
              </p>
              <h1 className="font-sans text-[12.5vw] font-black leading-[0.82] tracking-[-0.06em] sm:text-[9.5vw] lg:text-[6.2vw]">
                SALESFORCE
              </h1>
              <h1 className="ml-[4vw] bg-gradient-to-r from-white via-[#69D7FF] to-[#1B96FF] bg-clip-text pb-2 font-sans text-[12vw] font-black leading-[0.86] tracking-[-0.06em] text-transparent sm:text-[9vw] lg:text-[5.8vw]">
                CAMPUS CLUB
              </h1>
            </div>


            {/* Description */}
            <p className="mt-10 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
              Empowering the next generation of{" "}
              <span className="text-white/80">AI</span> &{" "}
              <span className="text-white/80">Salesforce</span> innovators
              through community, collaboration and growth.
            </p>


            {/* Explore button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-4
                rounded-full
                border
                border-white/20
                bg-white/[0.06]
                px-5
                py-3
                backdrop-blur-md
                transition
                duration-300
                hover:border-[#69D7FF]/60
                hover:bg-[#00A1E0]/10
              "
            >

              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Explore the Club
              </span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#050B18] transition duration-300 group-hover:translate-x-1">
                →
              </span>

            </button>

          </div>


          {/* =================================================
              RIGHT — ASTRO
          ================================================= */}

          <div className="relative mt-10 flex h-[450px] items-center justify-center lg:mt-0 lg:h-[650px]">

            {/* Outer glow */}
            <div className="absolute h-[330px] w-[330px] rounded-full bg-[#00A1E0]/20 blur-[100px] sm:h-[450px] sm:w-[450px]" />

            {/* Orbit */}
            <div className="absolute h-[340px] w-[340px] rounded-full border border-white/[0.08] sm:h-[480px] sm:w-[480px]" />

            <div className="absolute h-[250px] w-[250px] rounded-full border border-[#00A1E0]/20 sm:h-[370px] sm:w-[370px]" />


            {/* Small orbit dots */}
            <div className="absolute right-[17%] top-[22%] h-2 w-2 rounded-full bg-[#69D7FF] shadow-[0_0_20px_#69D7FF]" />

            <div className="absolute bottom-[23%] left-[17%] h-1.5 w-1.5 rounded-full bg-[#1B96FF] shadow-[0_0_15px_#1B96FF]" />


            {/* Astro */}
            <div className="relative z-10 transition duration-700 hover:scale-105">

              <Image
                src="/images/Astro.webp"
                alt="Astro"
                width={600}
                height={600}
                priority
                className="
                  h-[350px]
                  w-[350px]
                  object-contain
                  drop-shadow-[0_35px_50px_rgba(0,0,0,0.45)]
                  sm:h-[470px]
                  sm:w-[470px]
                  lg:h-[590px]
                  lg:w-[590px]
                "
              />

            </div>


          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM
      ===================================================== */}

      <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between sm:left-10 sm:right-10 lg:left-16 lg:right-16">

        <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
          Community • Collaboration • Growth
        </p>

        <div className="flex items-center gap-3">

          <span className="hidden text-[9px] uppercase tracking-[0.3em] text-white/25 sm:block">
            Explore
          </span>

          <span className="flex h-8 w-8 animate-bounce items-center justify-center rounded-full border border-white/10 text-xs text-white/50">
            ↓
          </span>

        </div>

      </div>


        
    
      <Navbar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

    </main>
  );
}
