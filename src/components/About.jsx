import { useState } from "react";
import { about, profile } from "../data.js";
import Section from "./Section.jsx";
import { DownloadIcon } from "./Icons.jsx";

function Portrait() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="card relative mx-auto aspect-square w-full max-w-xs overflow-hidden">
      {!failed ? (
        <img
          src={profile.photo}
          alt="Portrait of Indira"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="grid h-full w-full place-items-center bg-gradient-to-br from-card to-bg">
          <div className="text-center">
            <div className="font-mono text-6xl font-semibold text-accent">&lt;I/&gt;</div>
            <p className="mt-3 text-sm text-muted">Full Stack Developer</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid items-center gap-12 md:grid-cols-[320px_1fr] lg:gap-16">
        <div className="reveal">
          <Portrait />
        </div>

        <div className="reveal" data-delay="100">
          <div className="space-y-4 text-base leading-relaxed sm:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {about.facts.map((f) => (
              <div key={f.label} className="border-l-2 border-accent/50 pl-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">{f.label}</dt>
                <dd className="mt-1 text-sm text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          <a href={profile.resume} download className="btn-primary mt-9">
            <DownloadIcon width={16} height={16} />
            Download Resume
          </a>
        </div>
      </div>
    </Section>
  );
}
