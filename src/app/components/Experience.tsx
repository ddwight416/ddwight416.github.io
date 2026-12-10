import { Fragment } from "react";
import Link from "next/link";
import type { ExperienceItem } from "@/types/resume";

export default function Experience({ experience }: { experience: ExperienceItem[] }) {
  return (
    <dl className="experience">
      {experience.map(({ position, date, link }) => (
        <Fragment key={position}>
          <dt>
            <h4>{link ? <Link href={link}>{position}</Link> : position}</h4>
          </dt>
          <dd>{date}</dd>
        </Fragment>
      ))}
    </dl>
  );
}