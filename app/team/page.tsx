"use client";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

export default function TeamPage() {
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
// ORIGINAL TEAM PAGE CODE — COMMENTED OUT (restore when members are finalized)
// =============================================================================

// "use client";
//
// import Link from "next/link";
//
// import SiteHeader from "@/components/header/SiteHeader";
// import Footer from "@/components/footer/Footer";
//
// const team = [
//   {
//     number: "01",
//     role: "PRESIDENT",
//     description:
//       "Guides the club's direction, brings people together and keeps the community moving forward.",
//     accent: "from-[#69D7FF] to-[#00A1E0]",
//   },
//   {
//     number: "02",
//     role: "VICE PRESIDENT",
//     description:
//       "Supports the club's vision and helps turn ideas, plans and activities into action.",
//     accent: "from-[#00A1E0] to-[#8B5CF6]",
//   },
//   {
//     number: "03",
//     role: "SECRETARY",
//     description:
//       "Keeps communication, coordination and the day-to-day rhythm of the club organized.",
//     accent: "from-[#69D7FF] to-[#8B5CF6]",
//   },
//   {
//     number: "04",
//     role: "SECRETARY",
//     description:
//       "Works alongside the team to coordinate activities, information and community initiatives.",
//     accent: "from-[#00A1E0] to-[#69D7FF]",
//   },
//   {
//     number: "05",
//     role: "TECH LEAD",
//     description:
//       "Drives technical exploration, builds and hands-on learning across Salesforce, AI and emerging technologies.",
//     accent: "from-[#8B5CF6] to-[#69D7FF]",
//   },
//   {
//     number: "06",
//     role: "RESOURCE HEAD",
//     description:
//       "Helps the community discover useful learning resources, certifications, tools and opportunities.",
//     accent: "from-[#0B5CAB] to-[#8B5CF6]",
//   },
//   {
//     number: "07",
//     role: "PUBLIC RELATION HEAD",
//     description:
//       "Helps Salesforce Campus Club connect with the wider community through communication, outreach and collaborations.",
//     accent: "from-[#0B5CAB] to-[#8B5CF6]",
//   },
// ];
//
// export default function TeamPage() {
//   return (
//     <main className="overflow-hidden bg-[#050B18] text-white">
//       <SiteHeader />
//
//       {/* =====================================================
//           HERO
//       ===================================================== */}
//
//       <section className="relative min-h-[78vh] overflow-hidden bg-[#050B18]">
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
//         <div className="pointer-events-none absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#0066FF]/20 blur-[150px]" />
//
//         <div className="pointer-events-none absolute -bottom-60 -left-40 h-[550px] w-[550px] rounded-full bg-[#00A1E0]/15 blur-[150px]" />
//
//
//         <div className="relative mx-auto flex min-h-[78vh] max-w-[1500px] flex-col justify-end px-6 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
//
//           {/* Label */}
//
//           <div className="mb-7 flex items-center gap-3">
//
//             <span className="h-px w-10 bg-[#00A1E0]" />
//
//             <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 sm:text-[10px]">
//               The people behind Salesforce Campus Club
//             </span>
//
//           </div>
//
//
//           {/* Heading */}
//
//           <h1
//             className="
//               text-[17vw]
//               font-black
//               leading-[0.78]
//               tracking-[-0.08em]
//               sm:text-[14vw]
//               lg:text-[10vw]
//             "
//           >
//             THE
//
//             <br />
//
//             <span className="bg-gradient-to-r from-white via-[#69D7FF] to-[#8B5CF6] bg-clip-text pb-3 pr-4 text-transparent">
//               TEAM
//             </span>
//           </h1>
//
//
//           {/* Bottom intro */}
//
//           <div className="mt-8 grid gap-7 border-t border-white/10 pt-7 lg:grid-cols-[1fr_0.45fr] lg:items-end">
//
//             <h2 className="max-w-4xl text-2xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
//               Different roles.
//               <br />
//
//               <span className="text-white/35">
//                 One community.
//               </span>
//             </h2>
//
//             <p className="max-w-md text-sm leading-7 text-white/40">
//               Salesforce Campus Club is powered by students who help create spaces to
//               learn, build, compete and connect.
//           </p>
//
//           </div>
//
//         </div>
//
//       </section>
//
//
//       {/* =====================================================
//           LEADERSHIP
//       ===================================================== */}
//
//       <section className="relative bg-[#F4FAFF] px-6 py-20 text-[#061A40] sm:px-10 lg:px-16 lg:py-28">
//
//         <div className="mx-auto max-w-[1500px]">
//
//           {/* Section heading */}
//
//           <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
//
//             <div>
//
//               <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
//                 Salesforce Campus Club Leadership
//               </p>
//
//               <h2 className="mt-4 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
//                 THE PEOPLE
//                 <br />
//
//                 <span className="text-[#0B5CAB]">
//                   BEHIND IT.
//                 </span>
//               </h2>
//
//             </div>
//
//
//             <p className="max-w-sm text-sm leading-7 text-[#061A40]/45">
//               Our leadership team helps turn ideas into activities, resources
//               and experiences for the Salesforce Campus Club community.
//             </p>
//
//           </div>
//
//
//           {/* =================================================
//               TEAM GRID
//           ================================================= */}
//
//           <div className="grid border-l border-t border-[#061A40]/10 sm:grid-cols-2 lg:grid-cols-3">
//
//             {team.map((member) => (
//
//               <article
//                 key={`${member.number}-${member.role}`}
//                 className="
//                   group
//                   relative
//                   min-h-[350px]
//                   overflow-hidden
//                   border-b
//                   border-r
//                   border-[#061A40]/10
//                   bg-white/40
//                   p-7
//                   transition
//                   duration-500
//                   hover:bg-white
//                   sm:p-9
//                 "
//               >
//
//                 {/* Gradient line */}
//
//                 <div
//                   className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${member.accent}`}
//                 />
//
//
//                 {/* Number + role */}
//
//                 <div className="flex items-start justify-between">
//
//                   <span className="text-[9px] font-semibold tracking-[0.2em] text-[#061A40]/20">
//                     {member.number}
//                   </span>
//
//                   <span className="text-[8px] font-semibold tracking-[0.3em] text-[#061A40]/35">
//                     LEADERSHIP
//                   </span>
//
//                 </div>
//
//
//                 {/* Placeholder */}
//
//                 <div className="mt-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#0B5CAB]/10 bg-[#0B5CAB]/5">
//
//                   <span className="text-2xl font-black text-[#0B5CAB]/30">
//                     A
//                   </span>
//
//                 </div>
//
//
//                 {/* Role */}
//
//                 <div className="mt-8">
//
//                   <h3 className="text-3xl font-black tracking-[-0.05em] sm:text-4xl">
//                     {member.role}
//                     <span className="text-[#061A40]/15">.</span>
//                   </h3>
//
//                   <p className="mt-4 max-w-sm text-sm leading-6 text-[#061A40]/45">
//                     {member.description}
//                   </p>
//
//                 </div>
//
//
//                 {/* Name placeholder */}
//
//                 <div className="absolute bottom-7 left-7 sm:bottom-9 sm:left-9">
//
//                   <span className="text-[8px] font-semibold uppercase tracking-[0.25em] text-[#0B5CAB]/50">
//                     Name coming soon
//                   </span>
//
//                 </div>
//
//
//                 {/* Arrow */}
//
//                 <div
//                   className="
//                     absolute
//                     bottom-7
//                     right-7
//                     flex
//                     h-10
//                     w-10
//                     items-center
//                     justify-center
//                     rounded-full
//                     border
//                     border-[#061A40]/10
//                     text-[#061A40]/30
//                     transition
//                     duration-300
//                     group-hover:border-[#0B5CAB]/30
//                     group-hover:text-[#0B5CAB]
//                     sm:bottom-9
//                     sm:right-9
//                   "
//                 >
//                   →
//                 </div>
//
//               </article>
//
//             ))}
//
//           </div>
//
//         </div>
//
//       </section>
//
//
//       {/* =====================================================
//           TEAM PHILOSOPHY
//       ===================================================== */}
//
//       <section className="relative overflow-hidden bg-[#061226] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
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
//             backgroundSize: "70px 70px",
//           }}
//         />
//
//
//         <div className="relative mx-auto max-w-[1400px]">
//
//           <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#69D7FF]">
//             How we work
//           </p>
//
//
//           <h2
//             className="
//               mt-6
//               max-w-5xl
//               text-6xl
//               font-black
//               leading-[0.84]
//               tracking-[-0.07em]
//               sm:text-8xl
//               lg:text-[7vw]
//             "
//           >
//             NO ONE
//             <br />
//
//             <span className="bg-gradient-to-r from-[#69D7FF] to-[#8B5CF6] bg-clip-text pb-3 pr-4 text-transparent">
//               BUILDS ALONE.
//             </span>
//           </h2>
//
//
//           <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1fr_1fr]">
//
//             <p className="max-w-xl text-lg leading-8 text-white/55 sm:text-xl">
//               Every role contributes to the same goal: creating a community
//               where students can learn from one another and actually build
//               things together.
//             </p>
//
//             <p className="max-w-xl text-sm leading-7 text-white/30">
//               From organizing a workshop to finding the right resource, from
//               planning a hackathon to helping someone with their first
//               Salesforce project, the club works because people contribute in
//               different ways.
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
//           RECRUITMENT CTA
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
//
//         <div className="relative mx-auto max-w-4xl text-center">
//
//           <p className="text-[9px] uppercase tracking-[0.35em] text-white/60">
//             Recruitment in progress
//           </p>
//
//
//           <h2
//             className="
//               mt-5
//               text-6xl
//               font-black
//               leading-[0.84]
//               tracking-[-0.07em]
//               sm:text-8xl
//               lg:text-[7vw]
//             "
//           >
//             YOUR ROLE.
//             <br />
//
//             <span className="bg-gradient-to-r from-white to-[#BDEFFF] bg-clip-text pb-3 pr-4 text-transparent">
//               YOUR IMPACT.
//             </span>
//           </h2>
//
//
//           <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
//             Our team is growing. Keep an eye out for recruitment updates and
//             opportunities to take part in the next chapter of Salesforce Campus Club.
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
