

export default function Skills({skills} : {skills: string[]}) {
  return (
    <ul>
      {skills.map((s) => (
          <li key={s}>{s}</li>
        )
      )}
    </ul>
  );
}
