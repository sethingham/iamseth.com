import type { Project } from "@sethingham/api-sdk";
import { apiClient } from "@/lib/api";
import ProjectsGrid from "./ProjectsGrid";

export default async function Projects() {
  let projects: Project[];
  try {
    const response = await apiClient.projects.list({ include: ["technologies"] });
    projects = response.data;
  } catch {
    projects = [];
  }

  if (projects.length === 0) {
    return (
      <section id="projects" className="border-t border-foreground/10">
        <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
          <h2 className="text-2xl font-bold tracking-tight mb-2">Projects</h2>
          <p className="text-foreground/40">No projects to display right now.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="border-t border-foreground/10">
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <h2 className="text-2xl font-bold tracking-tight mb-10">Projects</h2>
        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
