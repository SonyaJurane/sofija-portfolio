import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
        {/* Background image */}
        <Image
          src="/images/hero-mountains.png"
          alt="Mountain valley landscape"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 w-full">
          <h1
            className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] leading-tight mb-8"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            I&apos;m Sofija Jurane,
            <br />
            a{" "}
            <em className="not-italic italic text-[#FFD742]">
              Product Designer
            </em>
            <br />
            and nature lover
          </h1>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/work-with-me"
              className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold bg-[#FFD742] text-[#141414] px-7 py-3 hover:bg-[#f0c930] transition-colors"
            >
              Work with me
            </Link>
            <a
              href="/cv.pdf"
              className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold border border-[#FFD742] text-[#FFD742] px-7 py-3 hover:bg-[#FFD742] hover:text-[#141414] transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Subtext — bottom left */}
        <div className="absolute bottom-16 left-6 md:left-10 z-10 max-w-xs">
          <p className="font-[family-name:var(--font-dm-sans)] text-xs text-[#888880] leading-relaxed">
            From moving to Canada alone at 16 to now
            <br />
            settling down in Italy, I bring my unique
            <br />
            experience to all the work I do
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="font-[family-name:var(--font-dm-sans)] text-[10px] uppercase tracking-widest text-[#888880]">
            Scroll
          </span>
          <svg
            width="16"
            height="24"
            viewBox="0 0 16 24"
            fill="none"
            className="animate-bounce text-[#888880]"
          >
            <path
              d="M8 0v20M1 14l7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* Selected Works */}
      <section className="bg-[#141414] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2
            className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] text-center mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Selected Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
