import Image from "next/image";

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
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB] sm:text-xs">
              More than a club.
            </p>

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

              <span className="text-[#061A40]/15">WE BUILD.</span>

              <br />

              <span className="text-[#061A40]/15">WE EXPERIMENT.</span>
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
            <div className="mt-7 flex flex-wrap gap-2">
              {[
                "SALESFORCE",
                "AGENTFORCE",
                "AI",
                "HACKATHONS",
                "BUILD",
                "COMMUNITY",
              ].map((item) => (
                <span
                  key={item}
                  className="
                    rounded-full
                    border
                    border-[#061A40]/10
                    bg-white/70
                    px-4
                    py-2
                    text-[9px]
                    font-semibold
                    tracking-[0.18em]
                    text-[#061A40]/50
                    shadow-sm
                    transition
                    hover:border-[#0B5CAB]/30
                    hover:text-[#0B5CAB]
                  "
                >
                  {item}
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

            {/* Community label */}
            <div className="absolute right-[0%] top-[8%] z-20 rounded-2xl border border-[#061A40]/10 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#0B5CAB]">
                Community
              </p>

              <p className="mt-1 text-sm font-bold">
                Learn together.
              </p>
            </div>

            {/* Curiosity label */}
            <div className="absolute bottom-[8%] left-[0%] z-20 rounded-full border border-[#061A40]/10 bg-white/90 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#061A40]/50 shadow-lg backdrop-blur-md">
              Curiosity → Creation
            </div>
          </div>
        </div>

        {/* ================================================
            BOTTOM
        ================================================= */}
        <div className="mt-10 flex items-center justify-between border-t border-[#061A40]/10 pt-6">
          <p className="hidden max-w-md text-xs leading-5 text-[#061A40]/35 sm:block">
            Learn something new. Build something meaningful. Find people who
            want to build with you.
          </p>

          <div className="ml-auto flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#0B5CAB]">
            <span className="h-2 w-2 rounded-full bg-[#00A1E0]" />

            Community • Collaboration • Growth
          </div>
        </div>
      </div>
    </section>
  );
}
