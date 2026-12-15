import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const skills = ["React", "Tailwind", "JavaScript", "C#", "SQL", "MongoDB", "GSAP"];
const projects = [
  { title: "Portfolio website", text: "Built with React, Tailwind and GSAP." },
  { title: "Enquiry form", text: "Coming soon: React, C# and SQL." },
];

export default function App() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".intro > *", { opacity: 0, y: 20, duration: 0.8, stagger: 0.2 });
      });
    },
    { scope: container }
  );

  return (
    <main ref={container} className="mx-auto max-w-3xl px-6">
      <section className="intro flex min-h-[70vh] flex-col justify-center gap-4">
        <h1 className="text-5xl font-bold">Ajay</h1>
        <p className="text-xl text-gray-600">Junior software engineer</p>
        <a href="#projects" className="underline">View my projects</a>
      </section>

      <section id="projects" className="py-16">
        <h2 className="mb-6 text-3xl font-bold">Projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="rounded-lg border border-gray-300 p-5">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-2 text-gray-600">{project.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16">
        <h2 className="mb-6 text-3xl font-bold">Skills</h2>
        <ul className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li key={skill} className="rounded-full border border-gray-300 px-4 py-2">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16">
        <h2 className="mb-4 text-3xl font-bold">Contact</h2>
        <a href="mailto:you@example.com" className="underline">you@example.com</a>
      </section>
    </main>
  );
}