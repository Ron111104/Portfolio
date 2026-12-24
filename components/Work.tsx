import Image from "next/image";
import Reveal from "./Reveal";
import TickerSphere from "./TickerSphere";
import { futuresFirst as ff, profitAngles as pa } from "@/lib/data";

// Decorative: the company name is always written next to it.
function Logo({ src, className = "" }: { src: string; className?: string }) {
  return <Image src={src} alt="" width={64} height={64} unoptimized className={`h-14 w-14 object-contain md:h-16 md:w-16 ${className}`} />;
}

function Role({ role, period, place }: { role: string; period: string; place: string }) {
  return (
    <p className="mt-3 text-muted">
      {role}
      <br />
      {period}, {place}
    </p>
  );
}

export default function Work() {
  return (
    <section id="work" className="pt-28 md:pt-40">
      <div className="wrap">
        <Reveal className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <div>
            <Logo src={ff.logo} className="mb-5" />
            <h2 className="heading">{ff.company}</h2>
            <Role {...ff} />
          </div>
          <ul>
            {ff.points.map((p) => (
              <li key={p} className="border-t border-line py-5 text-lg leading-relaxed text-[#d8d6f0] last:border-b">
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="relative mt-24 md:mt-32">
        <div className="relative mx-auto max-w-[1240px]">
          <TickerSphere className="h-[clamp(300px,46vw,560px)] w-full" />
          <dl className="mx-auto flex max-w-[420px] justify-between px-5 min-[900px]:max-w-none min-[900px]:px-0">
            {pa.stats.map((s, i) => (
              <div key={s.label} className={`callout ${i ? "callout-right" : "callout-left"}`}>
                <dt className="text-[15px] text-muted">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight md:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Reveal className="wrap relative mt-8 text-center min-[900px]:-mt-24">
          <Logo src={pa.logo} className="mx-auto mb-5" />
          <h2 className="heading">{pa.company}</h2>
          <Role {...pa} />
          <p className="mx-auto mt-5 max-w-[58ch] text-lg text-[#d8d6f0]">{pa.summary}</p>
        </Reveal>
      </div>

      <div className="wrap mt-14 grid gap-4 md:grid-cols-5">
        {pa.work.map((w, i) => (
          <Reveal key={w.title} delay={(i % 2) * 0.08} className={w.wide ? "md:col-span-3" : "md:col-span-2"}>
            <article className="card h-full p-7 md:p-8">
              <h3 className="text-xl font-medium md:text-2xl">{w.title}</h3>
              <p className="mt-3 max-w-[56ch] text-muted">{w.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
