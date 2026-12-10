

export default function Skills({skills} : {skills: string[]}) {
  return (
    <ul className="skills">
      {skills.map((s) => (
          <li key={s}>{s}</li>
        )
      )}
    </ul>
  );
}
