"use client";

import { ArrowRight } from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

const reasons = [
  {
    number: "01",
    title: "LEARN",
    description:
      "Explore Salesforce, Agentforce, AI and emerging technologies through hands-on sessions and shared learning.",
  },
  {
    number: "02",
    title: "BUILD",
    description:
      "Turn ideas into real projects by finding teammates, experimenting and building together.",
  },
  {
    number: "03",
    title: "COMPETE",
    description:
      "Take part in hackathons, ideathons, challenges and other opportunities to put your skills to the test.",
  },
  {
    number: "04",
    title: "CONNECT",
    description:
      "Meet people who are curious, creative and excited about technology — and learn from each other.",
  },
];

const steps = [
  {
    number: "01",
    title: "REGISTER",
    description: "Fill out the recruitment form and tell us a little about yourself.",
  },
  {
    number: "02",
    title: "CONNECT",
    description: "Join the community and meet the people building alongside you.",
  },
  {
    number: "03",
    title: "PARTICIPATE",
    description: "Take part in workshops, events, build sessions and challenges.",
  },
  {
    number: "04",
    title: "BUILD",
    description: "Bring your ideas, find a team and start creating.",
  },
];

export default function JoinPage() {
  return (
    <main className="overflow-hidden bg-[#F4FAFF] text-[#061A40]">
      <SiteHeader />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[82vh] overflow-hidden bg-[#050B18] text-white">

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

        {/* Glows */}

        <div className="pointer-events-none absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#0066FF]/20 blur-[150px]" />

        <div className="pointer-events-none absolute -bottom-60 -left-40 h-[550px] w-[550px] rounded-full bg-[#00A1E0]/15 blur-[150px]" />


        <div className="relative mx-auto flex min-h-[82vh] max-w-[1500px] flex-col justify-end px-6 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">

          {/* Label */}

          <div className="mb-7 flex items-center gap-3">

            <span className="h-px w-10 bg-[#00A1E0]" />

            <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 sm:text-[10px]">
              Salesforce Campus Club Recruitment
            </span>

          </div>


          {/* Heading */}

          <h1
            className="
              text-[17vw]
              font-black
              leading-[0.78]
              tracking-[-0.08em]
              sm:text-[14vw]
              lg:text-[10vw]
            "
          >
            BE PART

            <br />

            <span className="bg-gradient-to-r from-white via-[#69D7FF] to-[#8B5CF6] bg-clip-text pb-3 pr-4 text-transparent">
              OF WHAT&apos;S
            </span>

            <br />

            NEXT.
          </h1>


          {/* Intro */}

          <div className="mt-8 grid gap-7 border-t border-white/10 pt-7 lg:grid-cols-[1fr_0.45fr] lg:items-end">

            <p className="max-w-3xl text-xl font-medium leading-8 text-white/75 sm:text-2xl sm:leading-9">
              A community for students who want to learn, build, compete and
              connect around Salesforce, Agentforce, AI and technology.
            </p>

            <p className="max-w-md text-sm leading-7 text-white/35">
              You do not need to know everything before you join. Curiosity is
              enough to get started.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY JOIN
      ===================================================== */}

      <section className="bg-[#F4FAFF] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

        <div className="mx-auto max-w-[1500px]">

          {/* Header */}

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">

            <div>

              <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
                Why Salesforce Campus Club?
              </p>

              <h2 className="mt-5 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
                FIND YOUR
                <br />

                <span className="text-[#0B5CAB]">
                  PLACE.
                </span>
              </h2>

            </div>


            <p className="max-w-xl text-base leading-8 text-[#061A40]/55 sm:text-lg">
              There is no single reason to join. Some people come to learn,
              some to build, some to compete and some simply want to meet
              people who are excited about the same things.
            </p>

          </div>


          {/* Reasons */}

          <div className="mt-14 grid border-l border-t border-[#061A40]/10 sm:grid-cols-2 lg:grid-cols-4">

            {reasons.map((reason) => (

              <article
                key={reason.number}
                className="
                  group
                  min-h-[310px]
                  border-b
                  border-r
                  border-[#061A40]/10
                  bg-white/30
                  p-7
                  transition
                  duration-500
                  hover:bg-white
                  sm:p-8
                "
              >

                <div className="flex items-start justify-between">

                  <span className="text-[9px] font-semibold tracking-[0.2em] text-[#061A40]/20">
                    {reason.number}
                  </span>

                  <span className="text-[#0B5CAB] opacity-0 transition duration-300 group-hover:opacity-100">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>

                </div>


                <h3 className="mt-20 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                  {reason.title}
                  <span className="text-[#061A40]/15">.</span>
                </h3>

                <p className="mt-4 text-sm leading-6 text-[#061A40]/45">
                  {reason.description}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          WHO CAN JOIN
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#061226] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">

        {/* Grid */}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-[1400px]">

          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#69D7FF]">
            Everyone is welcome
          </p>


          <h2
            className="
              mt-6
              text-6xl
              font-black
              leading-[0.84]
              tracking-[-0.07em]
              sm:text-8xl
              lg:text-[7vw]
            "
          >
            YOU DON&apos;T
            <br />

            <span className="bg-gradient-to-r from-[#69D7FF] to-[#8B5CF6] bg-clip-text pb-3 pr-4 text-transparent">
              NEED TO KNOW IT ALL.
            </span>
          </h2>


          <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-[1fr_1fr]">

            <div>

              <p className="max-w-xl text-lg leading-8 text-white/60 sm:text-xl">
                You can join because you are interested in Salesforce. Or AI.
                Or Agentforce. Or technology in general. You might want to
                build something, earn a certification or simply find people
                who enjoy learning together.
              </p>

            </div>


            <div className="flex flex-wrap content-start gap-3">

              {[
                "SALESFORCE",
                "AGENTFORCE",
                "AI",
                "BUILDING",
                "CERTIFICATIONS",
                "TECHNOLOGY",
                "CURIOSITY",
              ].map((item) => (

                <span
                  key={item}
                  className="
                    rounded-full
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-5
                    py-3
                    text-[9px]
                    font-semibold
                    tracking-[0.2em]
                    text-white/45
                  "
                >
                  {item}
                </span>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          HOW TO JOIN
      ===================================================== */}

      <section className="bg-[#F4FAFF] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

        <div className="mx-auto max-w-[1500px]">

          <div className="mb-12">

            <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
              Getting started
            </p>

            <h2 className="mt-4 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
              HOW TO
              <br />

              <span className="text-[#0B5CAB]">
                JOIN.
              </span>
            </h2>

          </div>


          {/* Steps */}

          <div className="border-l border-t border-[#061A40]/10">

            {steps.map((step) => (

              <div
                key={step.number}
                className="
                  group
                  grid
                  gap-6
                  border-b
                  border-r
                  border-[#061A40]/10
                  p-7
                  transition
                  duration-300
                  hover:bg-white
                  sm:grid-cols-[100px_0.7fr_1fr]
                  sm:items-center
                  sm:p-9
                "
              >

                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#0B5CAB]/50">
                  {step.number}
                </span>

                <h3 className="text-3xl font-black tracking-[-0.05em]">
                  {step.title}
                </h3>

                <p className="max-w-xl text-sm leading-6 text-[#061A40]/45">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          RECRUITMENT CTA
      ===================================================== */}

      <section
        id="join"
        className="relative overflow-hidden bg-[#0B5CAB] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32"
      >

        {/* Grid */}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "65px 65px",
          }}
        />


        {/* Glow */}

        <div className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#8B5CF6]/30 blur-[130px]" />


        <div className="relative mx-auto max-w-4xl text-center">

          <p className="text-[9px] uppercase tracking-[0.35em] text-white/60">
            Recruitment currently open
          </p>


          <h2
            className="
              mt-6
              text-6xl
              font-black
              leading-[0.84]
              tracking-[-0.07em]
              sm:text-8xl
              lg:text-[7vw]
            "
          >
            READY TO
            <br />

            <span className="bg-gradient-to-r from-white to-[#BDEFFF] bg-clip-text pb-3 pr-4 text-transparent">
              JOIN US?
            </span>
          </h2>


          <p className="mx-auto mt-8 max-w-xl text-base leading-7 text-white/65">
            If you&apos;re curious about Salesforce, AI agents, building things
            or simply finding a community to learn with — there&apos;s a place
            for you here.
          </p>


          <a
            href="https://forms.cloud.microsoft/r/uayWukJAGZ"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              mt-9
              inline-flex
              items-center
              gap-4
              rounded-full
              bg-white
              px-7
              py-4
              text-sm
              font-bold
              text-[#061A40]
              transition
              duration-300
              hover:-translate-y-1
              hover:shadow-2xl
            "
          >
            JOIN SALESFORCE CAMPUS CLUB

            <span className="transition duration-300 group-hover:translate-x-1">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>

          </a>

          <p className="mt-4 text-[8px] uppercase tracking-[0.25em] text-white/30">
            Opens Microsoft Forms
          </p>

        </div>
      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />

    </main>
  );
}
