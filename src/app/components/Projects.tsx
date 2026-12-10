import type { Project  } from "@/types/resume";
import ProjectItem from "./ProjectItem"


export default function Projects({project} : { project : Project[]}) {
  return (
      <div className="projects">
        {project.map((p) => (
          <ProjectItem key={p.title} project={p} />
        ))}
      </div>
  );
}

