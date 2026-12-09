import Link from "next/link";
import { ViewTransition } from "react";
import { ProjectLink } from "@/components/project-link";
import { now, projects } from "@/content/projects";
import { formatPublishedDate, writing } from "@/content/writing";

export default function Home() {
  const latestPost = writing[0];

  return (
    <main className="container">
      <h1 className="heading">Timileyin Agbaje</h1>
      <p className="text">
        I am a CS undergrad building AI driven products across modern web
        frameworks, backend systems and cloud infrastructure. Reach out to me to
        talk Technical Blogs and the latest advancements in AI or anything else.
        <br />
        I am active on:
      </p>
      <nav aria-label="Social-Links" className="links">
        <a className="link" href="https://x.com/timileyinagba" target="_blank" rel="noopener noreferrer">X</a>
        <a className="link" href="https://www.linkedin.com/in/timileyin-agbaje" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="link" href="https://github.com/Timileyin-Agbaje" target="_blank" rel="noopener noreferrer">Github</a>
        <a className="link" href="mailto:timi.agbaje.mail@gmail.com">Email</a>
      </nav>
      <p className="now">
        <span className="now-dot" aria-hidden="true" />
        <span className="now-label">Now</span>
        <span>{now}</span>
      </p>
      <h2 className="sub-heading">Projects</h2>
      <section aria-label="Projects" className="writing-preview">
        {projects.map((project) => (
          <article key={project.name} className="project">
            <h3 className="writing-title">
              <ProjectLink project={project} />
            </h3>
            <p className="writing-date">{project.description}</p>
            {project.repo && (
              <a className="link project-repo" href={project.repo} target="_blank" rel="noopener noreferrer">
                Source on GitHub <span className="arrow" aria-hidden="true">→</span>
              </a>
            )}
          </article>
        ))}
      </section>
      <h2 className="sub-heading">Writing</h2>
      <section aria-label="Latest writing" className="writing-preview">
        <article>
          <h3 className="writing-title">
            <ViewTransition name={`post-title-${latestPost.slug}`}>
              <Link href={`/writing/${latestPost.slug}`}>{latestPost.title}</Link>
            </ViewTransition>
          </h3>
          <p className="writing-date">{formatPublishedDate(latestPost.publishedAt)}</p>
        </article>
        <Link className="link writing-all" href="/writing">
          View all writing <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
