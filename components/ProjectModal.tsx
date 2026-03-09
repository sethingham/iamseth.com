"use client";

import { useEffect } from "react";
import ReactDOM from "react-dom";
import Image from "next/image";
import type { Project } from "@sethingham/api-sdk";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-background border border-foreground/10 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {project.image && (
          <div className="relative w-full h-52">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover rounded-t-2xl"
            />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2 className="text-xl font-bold tracking-tight">{project.title}</h2>
            <button
              onClick={onClose}
              className="shrink-0 text-foreground/40 hover:text-foreground transition-colors text-xl leading-none mt-0.5"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          {project.description ? (
            <p className="text-foreground/70 leading-relaxed text-sm mb-5">
              {project.description}
            </p>
          ) : project.excerpt ? (
            <p className="text-foreground/70 leading-relaxed text-sm mb-5">
              {project.excerpt}
            </p>
          ) : null}

          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.technologies.map((tech) => (
                <span
                  key={tech.id}
                  className="px-2.5 py-1 text-xs rounded-full bg-foreground/10 text-foreground/60"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          )}

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
            >
              View project
              <span className="opacity-40">→</span>
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
