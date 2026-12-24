import Image from "next/image";
import Reveal from "./Reveal";
import TickerSphere from "./TickerSphere";
import { futuresFirst as ff, profitAngles as pa } from "@/lib/data";

type CompanyProps = {
  company: string;
  logo: string;
  role: string;
  period: string;
  place: string;
  children: React.ReactNode;
};

// Every employer uses this layout: who and when on the left, what on the right.
function Company({ company, logo, role, period, place, children }: CompanyProps) {
  return (
    <Reveal className="wrap grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
      <div>
        {/* Decorative: the company name is written right below it */}
        <Image src={logo} alt="" width={64} height={64} unoptimized className="mb-5 h-14 w-14 object-contain md:h-16 md:w-16" />
        <h2 className="heading">{company}</h2>
        <p className="mt-3 text-muted">
          {role}
          <br />
          {period}, {place}
        </p>
      </div>
      {children}
    </Reveal>
  );
}

const point = "border-t border-line py-5 text-lg leading-relaxed text-[#d8d6f0] last:border-b";

export default function Work() {
  return (
    <section id="work" className="pt-28 md:pt-40">
      <Company {...ff}>
        <ul>
          {ff.points.map((p) => (
            <li key={p} className={point}>
              {p}
            </li>
          ))}
        </ul>
      </Company>

      <div className="mt-24 md:mt-32">
        <Company {...pa}>
          <ul>
            {pa.points.map((p) => (
              <li key={p} className={point}>
                {p}
              </li>
            ))}
          </ul>
        </Company>
        <div className="relative mx-auto mt-14 max-w-[1240px]">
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
      </div>

      <div className="wrap relative mt-10 grid min-[900px]:-mt-32 gap-4 md:grid-cols-5">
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
