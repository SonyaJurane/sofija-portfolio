export default function Footer() {
  return (
    <footer className="bg-[#2D6A4F] px-6 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading row */}
        <h2
          className="font-[family-name:var(--font-instrument-serif)] text-[#141414] leading-none mb-8"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          get in touch with me
        </h2>

        {/* Links row */}
        <div className="flex justify-between items-center border-t border-[#141414]/20 pt-6 pb-10">
          <a
            href="mailto:sofijajurane@gmail.com"
            className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold text-[#141414] hover:opacity-60 transition-opacity flex items-center gap-1"
          >
            Email ↗
          </a>
          <a
            href="https://www.linkedin.com/in/sofijajurane/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold text-[#141414] hover:opacity-60 transition-opacity flex items-center gap-1"
          >
            LinkedIn ↗
          </a>
        </div>

        {/* Bottom credit */}
        <div className="text-center">
          <p className="font-[family-name:var(--font-dm-sans)] text-xs text-[#141414]/70 leading-relaxed">
            this website was custom made with Claude Code
            <br />
            © 2026 Sofija Jurane
          </p>
        </div>
      </div>
    </footer>
  );
}
