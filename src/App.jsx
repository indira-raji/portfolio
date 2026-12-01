import { nav, profile } from "./data.js";
import { useReveal, useActiveSection } from "./hooks.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

const ids = nav.map((n) => n.id);

export default function App() {
  useReveal();
  const active = useActiveSection(ids);

  return (
    <>
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-muted/10 px-5 py-8 text-center text-sm">
        © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
      </footer>
    </>
  );
}
