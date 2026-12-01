import { profile } from "../data.js";
import Section from "./Section.jsx";
import { MailIcon, PhoneIcon, PinIcon, LinkedinIcon, GithubIcon } from "./Icons.jsx";

const details = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, Icon: PhoneIcon },
  { label: "Location", value: profile.location, Icon: PinIcon },
  { label: "LinkedIn", value: "linkedin.com/in/indira-indira05", href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", value: "github.com/indira-raji", href: profile.github, Icon: GithubIcon, external: true },
];

export default function Contact() {
  // Opens the visitor's email app with the message pre-filled (no backend needed).
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Let's Work Together</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed sm:text-lg">
            Have a project in mind or looking for a web developer? Feel free to reach out.
          </p>

          <ul className="mt-9 space-y-5">
            {details.map(({ label, value, href, Icon, external }) => {
              const content = (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-card text-accent">
                    <Icon width={18} height={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-muted">{label}</span>
                    <span className="block truncate text-sm text-ink">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="flex items-center gap-4 transition hover:text-accent"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="reveal card space-y-5 p-6 sm:p-8" data-delay="100">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
              Name
            </label>
            <input id="name" name="name" required autoComplete="name" placeholder="Your name" className="field" />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="field"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell me about the role or project"
              className="field resize-none"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Send Message
          </button>
        </form>
      </div>
    </Section>
  );
}
