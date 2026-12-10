import Image from "next/image";
import type { Project } from "@/types/resume";

export default function ProjectItem({ project }: { project: Project }) {
  const { title, image, tech, descr, link } = project;

  return (
    <article className="ProjectItem">
      <div>
        <Image src={image} alt={title} width={400} height={300} />
        <div className="project-text">
          <h3>{link ? <a href={link} target="_blank" rel="noopener noreferrer">{title} ↗</a> : title}</h3>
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
        </div>
      </div>
    </article>
  );
}
