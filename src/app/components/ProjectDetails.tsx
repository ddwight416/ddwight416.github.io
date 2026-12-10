"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Project, ProjectDetails as Details } from "@/types/resume";

// Headings for each part of the write-up, in the order they appear.
const PARTS: { key: keyof Details; heading: string }[] = [
  { key: "role", heading: "My role" },
  { key: "how_it_works", heading: "How it works" },
  { key: "challenge", heading: "Challenge" },
  { key: "result", heading: "Result" },
];

type Props = {
  project: Project | null; // the project to show, or null when closed
  onClose: () => void;
};

export default function ProjectDetails({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open or close the browser's built-in dialog when the chosen project changes.
  // showModal() handles Esc to close, keeps keyboard focus inside, and dims the page.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      // A click on the dimmed area outside the box lands on the dialog itself: close it.
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      {project && (
        <div className="dialog-body">
          <button className="dialog-close" onClick={close} aria-label="Close">
            ×
          </button>

          <Image className="dialog-image" src={project.image} alt={project.title} width={800} height={450} />

          <div className="dialog-text">
            <h3 id="project-dialog-title">{project.title}</h3>
            <ul className="tags small">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            {project.details?.summary && <p className="dialog-summary">{project.details.summary}</p>}

            {PARTS.map(({ key, heading }) =>
              project.details?.[key] ? (
                <section key={key}>
                  <h4>{heading}</h4>
                  <p>{project.details[key]}</p>
                </section>
              ) : null
            )}

            {(project.demo || project.repo) && (
              <div className="dialog-links">
                {project.demo && (
                  <a className="button" href={project.demo} target="_blank" rel="noopener noreferrer">
                    Live demo ↗
                  </a>
                )}
                {project.repo && (
                  <a className="button outline" href={project.repo} target="_blank" rel="noopener noreferrer">
                    View code ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
