"use client";

import type { Project } from "@sethingham/api-sdk";

interface Props {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="group text-left w-full bg-foreground/5 hover:bg-foreground/10 border border-foreground/10 rounded-xl overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-lg cursor-pointer"
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-40 object-cover"
        />
      ) : (
        <div className="w-full h-40 bg-foreground/10 flex items-center justify-center">
          <span className="text-foreground/20 text-4xl">◻</span>
        </div>
      )}
      <div className="p-5">
        <h3 className="font-semibold text-base mb-1 group-hover:text-foreground transition-colors">
          {project.title}
        </h3>
        {project.excerpt && (
          <p className="text-foreground/60 text-sm leading-relaxed line-clamp-2 mb-3">
            {project.excerpt}
          </p>
        )}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech.id}
                className="px-2 py-0.5 text-xs rounded-full bg-foreground/10 text-foreground/60"
              >
                {tech.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}
