"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { Project } from "@/types/resume";
import ProjectItem from "./ProjectItem";

const SWIPE_DISTANCE = 50; // px a finger must move to count as a swipe

export default function Projects({ project }: { project: Project[] }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = project.length;

  // Wrap around: past the last project goes to the first, and back again.
  const goTo = (i: number) => setIndex((i + count) % count);
  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const distance = e.changedTouches[0].clientX - touchStartX.current;
    if (distance > SWIPE_DISTANCE) prev();
    if (distance < -SWIPE_DISTANCE) next();
    touchStartX.current = null;
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <button className="carousel-arrow carousel-prev" onClick={prev} aria-label="Previous project">
        ‹
      </button>

      <div className="carousel-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {project.map((p, i) => (
            <div
              className="carousel-slide"
              key={p.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${p.title}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <ProjectItem project={p} />
            </div>
          ))}
        </div>
      </div>

      <button className="carousel-arrow carousel-next" onClick={next} aria-label="Next project">
        ›
      </button>

      <div className="carousel-dots">
        {project.map((p, i) => (
          <button
            key={p.title}
            className={i === index ? "carousel-dot active" : "carousel-dot"}
            onClick={() => goTo(i)}
            aria-label={`Show ${p.title}`}
            aria-current={i === index}
          />
        ))}
        <span className="carousel-count" aria-live="polite">
          {index + 1} / {count}
        </span>
      </div>
    </div>
  );
}
