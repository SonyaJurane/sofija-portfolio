import Link from "next/link";
import Image from "next/image";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FFD742] transition-all duration-300"
    >
      {/* Cover image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#2A2A2A]">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-[family-name:var(--font-dm-sans)] text-xs text-[#888880] uppercase tracking-widest">
              [IMAGE]
            </span>
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-[family-name:var(--font-dm-sans)] text-xs text-[#FFD742]">
            {project.dateRange}
          </span>
          <span className="font-[family-name:var(--font-dm-sans)] text-xs text-[#2D6A4F] bg-[#2D6A4F]/15 px-2 py-0.5 rounded-sm">
            {project.type}
          </span>
        </div>
        <h3 className="font-[family-name:var(--font-dm-sans)] text-lg font-semibold text-[#F0EDE6] mb-2 group-hover:text-[#FFD742] transition-colors">
          {project.title}
        </h3>
        <p className="font-[family-name:var(--font-dm-sans)] text-sm text-[#888880] leading-relaxed">
          {project.description}
        </p>
      </div>
    </Link>
  );
}
