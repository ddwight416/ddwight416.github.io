import Image from "next/image";
import type { Project } from "@/types/resume";

type Props = {
  project: Project;
  onReadMore?: () => void; // shows the "Read more" button when given
};

export default function ProjectItem({ project, onReadMore }: Props) {
  const { title, image, tech, descr, demo } = project;

  return (
    <article className="ProjectItem">
      <div>
        <Image src={image} alt={title} width={400} height={300} />
        <div className="project-text">
          <h3>{demo ? <a href={demo} target="_blank" rel="noopener noreferrer">{title} ↗</a> : title}</h3>
          <ul className="tags small">
            {tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <ul className="bullets">
            {descr.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {onReadMore && (
            <button className="read-more" onClick={onReadMore} aria-haspopup="dialog">
              Read more <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
