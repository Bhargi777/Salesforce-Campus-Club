import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

const keywords = [
  {
    label: "SALESFORCE",
    pillClass:
      "border-[#0B5CAB]/25 bg-[#0B5CAB]/10 text-[#0B5CAB] hover:border-[#0B5CAB] hover:bg-[#0B5CAB] hover:text-white",
    dotClass: "bg-[#0B5CAB] group-hover:bg-white",
  },
  {
    label: "AGENTFORCE",
    pillClass:
      "border-[#00A1E0]/30 bg-[#00A1E0]/12 text-[#0077A8] hover:border-[#00A1E0] hover:bg-[#00A1E0] hover:text-white",
    dotClass: "bg-[#00A1E0] group-hover:bg-white",
  },
  {
    label: "AI",
    pillClass:
      "border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-[#6D28D9] hover:border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white",
    dotClass: "bg-[#8B5CF6] group-hover:bg-white",
  },
  {
    label: "HACKATHONS",
    pillClass:
      "border-[#4F46E5]/25 bg-[#4F46E5]/10 text-[#4338CA] hover:border-[#4F46E5] hover:bg-[#4F46E5] hover:text-white",
    dotClass: "bg-[#4F46E5] group-hover:bg-white",
  },
  {
    label: "BUILD",
    pillClass:
      "border-[#1B96FF]/30 bg-[#1B96FF]/12 text-[#0B5CAB] hover:border-[#1B96FF] hover:bg-[#1B96FF] hover:text-white",
    dotClass: "bg-[#1B96FF] group-hover:bg-white",
  },
  {
    label: "COMMUNITY",
    pillClass:
      "border-[#0891B2]/25 bg-[#0891B2]/12 text-[#0E7490] hover:border-[#0891B2] hover:bg-[#0891B2] hover:text-white",
    dotClass: "bg-[#0891B2] group-hover:bg-white",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#F4FAFF] text-[#061A40]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-[-10%] top-[10%] h-[600px] w-[600px] rounded-full bg-[#00A1E0]/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[450px] w-[450px] rounded-full bg-[#1B96FF]/10 blur-[120px]" />

      {/* Main container */}
      <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        {/* ================================================
            TOP
        ================================================= */}
        <div className="flex items-start justify-between">
          <h2
            className="
              bg-gradient-to-r
              from-[#0B5CAB]
              via-[#00A1E0]
              to-[#8B5CF6]
              bg-clip-text
              pb-2
              pr-3
              text-[18vw]
              font-black
              leading-[0.9]
              tracking-[-0.08em]
              text-transparent
              sm:text-[14vw]
              lg:text-[10vw]
            "
          >
            ABOUT
          </h2>

          <span className="mt-4 hidden text-[10px] uppercase tracking-[0.35em] text-[#061A40]/30 lg:block">
            WHO WE ARE
          </span>
        </div>

        {/* ================================================
            MAIN CONTENT
        ================================================= */}
        <div className="mt-12 grid flex-1 items-center gap-10 lg:mt-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT */}
          <div className="relative z-10">
            {/* Main statement */}
            <h3
              className="
                max-w-5xl
                text-[8vw]
                font-black
                leading-[0.9]
                tracking-[-0.07em]
                sm:text-[6.5vw]
                lg:text-[5.2vw]
              "
            >
              WE LEARN
              <br />

              <span className="text-[#0B5CAB]">TOGETHER.</span>

              <br />

              <span className="text-[#00A1E0]">WE BUILD.</span>

              <br />

              <span className="text-[#8B5CF6]">WE EXPERIMENT.</span>
            </h3>

            {/* Description */}
            <div className="mt-10 max-w-2xl">
              <p className="text-base font-medium leading-7 text-[#061A40]/75 sm:text-lg">
                Salesforce Campus Club began with a simple idea: explore Salesforce&apos;s
                fast-moving AI ecosystem together, instead of figuring it all
                out alone.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#061A40]/55 sm:text-base">
                Today, that means workshops, hackathons, events, collaborative
                projects, certification sessions and Agentforce builds. Whether
                you&apos;re chasing a certification, building something for
                your portfolio, or simply curious about AI agents — there&apos;s
                a place for you here.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#061A40]/55 sm:text-base">
                We learn faster when we build together. So we learn, compete,
                experiment and figure things out as a community.
              </p>
            </div>

            {/* Keywords */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {keywords.map((item) => (
                <span
                  key={item.label}
                  className={`
                    group
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    px-4
                    py-2
                    text-[9px]
                    font-bold
                    tracking-[0.18em]
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:shadow-md
                    ${item.pillClass}
                  `}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${item.dotClass}`}
                  />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* ================================================
              RIGHT — APPY
          ================================================= */}
          <div className="relative flex min-h-[380px] items-center justify-center lg:min-h-[500px]">
            {/* Glow */}
            <div className="absolute h-[300px] w-[300px] rounded-full bg-[#00A1E0]/15 blur-[100px] sm:h-[400px] sm:w-[400px]" />

            {/* Large circle */}
            <div className="absolute h-[300px] w-[300px] rounded-full border border-[#0B5CAB]/10 bg-white/40 sm:h-[420px] sm:w-[420px]" />

            {/* Inner circle */}
            <div className="absolute h-[230px] w-[230px] rounded-full border border-[#00A1E0]/10 sm:h-[330px] sm:w-[330px]" />

            {/* Appy */}
            <Image
              src="/images/Appy.webp"
              alt="Appy"
              width={500}
              height={500}
              priority
              className="
                relative
                z-10
                h-[280px]
                w-[280px]
                object-contain
                drop-shadow-[0_25px_35px_rgba(3,45,96,0.18)]
                transition
                duration-700
                hover:-translate-y-3
                sm:h-[380px]
                sm:w-[380px]
                lg:h-[430px]
                lg:w-[430px]
              "
            />

            {/* Community speech bubble */}
            <div className="absolute -top-3 right-0 z-20 flex min-h-[124px] min-w-[200px] items-center justify-center px-10 py-9 drop-shadow-[0_18px_35px_rgba(3,45,96,0.14)] sm:-right-6 sm:top-[2%] lg:-right-10">
              <MessageCircle
                aria-hidden="true"
                preserveAspectRatio="none"
                fill="#ffffff"
                stroke="rgba(6, 26, 64, 0.12)"
                strokeWidth={0.25}
                className="pointer-events-none absolute inset-0 h-full w-full"
              />

              <div className="relative z-10 text-center">
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#0B5CAB]">
                  Community
                </p>

                <p className="mt-1 whitespace-nowrap text-sm font-bold text-[#061A40]">
                  Learn together.
                </p>
              </div>
            </div>

            {/* Curiosity label */}
            <div className="absolute bottom-[8%] left-[0%] z-20 inline-flex items-center gap-1.5 rounded-full border border-[#00A1E0]/25 bg-gradient-to-r from-[#EEF7FF] via-white to-[#F3EEFF] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#0B5CAB] shadow-lg backdrop-blur-md">
              Curiosity <ArrowRight className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" /> Creation
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
