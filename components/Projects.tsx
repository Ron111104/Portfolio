import { ArrowUpRight } from "lucide-react";
import ProjectArt from "./ProjectArt";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="wrap pt-28 md:pt-40">
      <Reveal>
        <h2 className="heading">Projects</h2>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08}>
            <article className="card group flex h-full flex-col">
              <ProjectArt id={p.id} />
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <h3 className="text-2xl font-medium">{p.title}</h3>
                <p className="mt-3 text-[#d8d6f0]">{p.body}</p>
                <p className="mb-5 mt-4 text-[15px] text-muted">{p.stack}</p>
                {(p.live || p.code) && (
                  <div className="mt-auto flex gap-6">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="textlink" aria-label={`Open ${p.title}`}>
                        Open the app <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noopener noreferrer" className="textlink" aria-label={`${p.title} code on GitHub`}>
                        Code <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
