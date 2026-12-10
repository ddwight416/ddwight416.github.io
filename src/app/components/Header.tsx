import Image from "next/image";
import type { Contact } from "@/types/resume";
import Link from "next/link";

type imageProps = {
  name: string;
  headshot: string;
  tagline: string;
} & Contact;

export default function Header({tagline, headshot, name, address, phone, email}: imageProps) {

  return (
    
    <header className="header">
      <Image src={headshot} alt={name} width={400} height={250} />
      <h1>{name}</h1>
      <p className="tagline">{tagline}</p>
      <div className="contact">    
        <p>address: {address}</p>
        <p>phone: {phone}</p>
        <p><Link href={`mailto:${email}`}>{email}</Link></p>
      </div>
      </header>
  );
}
