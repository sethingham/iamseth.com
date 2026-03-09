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

  return (
    <section id="projects" className="border-t border-foreground/10">
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <h2 className="text-2xl font-bold tracking-tight mb-10">I Build Things</h2>
        {projects.length === 0 ? (
          <p className="text-foreground/40">Oops. The API must be down. Go check it on GitHub: <a href="https://github.com/sethingham/api">https://github.com/sethingham/api</a></p>
        ) : (
          <ProjectsGrid projects={projects.slice(0, 6)} />
        )}
      </div>
    </section>
  );
}
