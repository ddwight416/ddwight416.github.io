import type { Education } from "@/types/resume";

export default function EducationList({ education }: { education: Education }) {
  const { school, location, degree, gpa, graduation_date, coursework } = education;

  return (
    <div className="item">
      <span className="item-date">{graduation_date}</span>
      <div>
        <h3>{school}</h3>
        <p className="item-org">{degree} · {location}</p>
        <p className="item-org">GPA {gpa}</p>
        <h4 className="subhead">Relevant coursework</h4>
        <ul className="tags">
          {coursework.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
