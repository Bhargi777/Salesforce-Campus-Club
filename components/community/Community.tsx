import Image from "next/image";

const characters = [
  {
    name: "Astro",
    image: "/images/Astro.webp",
    cos: 0,
    sin: -1,
  },
  {
    name: "Codey",
    image: "/images/Codey.webp",
    cos: 0.951,
    sin: -0.309,
  },
  {
    name: "Einstein",
    image: "/images/Einstein.webp",
    cos: 0.588,
    sin: 0.809,
  },
  {
    name: "Ruth",
    image: "/images/Ruth.webp",
    cos: -0.588,
    sin: 0.809,
  },
  {
    name: "Appy",
    image: "/images/Appy.webp",
    cos: -0.951,
    sin: -0.309,
  },
];

export default function Community() {
  return (
    <section
      id="community"
      className="relative overflow-hidden bg-[#F4FAFF] text-[#061A40]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00A1E0]/10 blur-[150px]" />

      {/* Decorative grid */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          opacity-[0.3]
          [background-image:linear-gradient(rgba(6,26,64,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,26,64,0.05)_1px,transparent_1px)]
          [background-size:80px_80px]
        "
      />

      <div className="relative mx-auto max-w-[1600px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-36">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex items-end justify-between">

          <div>

            <h2
                className="max-w-full overflow-visible pb-4 text-[13vw] font-black leading-[0.9] tracking-[-0.06em] sm:text-[14vw] md:text-[12vw] lg:text-[9vw]">
                THE
                <br />

                <span className="inline-block max-w-full bg-gradient-to-r from-[#0B5CAB] via-[#00A1E0] to-[#8B5CF6] bg-clip-text pb-3 pr-4 text-transparent">
                    COMMUNITY.
                </span>
            </h2>

          </div>

        </div>


        {/* =================================================
            CHARACTER SPACE
        ================================================= */}

        <div className="relative mt-12 min-h-[500px] [--orbit:220px] sm:min-h-[660px] md:min-h-[760px] md:[--orbit:260px] lg:min-h-[840px] lg:[--orbit:300px]">

          {/* Central circle */}

          <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0B5CAB]/10 bg-white/60 shadow-[0_30px_100px_rgba(3,45,96,0.08)] backdrop-blur-sm sm:h-[300px] sm:w-[300px] md:h-[340px] md:w-[340px] lg:h-[390px] lg:w-[390px]" />

          <div className="absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00A1E0]/10 sm:h-[230px] sm:w-[230px] md:h-[260px] md:w-[260px] lg:h-[300px] lg:w-[300px]" />


          {/* Central text */}

          <div className="absolute left-1/2 top-1/2 z-20 w-[250px] -translate-x-1/2 -translate-y-1/2 text-center sm:w-[330px]">

            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#0B5CAB]">
              One community
            </p>

            <h3 className="mt-4 text-3xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
              DIFFERENT
              <br />
              IDEAS.
              <br />
              <span className="text-[#0B5CAB]">
                ONE
              </span>{" "}
              COMMUNITY.
            </h3>

          </div>


          {/* Characters */}

          {characters.map((character) => (
            <div
              key={character.name}
              style={{
                transform: `translate(calc(-50% + ${character.cos} * var(--orbit)), calc(-50% + ${character.sin} * var(--orbit)))`,
              }}
              className="absolute left-1/2 top-1/2 z-10 hidden sm:block"
            >

              <div className="group relative">

                <Image
                  src={character.image}
                  alt={character.name}
                  width={300}
                  height={300}
                  className="
                    h-32
                    w-32
                    object-contain
                    drop-shadow-[0_20px_25px_rgba(3,45,96,0.15)]
                    transition-all
                    duration-700
                    group-hover:-translate-y-4
                    group-hover:scale-105
                    md:h-40
                    md:w-40
                    lg:h-48
                    lg:w-48
                  "
                />

                {/* Name */}

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-full border border-[#061A40]/10 bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#061A40]/50 opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {character.name}
                </div>

              </div>

            </div>
          ))}


          {/* Mobile character row */}

          <div className="absolute bottom-0 left-1/2 flex w-full -translate-x-1/2 justify-center sm:hidden">

            <div className="flex items-end gap-1">

              {characters.map((character) => (
                <Image
                  key={character.name}
                  src={character.image}
                  alt={character.name}
                  width={120}
                  height={120}
                  className="h-20 w-20 object-contain"
                />
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
