import Image from "next/image";
import type { Contact } from "@/types/resume";

type HeaderProps = {
  name: string;
  headshot: string;
  tagline: string;
} & Contact;

export default function Header({ name, headshot, tagline, email, linkedin, github }: HeaderProps) {
  return (
    <header className="header">
      <Image src={headshot} alt={name} width={240} height={240} priority />
      <h1>{name}</h1>
      <p className="tagline">{tagline}</p>
      <ul className="social">
        <li><a href={`mailto:${email}`}>Email</a></li>
        <li><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        <li><a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
      </ul>
    </header>
  );
}
