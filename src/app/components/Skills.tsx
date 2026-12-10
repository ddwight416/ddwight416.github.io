import Image from "next/image";
import type { SkillGroup } from "@/types/resume";

// Icon for each skill name in resume.json. A skill without an entry shows as text only.
const skillIcons: Record<string, string> = {
  HTML: "/images/HTML.png",
  CSS: "/images/icons/css.png",
  JavaScript: "/images/JS.png",
  React: "/images/icons/react.png",
  Java: "/images/icons/java.png",
  C: "/images/C-logo.png",
  "C++": "/images/Cplus.png",
  "Node.js": "/images/Nodejs.png",
};

export default function Skills({ skills }: { skills: SkillGroup[] }) {
  return (
    <>
      {skills.map(({ category, items }) => (
        <div className="item" key={category}>
          <span className="item-date">{category}</span>
          <ul className="skills">
            {items.map((s) => {
              const icon = skillIcons[s];
              return (
                <li key={s}>
                  {icon && <Image src={icon} alt="" width={22} height={22} />}
                  <span>{s}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}
