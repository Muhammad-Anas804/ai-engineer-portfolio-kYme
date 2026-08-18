import Link from "next/link";
import type { Project } from "@/types/project";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={"/projects/" + project.slug} className="block rounded-xl border border-gray-800 bg-gray-950 p-6 transition hover:border-gray-600">
      <h3 className="text-xl font-semibold text-white">{project.title}</h3>
      <p className="mt-2 text-sm text-gray-400">{project.short_description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.slice(0, 5).map((tech) => (
          <span key={tech} className="rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-300">
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}
