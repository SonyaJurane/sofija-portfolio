import Link from "next/link";

export default function CTAStrip() {
  return (
    <section className="bg-[#FFD742] py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <h2 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(2rem,4vw,3rem)] text-[#141414] leading-tight">
          Want to work together?
        </h2>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/work-with-me"
            className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold bg-[#141414] text-[#FFD742] px-6 py-3 hover:bg-[#1C1C1C] transition-colors"
          >
            Work with me
          </Link>
          <a
            href="/cv.pdf"
            className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold border border-[#141414] text-[#141414] px-6 py-3 hover:bg-[#141414] hover:text-[#FFD742] transition-colors"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
