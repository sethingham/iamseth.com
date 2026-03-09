"use client";

import Image from "next/image";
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
      {project.image && (
        <div className="relative w-full h-40">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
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
        {project.technologies && project.technologies.length > 0 && (() => {
          const all = project.technologies;
          const limit = 6;
          const shown = all.slice(0, limit);
          const remaining = all.length - shown.length;
          return (
            <div className="flex flex-wrap gap-1.5">
              {shown.map((tech) => (
                <span
                  key={tech.id}
                  className="px-2 py-0.5 text-xs rounded-full bg-foreground/10 text-foreground/60"
                >
                  {tech.name}
                </span>
              ))}
              {remaining > 0 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-foreground/10 text-foreground/40">
                  +{remaining} more
                </span>
              )}
            </div>
          );
        })()}
      </div>
    </button>
  );
}
