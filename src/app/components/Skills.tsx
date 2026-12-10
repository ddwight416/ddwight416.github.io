import Image from "next/image";

// Icon for each skill name in resume.json. A skill without an entry shows as text only.
const skillIcons: Record<string, string> = {
  HTML: "/images/HTML.png",
  CSS: "/images/icons/css.png",
  JavaScript: "/images/JS.png",
  React: "/images/icons/react.png",
  Java: "/images/icons/java.png",
  C: "/images/C-logo.png",
  "C++": "/images/Cplus.png",
  Nodejs: "/images/Nodejs.png",
};

export default function Skills({ skills }: { skills: string[] }) {
  return (
    <ul className="skills">
      {skills.map((s) => {
        const icon = skillIcons[s];
        return (
          <li key={s}>
            {icon && <Image src={icon} alt="" width={22} height={22} />}
            <span>{s}</span>
          </li>
        );
      })}
    </ul>
  );
}
