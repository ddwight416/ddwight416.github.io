export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
  // The id lets the sidebar menu link to this section, e.g. "Experience" -> #experience
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
