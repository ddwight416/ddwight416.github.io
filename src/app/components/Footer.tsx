"use client";

import Link from "next/link";

export default function Footer({ name, linkedin }: { name: string; linkedin: string }) {
  
  return (
    <footer className="footer">
      <Link href="/contact">{name}</Link>
      <Link href={linkedin}>LinkedIn</Link>
    </footer>
  );
}