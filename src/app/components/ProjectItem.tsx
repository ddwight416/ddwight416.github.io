import Image from "next/image";
import type { Project } from "@/types/resume";

export default function ProjectItem({ project } : {project : Project}) {

    const {title, image} = project
    return(
        <article className="ProjectItem">
            <div>
            <Image src={image} alt={title} width={400} height = {250}/>
            <h3>{title}</h3>
            <ul>
            {project.descr.map((d: string) => (
                <li key={d}>{d}</li>
            ))}
            </ul>
            </div>
        </article>
        
        
    );
}