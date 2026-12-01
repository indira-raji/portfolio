import { useEffect, useRef, useState } from "react";
import { projects } from "../data.js";
import Section from "./Section.jsx";
import { GithubIcon, ExternalIcon, CloseIcon } from "./Icons.jsx";

/* Neutral wireframes shown until a real screenshot exists in public/projects/ */
function Wireframe({ variant }) {
  const bar = "rounded bg-muted/20";
  return (
    <div className="absolute inset-0 flex flex-col bg-bg" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-muted/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-muted/30" />
        <span className="h-2 w-2 rounded-full bg-muted/30" />
        <span className="h-2 w-2 rounded-full bg-muted/30" />
        <span className="ml-3 h-3.5 w-1/3 rounded bg-card" />
      </div>

      {variant === "dashboard" && (
        <div className="flex flex-1 gap-3 p-3">
          <div className="w-1/5 space-y-2 rounded bg-card p-2">
            <div className={`h-2 w-3/4 ${bar}`} />
            <div className="h-2 w-full rounded bg-accent/40" />
            <div className={`h-2 w-2/3 ${bar}`} />
            <div className={`h-2 w-3/4 ${bar}`} />
          </div>
          <div className="flex-1 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2 rounded bg-card p-2">
                  <div className={`h-1.5 w-1/2 ${bar}`} />
                  <div className="h-3 w-2/3 rounded bg-accent/50" />
                </div>
              ))}
            </div>
            <div className="space-y-2 rounded bg-card p-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`h-2 ${bar}`} style={{ width: `${95 - i * 9}%` }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {variant === "store" && (
        <div className="flex-1 space-y-3 p-3">
          <div className="h-8 rounded bg-card" />
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="space-y-1.5 rounded bg-card p-1.5">
                <div className={`aspect-square ${i % 3 === 0 ? "bg-accent/30" : "bg-muted/15"} rounded`} />
                <div className={`h-1.5 w-3/4 ${bar}`} />
                <div className="h-1.5 w-1/3 rounded bg-accent/50" />
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === "listing" && (
        <div className="grid flex-1 grid-cols-3 gap-3 p-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2 rounded bg-card p-3">
              <div className="h-10 w-10 rounded-full bg-accent/30" />
              <div className={`h-2 w-2/3 ${bar}`} />
              <div className={`h-1.5 w-1/2 ${bar}`} />
              <div className="mt-auto h-4 w-full rounded bg-accent/40" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectImage({ project }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-muted/10 bg-bg">
      {/* Wireframe is always underneath; a real screenshot fades in over it once loaded */}
      <Wireframe variant={project.variant} />
      {project.image && (
        <img
          src={project.image}
          alt={loaded ? `${project.name} screenshot` : ""}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <article
      data-delay={index * 90}
      className="reveal group card flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl hover:shadow-black/30"
    >
      <ProjectImage project={project} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-ink">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed">{project.short}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <button onClick={() => onOpen(project)} className="btn-primary !px-4 !py-2">
            View Project
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2">
              <GithubIcon width={16} height={16} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-bg/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="card animate-fadeUp max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-b-none sm:rounded-b-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <ProjectImage project={project} />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id="project-title" className="text-2xl font-semibold text-ink">
              {project.name}
            </h3>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-muted/20 text-muted transition hover:border-accent hover:text-accent"
            >
              <CloseIcon width={18} height={18} />
            </button>
          </div>
          <p className="mt-2 text-sm">{project.short}</p>

          <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-ink">What I built</h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
            {project.built.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-ink">Tech stack</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.fullStack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          {(project.live || project.github) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary">
                  <ExternalIcon width={16} height={16} />
                  Live Demo
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost">
                  <GithubIcon width={16} height={16} />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="Selected work: a CRM platform, a multi-vendor marketplace and a booking platform."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
        ))}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
