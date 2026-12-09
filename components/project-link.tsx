"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/content/projects";

const CARD_WIDTH = 360;
const OFFSET = 18;

const noopSubscribe = () => () => {};

// A project title link that shows a small preview card following the cursor.
// The card only appears for mouse users (see .project-preview in globals.css).
export function ProjectLink({ project }: { project: Project }) {
  const cardRef = useRef<HTMLSpanElement>(null);
  // The card is portaled to <body>: ancestors with entrance animations would
  // otherwise become its containing block and throw off position: fixed.
  const inBrowser = useSyncExternalStore(noopSubscribe, () => true, () => false);

  function follow(event: React.PointerEvent) {
    const card = cardRef.current;
    if (!card || event.pointerType !== "mouse") return;
    // Keep the card inside the viewport near the right and bottom edges.
    const x = Math.min(event.clientX + OFFSET, innerWidth - CARD_WIDTH - OFFSET);
    const y = Math.min(event.clientY + OFFSET, innerHeight - card.offsetHeight - OFFSET);
    card.style.translate = `${x}px ${y}px`;
  }

  function show(event: React.PointerEvent) {
    follow(event);
    if (event.pointerType === "mouse") cardRef.current?.classList.add("is-visible");
  }

  function hide() {
    cardRef.current?.classList.remove("is-visible");
  }

  return (
    <>
      <a
        className="project-link"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={show}
        onPointerMove={follow}
        onPointerLeave={hide}
      >
        {project.name}
      </a>
      {project.preview &&
        inBrowser &&
        createPortal(
          <span ref={cardRef} className="project-preview" aria-hidden="true">
            <Image
              src={project.preview.src}
              alt=""
              width={project.preview.width}
              height={project.preview.height}
              // Served as-is: re-encoding a shrunken screenshot blurs its text.
              unoptimized
            />
          </span>,
          document.body,
        )}
    </>
  );
}
