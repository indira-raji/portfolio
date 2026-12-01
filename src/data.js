// All portfolio content lives here. Edit this file to update the site.

const asset = (p) => `${import.meta.env.BASE_URL}${p}`;
const icon = (slug) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;

export const profile = {
  name: "Indira",
  role: "Full Stack Developer",
  heroText:
    "I build modern and responsive web applications using React.js, Node.js and modern web technologies.",
  email: "indira2005r@gmail.com",
  phone: "+91 84387 23532",
  phoneHref: "tel:+918438723532",
  location: "Kayathar, Tamil Nadu, India",
  linkedin: "https://linkedin.com/in/indira-indira05",
  github: "https://github.com/indira-raji",
  resume: asset("Indira_Resume.pdf"),
  // Optional: drop a photo at public/profile.jpg to show it in the About section
  photo: asset("profile.jpg"),
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I'm a Full Stack Developer who enjoys turning real business workflows into clean, reliable web applications. Over the past months I've built a CRM-ERP platform and a multi-vendor e-commerce marketplace, covering everything from the React interface to REST APIs and the PostgreSQL database.",
    "I'm comfortable with authentication and role-based access, third-party integrations, and automating repetitive work with tools like n8n. I'm looking for a full-time role where I can keep building products people actually use.",
  ],
  facts: [
    { label: "Education", value: "B.Sc. Computer Science, 2022 – 2025" },
    { label: "Experience", value: "AI Full-Stack Developer Intern, VSoft Solutions (Apr – Oct 2026)" },
    { label: "Focus", value: "React.js, Node.js, REST APIs, PostgreSQL" },
    { label: "Location", value: "Kayathar, Tamil Nadu, India" },
  ],
};

// icon: devicon slug (null = built-in icon). invert: icon is black, flip it for dark UI.
export const skills = [
  { name: "HTML", icon: icon("html5") },
  { name: "CSS", icon: icon("css3") },
  { name: "JavaScript", icon: icon("javascript") },
  { name: "React.js", icon: icon("react") },
  { name: "Node.js", icon: icon("nodejs") },
  { name: "Express.js", icon: icon("express"), invert: true },
  { name: "REST APIs", icon: null },
  { name: "PostgreSQL", icon: icon("postgresql") },
  { name: "Supabase", icon: icon("supabase") },
  { name: "Tailwind CSS", icon: icon("tailwindcss") },
  { name: "Git / GitHub", icon: icon("git") },
];

// Screenshots: save images in public/projects/ using the file names below.
// Until a file exists, a neutral wireframe is shown instead.
// Add `live` and `github` URLs to show those buttons on a card.
export const projects = [
  {
    id: "vconstech",
    name: "VConstech CRM",
    short:
      "CRM for managing leads, customers, subscriptions, team members, tickets and tasks.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    image: asset("projects/vconstech.png"),
    variant: "dashboard",
    live: null,
    github: null,
    built: [
      "End-to-end CRM covering leads, customers, subscriptions, tickets and employees",
      "Automated subscription reminders",
      "Meta API integration that captures Facebook and Instagram leads directly into the CRM",
      "Two-way chat with Facebook and Instagram contacts from inside the CRM",
      "n8n workflows for ticket handling and lead processing, with Groq-powered AI responses",
    ],
    fullStack: ["React.js", "Node.js", "Express.js", "Supabase", "PostgreSQL", "Prisma", "Meta API", "n8n", "Groq"],
  },
  {
    id: "vedacraft",
    name: "VedaCraft E-commerce",
    short: "E-commerce website with customer and seller functionality.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Supabase"],
    image: asset("projects/vedacraft.png"),
    variant: "store",
    live: null,
    github: null,
    built: [
      "Responsive customer pages for profile, cart, wishlist, orders, product features and offers",
      "Seller portal with registration, an earnings and insights dashboard, product, order and offer management, and document uploads",
      "JWT authentication and role-based access control for customers and sellers",
      "REST APIs with Node.js and Supabase that sync data between the storefront and the seller portal",
    ],
    fullStack: ["React.js", "Node.js", "Express.js", "Supabase", "PostgreSQL", "JWT"],
  },
  {
    id: "artist-events",
    name: "Artist & Event Management",
    short: "Web application for managing artists and events.",
    tech: ["Python", "Django", "JavaScript", "SQLite"],
    image: asset("projects/artist-events.png"),
    variant: "listing",
    live: null,
    github: null,
    built: [
      "Artists and event management teams register on the platform and admins approve them before they appear on the portal",
      "Customers can browse approved artists and event teams and book them for events through the website",
    ],
    fullStack: ["Python", "Django", "HTML", "CSS", "JavaScript", "SQLite"],
  },
];
