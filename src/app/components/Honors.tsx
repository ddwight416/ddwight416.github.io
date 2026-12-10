import type { Honor } from "@/types/resume";

export default function Honors({ honors }: { honors: Honor[] }) {
  return (
    <>
      {honors.map(({ honor, date }) => (
        <div className="item" key={honor}>
          <span className="item-date">{date}</span>
          <div>
            <h3>{honor}</h3>
          </div>
        </div>
      ))}
    </>
  );
}
