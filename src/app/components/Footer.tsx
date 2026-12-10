export default function Footer({ name, linkedin, github }: { name: string; linkedin: string; github: string }) {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {name}</span>
      <span className="footer-links">
        <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </span>
    </footer>
  );
}
