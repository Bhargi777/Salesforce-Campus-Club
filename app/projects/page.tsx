"use client";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

export default function ProjectsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050B18] text-white">
      <SiteHeader />

      <section className="flex h-screen items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-black leading-snug tracking-tight sm:text-6xl lg:text-7xl">
          <span
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #69D7FF 60%, #00A1E0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Page Under
          </span>
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #00A1E0 0%, #8B5CF6 55%, #EC4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Construction
          </span>
        </h1>
      </section>

      <Footer />
    </main>
  );
}


// =============================================================================
// ORIGINAL CODE — COMMENTED OUT (restore when projects are ready to publish)
// =============================================================================

// "use client";
//
// import Link from "next/link";
// import { useState } from "react";
//
// import SiteHeader from "@/components/header/SiteHeader";
// import Footer from "@/components/footer/Footer";
//
// const projects = [
//   {
//     number: "01",
//     category: "AGENTFORCE",
//     title: "Project One",
//     description:
//       "A collaborative build exploring AI agents, automation and the Salesforce ecosystem.",
//     tags: ["AGENTFORCE", "AI", "SALESFORCE"],
//     featured: true,
//   },
//   {
//     number: "02",
//     category: "AI",
//     title: "Project Two",
//     description:
//       "An experimental project built during a Salesforce Campus Club Build Session.",
//     tags: ["AI", "BUILD"],
//     featured: false,
//   },
//   {
//     number: "03",
//     category: "WEB",
//     title: "Project Three",
//     description:
//       "A student-built solution turning an idea into a working digital experience.",
//     tags: ["WEB", "DEVELOPMENT"],
//     featured: false,
//   },
// ];
//
// const filters = [
//   "ALL",
//   "AGENTFORCE",
//   "AI",
//   "SALESFORCE",
//   "WEB",
// ];
//
// export default function ProjectsPage() {
//   const [activeFilter, setActiveFilter] = useState("ALL");
//
//   const filteredProjects =
//     activeFilter === "ALL"
//       ? projects
//       : projects.filter((project) =>
//           project.tags.includes(activeFilter)
//         );
//
//   return (
//     <main className="overflow-hidden bg-[#050B18] text-white">
//       <SiteHeader />
//
//       {/* =====================================================
//           HERO
//       ===================================================== */}
//
//       <section className="relative overflow-hidden bg-[#050B18]">
//
//         {/* Grid */}
//
//         <div
//           className="pointer-events-none absolute inset-0 opacity-[0.035]"
//           style={{
//             backgroundImage: `
//               linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
//               linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
//             `,
//             backgroundSize: "80px 80px",
//           }}
//         />
//
//         {/* Glows */}
//
//         <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#0066FF]/20 blur-[150px]" />
//
//         <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#8B5CF6]/10 blur-[140px]" />
//
//
//         <div className="relative mx-auto max-w-[1500px] px-6 pb-20 pt-32 sm:px-10 lg:px-16 lg:pb-24">
//
//           {/* Label */}
//
//           <div className="flex items-center gap-3">
//
//             <span className="h-px w-10 bg-[#00A1E0]" />
//
//             <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 sm:text-[10px]">
//               Salesforce Campus Club Builds
//             </span>
//
//           </div>
//
//
//           {/* Hero */}
//
//           <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_0.4fr] lg:items-end">
//
//             <h1
//               className="
//                 text-[18vw]
//                 font-black
//                 leading-[0.78]
//                 tracking-[-0.08em]
//                 sm:text-[14vw]
//                 lg:text-[10vw]
//               "
//             >
//
//               IDEAS
//
//               <br />
//
//               <span className="bg-gradient-to-r from-white via-[#69D7FF] to-[#8B5CF6] bg-clip-text pb-3 pr-4 text-transparent">
//                 BECOME
//               </span>
//
//               <br />
//
//               REAL .
//
//             </h1>
//
//
//             <p className="max-w-md pb-2 text-sm leading-7 text-white/40 sm:text-base">
//               Projects built by students who experiment, collaborate and turn
//               ideas into something they can actually point to.
//             </p>
//
//           </div>
//
//         </div>
//
//       </section>
//
//
//       {/* =====================================================
//           PROJECTS
//       ===================================================== */}
//
//       <section className="bg-[#061226] px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
//
//         <div className="mx-auto max-w-[1500px]">
//
//           {/* Header */}
//
//           <div className="flex flex-col justify-between gap-7 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
//
//             <div>
//
//               <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#69D7FF]">
//                 Explore the builds
//               </p>
//
//               <h2 className="mt-3 text-5xl font-black leading-none tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 PROJECTS.
//               </h2>
//
//             </div>
//
//
//             {/* Filters */}
//
//             <div className="flex flex-wrap gap-2">
//
//               {filters.map((filter) => (
//
//                 <button
//                   key={filter}
//                   onClick={() => setActiveFilter(filter)}
//                   className={`
//                     rounded-full
//                     border
//                     px-4
//                     py-2
//                     text-[8px]
//                     font-semibold
//                     tracking-[0.18em]
//                     transition
//                     duration-300
//                     ${
//                       activeFilter === filter
//                         ? "border-[#69D7FF]/50 bg-[#00A1E0]/10 text-[#69D7FF]"
//                         : "border-white/10 text-white/30 hover:border-white/25 hover:text-white/60"
//                     }
//                   `}
//                 >
//                   {filter}
//                 </button>
//
//               ))}
//
//             </div>
//
//           </div>
//
//
//           {/* =================================================
//               FEATURED PROJECT
//           ================================================= */}
//
//           {filteredProjects
//             .filter((project) => project.featured)
//             .map((project) => (
//
//               <article
//                 key={project.number}
//                 className="
//                   group
//                   relative
//                   mt-8
//                   min-h-[430px]
//                   overflow-hidden
//                   rounded-[28px]
//                   border
//                   border-white/10
//                   bg-[#08182D]
//                   transition
//                   duration-500
//                   hover:border-[#69D7FF]/30
//                 "
//               >
//
//                 {/* Accent */}
//
//                 <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-[#69D7FF] to-[#8B5CF6]" />
//
//
//                 {/* Glow */}
//
//                 <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#00A1E0]/10 blur-[110px] transition duration-700 group-hover:bg-[#00A1E0]/15" />
//
//
//                 <div className="relative grid min-h-[430px] lg:grid-cols-[0.9fr_1.1fr]">
//
//                   {/* =================================================
//                       PROJECT VISUAL
//                   ================================================= */}
//
//                   <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
//
//                     <div
//                       className="absolute inset-0 opacity-[0.06]"
//                       style={{
//                         backgroundImage: `
//                           linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
//                           linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
//                         `,
//                         backgroundSize: "45px 45px",
//                       }}
//                     />
//
//                     <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#69D7FF]/20 bg-[#00A1E0]/5">
//
//                       <div className="absolute h-32 w-32 rounded-full border border-[#8B5CF6]/20" />
//
//                       <span className="text-6xl font-black text-white/10">
//                         01
//                       </span>
//
//                     </div>
//
//                     <span className="absolute bottom-6 left-7 text-[8px] uppercase tracking-[0.3em] text-white/25">
//                       Build Session
//                     </span>
//
//                   </div>
//
//
//                   {/* =================================================
//                       PROJECT CONTENT
//                   ================================================= */}
//
//                   <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
//
//                     <div className="flex items-start justify-between">
//
//                       <span className="text-[9px] tracking-[0.2em] text-white/20">
//                         {project.number}
//                       </span>
//
//                       <span className="text-[8px] font-semibold tracking-[0.3em] text-[#69D7FF]/60">
//                         {project.category}
//                       </span>
//
//                     </div>
//
//
//                     <div className="mt-14">
//
//                       <p className="mb-4 text-[9px] uppercase tracking-[0.3em] text-white/25">
//                         Featured Build
//                       </p>
//
//                       <h3 className="text-5xl font-black tracking-[-0.06em] sm:text-6xl lg:text-[5vw]">
//                         {project.title}
//                         <span className="text-white/20">.</span>
//                       </h3>
//
//                       <p className="mt-6 max-w-xl text-sm leading-7 text-white/40 sm:text-base">
//                         {project.description}
//                       </p>
//
//
//                       {/* Tags */}
//
//                       <div className="mt-7 flex flex-wrap gap-2">
//
//                         {project.tags.map((tag) => (
//
//                           <span
//                             key={tag}
//                             className="rounded-full border border-white/10 px-3 py-1.5 text-[8px] font-semibold tracking-[0.18em] text-white/35"
//                           >
//                             {tag}
//                           </span>
//
//                         ))}
//
//                       </div>
//
//                     </div>
//
//
//                     {/* Bottom */}
//
//                     <div className="mt-10 flex items-center justify-between">
//
//                       <span className="text-[8px] uppercase tracking-[0.25em] text-[#69D7FF]/50">
//                         SALESFORCE CAMPUS CLUB
//                       </span>
//
//                       <button
//                         className="
//                           flex
//                           h-11
//                           w-11
//                           items-center
//                           justify-center
//                           rounded-full
//                           border
//                           border-white/10
//                           text-white/40
//                           transition
//                           duration-300
//                           group-hover:border-[#69D7FF]/40
//                           group-hover:text-[#69D7FF]
//                         "
//                       >
//                         →
//                       </button>
//
//                     </div>
//
//                   </div>
//
//                 </div>
//
//               </article>
//
//             ))}
//
//
//           {/* =================================================
//               OTHER PROJECTS
//           ================================================= */}
//
//           <div className="mt-4 grid gap-4 md:grid-cols-2">
//
//             {filteredProjects
//               .filter((project) => !project.featured)
//               .map((project) => (
//
//                 <article
//                   key={project.number}
//                   className="
//                     group
//                     relative
//                     min-h-[330px]
//                     overflow-hidden
//                     rounded-[26px]
//                     border
//                     border-white/10
//                     bg-[#08182D]
//                     transition
//                     duration-500
//                     hover:-translate-y-1
//                     hover:border-white/20
//                   "
//                 >
//
//                   {/* Accent */}
//
//                   <div className="absolute left-0 right-0 top-0 h-px bg-[#8B5CF6]" />
//
//
//                   <div className="flex h-full min-h-[330px] flex-col justify-between p-7 sm:p-9">
//
//                     <div className="flex items-start justify-between">
//
//                       <span className="text-[9px] tracking-[0.2em] text-white/20">
//                         {project.number}
//                       </span>
//
//                       <span className="text-[8px] font-semibold tracking-[0.3em] text-white/25">
//                         {project.category}
//                       </span>
//
//                     </div>
//
//
//                     <div>
//
//                       <h3 className="text-3xl font-black tracking-[-0.05em] sm:text-4xl">
//                         {project.title}
//                         <span className="text-white/20">.</span>
//                       </h3>
//
//                       <p className="mt-4 max-w-lg text-sm leading-6 text-white/35">
//                         {project.description}
//                       </p>
//
//
//                       <div className="mt-5 flex flex-wrap gap-2">
//
//                         {project.tags.map((tag) => (
//
//                           <span
//                             key={tag}
//                             className="rounded-full border border-white/10 px-3 py-1.5 text-[8px] tracking-[0.15em] text-white/30"
//                           >
//                             {tag}
//                           </span>
//
//                         ))}
//
//                       </div>
//
//                     </div>
//
//
//                     <div className="mt-8 flex items-center justify-between">
//
//                       <span className="text-[8px] uppercase tracking-[0.25em] text-white/20">
//                         Build Session
//                       </span>
//
//                       <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition duration-300 group-hover:border-[#69D7FF]/40 group-hover:text-[#69D7FF]">
//                         →
//                       </span>
//
//                     </div>
//
//                   </div>
//
//                 </article>
//
//               ))}
//
//           </div>
//
//         </div>
//
//       </section>
//
//
//       {/* =====================================================
//           BUILD PHILOSOPHY
//       ===================================================== */}
//
//         <section className="relative bg-[#F4FAFF] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
//
//             <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
//
//             {/* LEFT */}
//
//                 <div className="min-w-0">
//
//                     <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
//                         Build Sessions
//                     </p>
//
//
//                     <h2 className="mt-5 max-w-full pr-4 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[6.2vw]">
//                         <span
//                             className="inline-block overflow-visible pb-2 pr-[0.22em]"
//                             style={{
//                                 background: "linear-gradient(to right, #061A40, #0B5CAB)",
//                                 WebkitBackgroundClip: "text",
//                                 WebkitTextFillColor: "transparent",
//                             }}
//                             >
//                             IDEAS
//                             </span>
//
//                         <br />
//
//                         <span
//                             className="inline-block whitespace-nowrap overflow-visible pb-3 pr-[0.12em]"
//                             style={{
//                                 background:
//                                 "linear-gradient(to right, #0B5CAB, #00A1E0, #8B5CF6)",
//                                 WebkitBackgroundClip: "text",
//                                 WebkitTextFillColor: "transparent",
//                             }}
//                             >
//                             NEED BUILDERS.
//                             </span>
//                     </h2>
//
//                 </div>
//
//
//             {/* RIGHT */}
//
//                 <div className="min-w-0">
//
//                     <p className="text-lg leading-8 text-[#061A40]/65 sm:text-xl">
//                         Bring an idea, find a team and experiment. Our Build Sessions
//                         give members a space to turn curiosity into something real.
//                     </p>
//
//                     <p className="mt-6 text-base leading-7 text-[#061A40]/45">
//                         Not every project needs to become a startup. Sometimes the goal is
//                         simply to learn something new, solve a problem and have something
//                         meaningful to show for it.
//                     </p>
//
//                 </div>
//
//             </div>
//
//         </section>
//
//
//       {/* =====================================================
//           CTA
//       ===================================================== */}
//
//       <section className="relative overflow-hidden bg-[#0B5CAB] px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
//
//         <div
//           className="pointer-events-none absolute inset-0 opacity-[0.08]"
//           style={{
//             backgroundImage: `
//               linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
//               linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
//             `,
//             backgroundSize: "65px 65px",
//           }}
//         />
//
//         <div className="relative mx-auto max-w-4xl text-center">
//
//           <p className="text-[9px] uppercase tracking-[0.35em] text-white/55">
//             Have an idea?
//           </p>
//
//
//           <h2 className="mt-5 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
//
//             BUILD
//
//             <br />
//
//             <span className="bg-gradient-to-r from-white to-[#BDEFFF] bg-clip-text pb-3 pr-3 text-transparent">
//               SOMETHING.
//             </span>
//
//           </h2>
//
//
//           <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
//             Find a team, experiment and turn your idea into something real
//             with Salesforce Campus Club.
//           </p>
//
//
//           <Link
//             href="https://forms.cloud.microsoft/r/uayWukJAGZ" target="_blank" rel="noopener noreferrer"
//             className="
//               mt-8
//               inline-flex
//               items-center
//               gap-4
//               rounded-full
//               bg-white
//               px-7
//               py-4
//               text-sm
//               font-bold
//               text-[#061A40]
//               transition
//               duration-300
//               hover:-translate-y-1
//               hover:shadow-xl
//             "
//           >
//             JOIN SALESFORCE CAMPUS CLUB
//
//             <span>→</span>
//
//           </Link>
//
//         </div>
//
//       </section>
//
//
//       {/* =====================================================
//           FOOTER
//       ===================================================== */}
//
//       <Footer />
//
//     </main>
//   );
// }
