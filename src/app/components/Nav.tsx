"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Sections of the home page, in order. Each id matches a <Section title="..."> on the page.
const SECTIONS = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
];

type NavProps = {
  context: "home" | "contact";
};

export default function Nav({ context }: NavProps) {
  const isHome = context === "home";
  const [active, setActive] = useState(isHome ? "about" : "contact");

  // On the home page, highlight the section you're reading: the last one whose heading
  // has scrolled past 40% of the screen height, or the last section at the bottom of the page.
  useEffect(() => {
    if (!isHome) return;
    const update = () => {
      let current = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = SECTIONS[SECTIONS.length - 1].id;
      if (window.scrollY < 40) current = SECTIONS[0].id; // not scrolled yet
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  return (
    <nav className="nav" aria-label="Main">
      <ul>
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            {/* On the home page, jump within the page; elsewhere, go back to the home page section */}
            <Link
              href={isHome ? `#${id}` : `/#${id}`}
              className={active === id ? "active" : undefined}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/contact"
            className={active === "contact" ? "active" : undefined}
            aria-current={active === "contact" ? "page" : undefined}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
