export default function Footer() {
  return (
    <footer className="border-t border-[#2A2A2A] bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <h2
              className="font-[family-name:var(--font-instrument-serif)] text-[clamp(2.5rem,5vw,4rem)] text-[#F0EDE6] leading-none mb-6"
            >
              Get in touch with me
            </h2>
            <div className="flex flex-wrap gap-6">
              <a
                href="mailto:sofijajurane@gmail.com"
                className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold text-[#F0EDE6] hover:text-[#FFD742] transition-colors flex items-center gap-2"
              >
                Email →
              </a>
              <a
                href="https://www.linkedin.com/in/sofijajurane/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold text-[#F0EDE6] hover:text-[#FFD742] transition-colors flex items-center gap-2"
              >
                LinkedIn →
              </a>
            </div>
          </div>
          <p className="font-[family-name:var(--font-dm-sans)] text-xs text-[#888880]">
            © 2025 Sofija Jurane
          </p>
        </div>
      </div>
    </footer>
  );
}
