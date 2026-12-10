import type { ExperienceItem } from "@/types/resume";

export default function Experience({ experience }: { experience: ExperienceItem[] }) {
  return (
    <>
      {experience.map(({ position, organization, location, date, bullets, link }) => (
        <article className="item" key={`${position}-${organization}`}>
          <span className="item-date">{date}</span>
          <div>
            <h3>{position}</h3>
            <p className="item-org">
              {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer">{organization}</a>
              ) : (
                organization
              )}{" "}
              · {location}
            </p>
            <ul className="bullets">
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </>
  );
}
