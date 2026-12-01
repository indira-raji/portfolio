import { profile } from "../data.js";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons.jsx";

const socials = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon, external: true },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
];

// Small code-editor visual: a React component describing the developer.
function EditorVisual() {
  const kw = "text-accent";
  const str = "text-emerald-300";
  const dim = "text-muted";
  return (
    <div className="animate-float">
      <div className="card overflow-hidden shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between border-b border-muted/15 bg-bg/40 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
          </div>
          <span className="font-mono text-xs text-muted">Developer.jsx</span>
          <span className="w-10" />
        </div>
        <pre
          className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-ink sm:text-sm"
          aria-label="Code snippet describing Indira as a full stack developer"
        >
          <code>
            <span className={kw}>const</span> Developer <span className={dim}>=</span> () <span className={kw}>=&gt;</span> {"{"}
            {"\n  "}
            <span className={kw}>const</span> stack <span className={dim}>=</span> [
            {"\n    "}
            <span className={str}>"React.js"</span>, <span className={str}>"Node.js"</span>,
            {"\n    "}
            <span className={str}>"Express"</span>, <span className={str}>"PostgreSQL"</span>,
            {"\n  "}];
            {"\n\n  "}
            <span className={kw}>return</span> (
            {"\n    "}
            <span className={dim}>&lt;</span>
            <span className={kw}>Portfolio</span>
            {"\n      "}name<span className={dim}>=</span>
            <span className={str}>"Indira"</span>
            {"\n      "}status<span className={dim}>=</span>
            <span className={str}>"open to work"</span>
            {"\n    "}
            <span className={dim}>/&gt;</span>
            {"\n  "});
            {"\n"}
            {"}"};
          </code>
        </pre>
        <div className="flex items-center justify-between border-t border-muted/15 bg-bg/40 px-4 py-2 font-mono text-xs text-muted">
          <span>JavaScript React</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Ready
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-16 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full border border-muted/20 bg-card px-3.5 py-1.5 text-xs font-medium text-ink">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for opportunities
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="text-accent">{profile.name}</span>
          </h1>
          <p className="mt-3 text-2xl font-semibold text-ink/90 sm:text-3xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.heroText}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View My Projects
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </div>

          <ul className="mt-9 flex items-center gap-3">
            {socials.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="grid h-11 w-11 place-items-center rounded-lg border border-muted/20 text-muted transition duration-200 hover:scale-105 hover:border-accent hover:text-accent"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fadeUp [animation-delay:150ms]">
          <EditorVisual />
        </div>
      </div>
    </section>
  );
}
