interface CaseStudySectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function CaseStudySection({
  title,
  children,
  className = "",
}: CaseStudySectionProps) {
  return (
    <section className={`py-16 border-t border-[#2A2A2A] ${className}`}>
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(1.75rem,3vw,2.5rem)] text-[#F0EDE6] mb-8">
          {title}
        </h2>
        <div className="font-[family-name:var(--font-dm-sans)] text-base text-[#F0EDE6] leading-relaxed space-y-4">
          {children}
        </div>
      </div>
    </section>
  );
}
