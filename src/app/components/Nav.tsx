"use client";

import Link from "next/link";

type NavProps = {
  name: string;
    context: "home" | "contact"
}

/* pass a prop to indicate whether to render the link to Contact or About */
export default function Nav( {name, context}: NavProps) {

    const isHome = context === "home";

    return (
      <nav className="nav">
      {isHome ? (
        <Link href="/contact">Contact {name}</Link>
      ) : (
        <Link href="/">About {name}</Link>
      )}
    </nav>
    );
}
