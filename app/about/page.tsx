import type { Metadata } from "next";
import CTAStrip from "@/components/CTAStrip";

export const metadata: Metadata = {
  title: "About — Sofija Jurane",
  description:
    "Learn about Sofija Jurane, UX & Product Designer based in Northern Italy.",
};

export default function About() {
  return (
    <>
      {/* Section 1 — Value Proposition */}
      <section className="bg-[#141414] pt-40 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h1
            className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] leading-tight mb-8"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            [PLACEHOLDER — headline to be added]
          </h1>
          <p className="font-[family-name:var(--font-dm-sans)] text-base text-[#888880] leading-relaxed max-w-xl">
            [PLACEHOLDER — value proposition to be added. Max 3 sentences.]
          </p>
        </div>
      </section>

      {/* Section 2 — Background */}
      <section className="bg-[#141414] py-24 px-6 border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2
              className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] mb-6"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              Background
            </h2>
            <p className="font-[family-name:var(--font-dm-sans)] text-base text-[#888880] leading-relaxed">
              [PLACEHOLDER — background copy to be added. CS degree → HCI
              Master&apos;s → design career arc.]
            </p>
          </div>
          {/* Decorative timeline element */}
          <div className="flex flex-col gap-4 border-l border-[#2A2A2A] pl-8">
            {[
              { year: "2019", place: "Canada — CS Degree" },
              { year: "2022", place: "Master's — HCI" },
              { year: "2024", place: "Italy — UX Design" },
            ].map(({ year, place }) => (
              <div key={year} className="flex items-baseline gap-4">
                <span className="font-[family-name:var(--font-instrument-serif)] text-[#FFD742] text-2xl">
                  {year}
                </span>
                <span className="font-[family-name:var(--font-dm-sans)] text-sm text-[#888880]">
                  {place}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — How I Work */}
      <section className="bg-[#141414] py-24 px-6 border-t border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto">
          <h2
            className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] mb-6"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
          >
            How I Work
          </h2>
          <p className="font-[family-name:var(--font-dm-sans)] text-base text-[#888880] leading-relaxed">
            [PLACEHOLDER — working style copy to be added. Confident and
            direct, no buzzwords. Max 3–4 sentences.]
          </p>
        </div>
      </section>

      {/* Section 4 — Beyond the Screen */}
      <section className="bg-[#141414] py-24 px-6 border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2
              className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] mb-6"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              Beyond the Screen
            </h2>
            <p className="font-[family-name:var(--font-dm-sans)] text-base text-[#888880] leading-relaxed">
              [PLACEHOLDER — personal interests copy to be added. Running,
              hiking, the outdoors, Northern Italy.]
            </p>
          </div>
          {/* Optional outdoor photo slot */}
          <div className="aspect-[4/3] bg-[#1C1C1C] border border-[#2A2A2A] flex items-center justify-center">
            <span className="font-[family-name:var(--font-dm-sans)] text-xs text-[#888880] uppercase tracking-widest">
              [IMAGE — optional outdoor photo]
            </span>
          </div>
        </div>
      </section>

      {/* Section 5 — Skills & Tools */}
      <section className="bg-[#141414] py-24 px-6 border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto">
          <h2
            className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] mb-12"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
          >
            Skills & Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Skills */}
            <div>
              <h3 className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mb-4">
                Capabilities
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "UX Research",
                  "Interaction Design",
                  "Prototyping",
                  "Developer Handoff",
                  "Stakeholder Presentation",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="font-[family-name:var(--font-dm-sans)] text-sm text-[#F0EDE6] border border-[#2A2A2A] px-3 py-1.5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h3 className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mb-4">
                Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Figma", "Maze", "Miro", "Zeplin"].map((tool) => (
                  <span
                    key={tool}
                    className="font-[family-name:var(--font-dm-sans)] text-sm text-[#F0EDE6] border border-[#2A2A2A] px-3 py-1.5"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <h3 className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mt-8 mb-4">
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Russian",
                  "English",
                  "Italian",
                  "Latvian",
                  "French (conversational)",
                ].map((lang) => (
                  <span
                    key={lang}
                    className="font-[family-name:var(--font-dm-sans)] text-sm text-[#2D6A4F] bg-[#2D6A4F]/15 px-3 py-1.5"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — CTA Strip */}
      <CTAStrip />
    </>
  );
}
