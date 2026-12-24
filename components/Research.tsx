import { ArrowUpRight } from "lucide-react";
import Eclipse from "./Eclipse";
import Reveal from "./Reveal";
import { paper } from "@/lib/data";

export default function Research() {
  return (
    <section id="research" className="relative mt-24 overflow-hidden md:mt-32">
      <div className="absolute inset-x-0 top-0 h-[560px] md:h-[720px]">
        <Eclipse variant="flare" />
      </div>
      <div className="wrap relative pt-[390px] md:pt-[500px]">
        <Reveal className="text-center">
          <h2 className="heading">{paper.title}</h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-lg text-[#d8d6f0]">{paper.body}</p>
          <p className="mt-4 text-muted">{paper.status}</p>
          <a href={paper.href} target="_blank" rel="noopener noreferrer" className="textlink mt-3">
            Code on GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {paper.facts.map((f) => (
              <div key={f.label} className="card flex flex-col-reverse justify-end p-5 text-center md:p-7">
                <dt className="mt-1 text-[15px] leading-snug text-muted">{f.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight md:text-[2.6rem] md:leading-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
