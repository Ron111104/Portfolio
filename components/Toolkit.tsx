import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { certifications, education, toolkit } from "@/lib/data";

export default function Toolkit() {
  return (
    <section id="toolkit" className="wrap pt-28 md:pt-40">
      <Reveal>
        <h2 className="heading">Toolkit</h2>
        <dl className="mt-8">
          {toolkit.map((t) => (
            <div key={t.area} className="grid gap-1 border-t border-line py-5 last:border-b md:grid-cols-[1fr_2.6fr] md:gap-8">
              <dt className="text-muted">{t.area}</dt>
              <dd className="text-lg md:text-xl">{t.items}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-20 grid gap-14 md:mt-28 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 className="text-2xl font-medium md:text-3xl">Education</h2>
          <ul className="mt-6">
            {education.map((e) => (
              <li key={e.title} className="border-t border-line py-5">
                <h3 className="text-lg font-medium">{e.title}</h3>
                <p className="mt-1 text-muted">{e.place}, {e.period}</p>
                <p className="mt-1 text-muted">{e.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="text-2xl font-medium md:text-3xl">Certifications</h2>
          <ul className="mt-6">
            {certifications.map((c) => (
              <li key={c.name} className="border-t border-line">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span>
                    <span className="block text-lg group-hover:text-glow">{c.name}</span>
                    <span className="text-[15px] text-muted">{c.issuer}</span>
                  </span>
                  <ArrowUpRight size={18} className="shrink-0 text-muted group-hover:text-glow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
