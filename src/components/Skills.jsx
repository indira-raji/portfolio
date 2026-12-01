import { useState } from "react";
import { skills } from "../data.js";
import Section from "./Section.jsx";
import { ApiIcon } from "./Icons.jsx";

function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false);

  if (!skill.icon) {
    return <ApiIcon width={36} height={36} className="text-accent" />;
  }
  if (failed) {
    return (
      <span className="grid h-9 w-9 place-items-center rounded-md bg-bg font-mono text-sm font-semibold text-accent">
        {skill.name.slice(0, 2)}
      </span>
    );
  }
  return (
    <img
      src={skill.icon}
      alt=""
      loading="lazy"
      width="36"
      height="36"
      className={`h-9 w-9 ${skill.invert ? "invert" : ""}`}
      onError={() => setFailed(true)}
    />
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="The technologies I use to build and ship web applications."
    >
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {skills.map((s, i) => (
          <li
            key={s.name}
            data-delay={(i % 4) * 70}
            className="reveal card flex flex-col items-center gap-3 px-4 py-6 text-center transition duration-200 hover:scale-[1.03] hover:border-accent/40"
          >
            <SkillIcon skill={s} />
            <span className="text-sm font-medium text-ink">{s.name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
