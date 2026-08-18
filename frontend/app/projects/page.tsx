import { getProjects } from "@/lib/api";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/types/project";

export default async function ProjectsPage() {
  const projects: Project[] = await getProjects();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-white">Projects</h1>
      <p className="mt-2 text-gray-400">A selection of AI systems and backend applications I have built.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
