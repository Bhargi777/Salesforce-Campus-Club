"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

const activities = [
  {
    number: "01",
    title: "WORKSHOPS",
    description:
      "Hands-on sessions that turn Salesforce and Agentforce concepts into things you can actually build.",
  },
  {
    number: "02",
    title: "HACKATHONS",
    description:
      "Team up, solve challenges and turn ambitious ideas into working prototypes.",
  },
  {
    number: "03",
    title: "EVENTS",
    description:
      "Meetups and community events where members share what they are learning and building.",
  },
  {
    number: "04",
    title: "PROJECTS",
    description:
      "Collaborative builds where curiosity turns into projects you can actually point to.",
  },
  {
    number: "05",
    title: "CERTIFICATIONS",
    description:
      "Swap notes, resources and strategies while helping each other navigate Salesforce certifications.",
  },
  {
    number: "06",
    title: "AGENTFORCE",
    description:
      "Experiment with AI agents, flows and new ways of building with the Salesforce ecosystem.",
  },
];

const memberTypes = [
  "CERTIFICATION CHASERS",
  "CURIOUS BUILDERS",
  "AI ENTHUSIASTS",
  "BEGINNERS",
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#F4FAFF] text-[#061A40]">
      <SiteHeader />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-[82vh] overflow-hidden bg-[#050B18] text-white">
        {/* Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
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

        <div className="pointer-events-none absolute -bottom-60 -left-40 h-[600px] w-[600px] rounded-full bg-[#00A1E0]/15 blur-[150px]" />

        <div className="relative mx-auto flex min-h-[82vh] max-w-[1600px] flex-col justify-end px-6 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          {/* Label */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#00A1E0]" />

            <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 sm:text-[10px]">
              The story behind Salesforce Campus Club
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
              text-[18vw]
              font-black
              leading-[0.8]
              tracking-[-0.08em]
              sm:text-[15vw]
              lg:text-[11vw]
            "
          >
            ABOUT
          </h1>

          <div className="mt-8 grid gap-8 border-t border-white/10 pt-7 lg:grid-cols-[1fr_0.5fr] lg:items-end">
            <h2 className="max-w-5xl text-3xl font-bold leading-[1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              We started by trying to figure it all out{" "}
              <span className="bg-gradient-to-r from-[#69D7FF] to-[#8B5CF6] bg-clip-text text-transparent">
                together.
              </span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-white/40">
              Salesforce moves fast. AI moves even faster. Salesforce Campus Club exists
              so exploring both does not have to be something you do alone.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          ORIGIN
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#F4FAFF] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          {/* Left */}
          <div>
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
              Why we started
            </p>

            <h2 className="text-6xl font-black leading-[0.82] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
              FIGURE
              <br />
              <span className="text-[#0B5CAB]">IT OUT.</span>
            </h2>
          </div>

          {/* Right */}
          <div className="relative">
            <div className="absolute -left-8 top-0 hidden h-full w-px bg-[#061A40]/10 lg:block" />

            <p className="text-xl font-medium leading-8 text-[#061A40]/80 sm:text-2xl sm:leading-10">
              Salesforce Campus Club began as a way to make sense of Salesforce&apos;s
              fast-moving AI ecosystem together, instead of everyone figuring
              it out alone through scattered Trailhead modules and YouTube
              tutorials.
            </p>

            <p className="mt-7 max-w-3xl text-base leading-8 text-[#061A40]/55">
              What started as shared learning became much more than meeting
              up. We started running workshops, hosting hackathons, organizing
              events, working on collaborative projects, swapping
              certification notes and experimenting with Agentforce.
            </p>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[#061A40]/55">
              Sometimes that even means arguing about the best way to structure
              a Flow.
            </p>

            {/* Tags */}
            <div className="mt-8 flex flex-wrap gap-2">
              {["TRAILHEAD", "SALESFORCE", "AI", "AGENTFORCE"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#061A40]/10 bg-white px-4 py-2 text-[9px] font-semibold tracking-[0.2em] text-[#061A40]/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHAT WE DO
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#050B18] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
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

        <div className="relative mx-auto max-w-[1500px]">
          {/* Heading */}
          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#69D7FF]">
                What we do
              </p>

              <h2 className="text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
                MORE THAN
                <br />
                <span className="bg-gradient-to-r from-[#69D7FF] to-[#8B5CF6] bg-clip-text pb-2 pr-3 text-transparent">
                  MEETUPS.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/35">
              Learning is only the beginning. We create spaces to experiment,
              compete, collaborate and build.
            </p>
          </div>

          {/* Activity grid */}
          <div className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => (
              <div
                key={activity.number}
                className="
                  group
                  min-h-[250px]
                  border-b
                  border-r
                  border-white/10
                  p-7
                  transition
                  duration-500
                  hover:bg-white/[0.035]
                  sm:p-9
                "
              >
                <h3 className="mt-16 text-2xl font-black tracking-[-0.04em] text-white/90 sm:text-3xl">
                  {activity.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-6 text-white/35">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHO WE ARE
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#F4FAFF] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          {/* Character */}
          <div className="relative flex min-h-[420px] items-center justify-center">
            <div className="absolute h-[330px] w-[330px] rounded-full bg-[#00A1E0]/10 blur-[90px]" />

            <div className="absolute h-[330px] w-[330px] rounded-full border border-[#0B5CAB]/10 bg-white/50 sm:h-[380px] sm:w-[380px]" />

            <Image
              src="/images/Astro.webp"
              alt="Astro"
              width={500}
              height={500}
              className="
                relative
                z-10
                h-[330px]
                w-[330px]
                object-contain
                drop-shadow-[0_25px_35px_rgba(3,45,96,0.18)]
                sm:h-[400px]
                sm:w-[400px]
              "
            />
          </div>

          {/* Text */}
          <div>
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
              Who&apos;s here
            </p>

            <h2 className="text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[6.5vw]">
              DIFFERENT
              <br />
              <span className="text-[#0B5CAB]">REASONS.</span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#061A40]/55 sm:text-lg">
              Some of us are chasing certifications. Some just want to build
              something cool for a resume or ship a project we can actually
              point to. A few are genuinely obsessed with where AI agents are
              headed.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#061A40]/55 sm:text-lg">
              All of that is welcome here. You don&apos;t need to know what a
              Flow is to get involved.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {memberTypes.map((type) => (
                <span
                  key={type}
                  className="rounded-full border border-[#061A40]/10 bg-white px-4 py-2 text-[9px] font-semibold tracking-[0.18em] text-[#061A40]/50"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PHILOSOPHY
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0B5CAB] px-6 py-28 text-white sm:px-10 lg:px-16 lg:py-36">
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

        <div className="relative mx-auto max-w-[1250px] text-center">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-white/60">
            Why we keep going
          </p>

          <h2 className="mt-7 text-[12vw] font-black leading-[0.82] tracking-[-0.08em] sm:text-[9vw] lg:text-[7vw]">
            WE LEARN
            <br />

            <span className="bg-gradient-to-r from-white via-[#69D7FF] to-[#C4B5FD] bg-clip-text pb-3 pr-4 text-transparent">
              FASTER TOGETHER.
            </span>
          </h2>

          <p className="mx-auto mt-9 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            What keeps us going is simple: we learn faster when we&apos;re not
            doing it alone. Salesforce moves fast enough that having people to
            build, compete and figure things out with makes a real difference.
          </p>
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#F4FAFF] px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center text-center">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
            Curious?
          </p>

          <h2 className="mt-5 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
            COME
            <br />

            <span className="bg-gradient-to-r from-[#0B5CAB] via-[#00A1E0] to-[#8B5CF6] bg-clip-text pb-3 pr-3 text-transparent">
              FIND US.
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-7 text-[#061A40]/50 sm:text-lg">
            Curious about Salesforce, AI agents, or just want to hang out with
            people building things?
          </p>

          <Link
            href="https://forms.cloud.microsoft/r/uayWukJAGZ" target="_blank" rel="noopener noreferrer"
            className="
              group
              mt-8
              inline-flex
              items-center
              gap-4
              rounded-full
              bg-[#061A40]
              px-7
              py-4
              text-sm
              font-bold
              text-white
              transition
              duration-300
              hover:-translate-y-1
              hover:bg-[#0B5CAB]
              hover:shadow-xl
            "
          >
            JOIN SALESFORCE CAMPUS CLUB

            <span className="transition duration-300 group-hover:translate-x-1">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
