
import { ArrowRight } from "lucide-react";

export default function JoinAgentblazer() {
  return (
    <section
      id="join"
      className="relative overflow-hidden bg-[#0B5CAB] px-6 py-24 sm:px-10 md:py-28 lg:px-16"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
        }}
      />

      {/* Glows */}
      <div className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#00A1E0] opacity-30 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-[#8B5CF6] opacity-30 blur-[140px]" />

      {/* Content */}
      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <p className="mb-5 text-sm font-semibold tracking-[0.3em] text-white/70">
          SALESFORCE CAMPUS CLUB
        </p>

        <h2 className="max-w-5xl text-[clamp(3.5rem,9vw,8.5rem)] font-black leading-[0.9] tracking-[-0.06em] text-white">
          READY TO
          <br />
          <span className="bg-gradient-to-r from-white via-[#69D7FF] to-[#C4B5FD] bg-clip-text pb-2 pr-3 text-transparent">
            BUILD?
          </span>
        </h2>

        <p className="mt-8 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
          Learn together. Build real projects. Compete, connect and grow
          with the Salesforce Campus Club community.
        </p>

        <a
          href="https://forms.cloud.microsoft/r/uayWukJAGZ"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold tracking-wide text-[#061A40] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          JOIN SALESFORCE CAMPUS CLUB
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
