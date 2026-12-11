"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { DetailText, Project, ProjectDetails as Details } from "@/types/resume";

// Headings for each part of the write-up, in the order they appear.
const PARTS: { key: Exclude<keyof Details, "summary">; heading: string }[] = [
  { key: "background", heading: "Background" },
  { key: "role", heading: "My role" },
  { key: "how_it_works", heading: "How it works" },
  { key: "challenge", heading: "Challenge" },
  { key: "result", heading: "Result" },
  { key: "learned", heading: "What I learned" },
];

// A section is a paragraph, or a bulleted list when given as an array.
function Body({ text }: { text: DetailText }) {
  if (Array.isArray(text)) {
    return (
      <ul className="bullets">
        {text.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    );
  }
  return <p>{text}</p>;
}

type Props = {
  project: Project | null; // the project to show, or null when closed
  onClose: () => void;
};

export default function ProjectDetails({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shot, setShot] = useState(0); // which gallery picture is shown

  // Pictures for the top of the window: the gallery, or just the project's main image.
  const pictures = project?.gallery?.length
    ? project.gallery
    : project
      ? [{ src: project.image, caption: "" }]
      : [];
  const current = pictures[Math.min(shot, pictures.length - 1)];

  // Open or close the browser's built-in dialog when the chosen project changes.
  // showModal() handles Esc to close, keeps keyboard focus inside, and dims the page.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      setShot(0); // always start at the first picture
      dialog.showModal();
    }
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

          <figure className="dialog-gallery">
            <a href={current.src} target="_blank" rel="noopener noreferrer" title="Open full size">
              <Image className="dialog-image" src={current.src} alt={current.caption || project.title} width={1600} height={955} />
            </a>
            {current.caption && <figcaption>{current.caption}</figcaption>}
            {pictures.length > 1 && (
              <div className="dialog-thumbs" role="group" aria-label="Screenshots">
                {pictures.map((pic, i) => (
                  <button
                    key={pic.src}
                    className={pic === current ? "active" : undefined}
                    onClick={() => setShot(i)}
                    aria-label={`Screenshot ${i + 1} of ${pictures.length}`}
                    aria-pressed={pic === current}
                  >
                    <Image src={pic.src} alt="" width={160} height={96} />
                  </button>
                ))}
              </div>
            )}
          </figure>

          <div className="dialog-text">
            <h3 id="project-dialog-title">{project.title}</h3>
            <ul className="tags small">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            {project.details?.summary && <p className="dialog-summary">{project.details.summary}</p>}

            {PARTS.map(({ key, heading }) => {
              const text = project.details?.[key];
              return text && text.length > 0 ? (
                <section key={key}>
                  <h4>{heading}</h4>
                  <Body text={text} />
                </section>
              ) : null;
            })}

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
