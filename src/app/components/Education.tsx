import type { Education } from "@/types/resume";

type EducationListProps = {education : Education};

export default function EducationList({education} :EducationListProps) {

  const {school, gpa, degree, graduation_date} = education;

  return (
    <div className = "education">
      <h3>{school}</h3>
      <p>GPA: {gpa}</p>
      <p>{degree}</p>
      <p>Graduation date: {graduation_date}</p>
    </div>
  );
}


