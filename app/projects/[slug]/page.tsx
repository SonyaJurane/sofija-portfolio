import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getProjectBySlug, getAdjacentProjects, projects } from "@/data/projects";
import CaseStudySection from "@/components/CaseStudySection";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Sofija Jurane`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article className="bg-[#141414] min-h-screen">
      {/* Hero area */}
      <div className="pt-32 pb-16 px-6 border-b border-[#2A2A2A]">
        <div className="max-w-4xl mx-auto">
          <h1
            className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] leading-tight mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            {project.title}
          </h1>
          <p className="font-[family-name:var(--font-dm-sans)] text-base text-[#888880] mb-8">
            {project.description}
          </p>

          {/* Metadata strip */}
          <div className="flex flex-wrap gap-6 mb-10">
            <div>
              <span className="font-[family-name:var(--font-dm-sans)] text-[10px] uppercase tracking-widest text-[#888880] block mb-1">
                Role
              </span>
              <span className="font-[family-name:var(--font-dm-sans)] text-sm text-[#F0EDE6]">
                [PLACEHOLDER]
              </span>
            </div>
            <div>
              <span className="font-[family-name:var(--font-dm-sans)] text-[10px] uppercase tracking-widest text-[#888880] block mb-1">
                Timeline
              </span>
              <span className="font-[family-name:var(--font-dm-sans)] text-sm text-[#F0EDE6]">
                {project.dateRange}
              </span>
            </div>
            <div>
              <span className="font-[family-name:var(--font-dm-sans)] text-[10px] uppercase tracking-widest text-[#888880] block mb-1">
                Type
              </span>
              <span className="font-[family-name:var(--font-dm-sans)] text-xs text-[#2D6A4F] bg-[#2D6A4F]/15 px-2 py-0.5">
                {project.type}
              </span>
            </div>
            <div>
              <span className="font-[family-name:var(--font-dm-sans)] text-[10px] uppercase tracking-widest text-[#888880] block mb-1">
                Tools
              </span>
              <span className="font-[family-name:var(--font-dm-sans)] text-sm text-[#F0EDE6]">
                [PLACEHOLDER]
              </span>
            </div>
          </div>

          {/* Hero image placeholder */}
          <div className="w-full aspect-video bg-[#1C1C1C] border border-[#2A2A2A] flex items-center justify-center mb-10">
            <span className="font-[family-name:var(--font-dm-sans)] text-xs text-[#888880] uppercase tracking-widest">
              [IMAGE — hero image or prototype embed]
            </span>
          </div>

          {/* Key outcome callout */}
          <div className="border-l-4 border-[#FFD742] pl-6 py-2">
            <p className="font-[family-name:var(--font-dm-sans)] text-base font-semibold text-[#F0EDE6]">
              [PLACEHOLDER — e.g. &ldquo;Redesigned onboarding flow reduced
              drop-off by 40%&rdquo;]
            </p>
          </div>
        </div>
      </div>

      {/* Case study sections */}
      <div className="max-w-4xl mx-auto">
        <CaseStudySection title="Overview">
          <p>[PLACEHOLDER — 2–3 paragraphs: what was the project, why it happened, what was your contribution.]</p>
        </CaseStudySection>

        <CaseStudySection title="Problem Statement">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Problem", "Impact", "Goals"].map((label) => (
              <div key={label}>
                <h3 className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mb-3">
                  {label}
                </h3>
                <p className="text-[#888880]">[PLACEHOLDER]</p>
              </div>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection title="Research">
          <div className="mb-6">
            <span className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] block mb-3">
              Methods
            </span>
            <div className="flex flex-wrap gap-2">
              {["[Method 1]", "[Method 2]", "[Method 3]"].map((m) => (
                <span
                  key={m}
                  className="text-xs border border-[#2A2A2A] px-3 py-1.5 text-[#888880]"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
          <p>[PLACEHOLDER — key findings, persona snapshot, journey map.]</p>
          <div className="mt-6 w-full aspect-video bg-[#1C1C1C] border border-[#2A2A2A] flex items-center justify-center">
            <span className="text-xs text-[#888880] uppercase tracking-widest">
              [IMAGE — persona or journey map]
            </span>
          </div>
        </CaseStudySection>

        <CaseStudySection title="Ideation">
          <p>[PLACEHOLDER — brainstorming approach and wireframes.]</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="aspect-video bg-[#1C1C1C] border border-[#2A2A2A] flex items-center justify-center"
              >
                <span className="text-xs text-[#888880] uppercase tracking-widest">
                  [WIREFRAME {i}]
                </span>
              </div>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection title="Design">
          <p>[PLACEHOLDER — low-fi to high-fi progression, iteration notes.]</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-video bg-[#1C1C1C] border border-[#2A2A2A] flex items-center justify-center"
              >
                <span className="text-xs text-[#888880] uppercase tracking-widest">
                  [SCREEN {i}]
                </span>
              </div>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection title="Testing">
          <p>[PLACEHOLDER — usability testing method, key findings, iterations.]</p>
        </CaseStudySection>

        <CaseStudySection title="Results">
          <div className="mb-8">
            <span
              className="font-[family-name:var(--font-instrument-serif)] text-[#FFD742]"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
            >
              [00%]
            </span>
            <p className="font-[family-name:var(--font-dm-sans)] text-sm text-[#888880] mt-1">
              [Metric label placeholder]
            </p>
          </div>
          <p>[PLACEHOLDER — outcomes and user feedback.]</p>
        </CaseStudySection>

        <CaseStudySection title="Reflection">
          <p>[PLACEHOLDER — lessons learned and what you would do differently.]</p>
        </CaseStudySection>
      </div>

      {/* Bottom navigation */}
      <div className="border-t border-[#2A2A2A] mt-8">
        <div className="max-w-4xl mx-auto px-6 py-10 flex justify-between items-center">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] hover:text-[#FFD742] transition-colors"
            >
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] hover:text-[#FFD742] transition-colors"
            >
              {next.title} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </article>
  );
}
