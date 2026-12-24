import type { Project } from "@/lib/data";

// Small drawings of what each project does. Decorative, so hidden from screen readers.

function Redaction() {
  const line = "flex flex-wrap items-center gap-x-2 gap-y-2";
  const Bar = ({ children }: { children: string }) => <span className="redact">{children}</span>;
  return (
    <div className="space-y-2.5 px-8 text-[17px] text-[#cfccec] md:text-lg">
      <p className={line}>Invoice for <Bar>Asha Verma</Bar></p>
      <p className={line}>sent to <Bar>asha@example.com</Bar></p>
      <p className={line}>paid with card <Bar>0000</Bar></p>
    </div>
  );
}

function Lifecycle() {
  const steps = [
    { s: "Planned", y: 118 },
    { s: "Opened", y: 92 },
    { s: "Scaled", y: 50 },
    { s: "Trimmed", y: 66 },
    { s: "Closed", y: 34 },
  ];
  const x = (i: number) => 44 + i * 78;
  return (
    <svg viewBox="0 0 400 180" className="w-full max-w-[440px]">
      <polyline points={steps.map((p, i) => `${x(i)},${p.y}`).join(" ")} fill="none" stroke="#7a5cff" strokeWidth="2" />
      {steps.map((p, i) => (
        <g key={p.s}>
          <line x1={x(i)} x2={x(i)} y1={p.y} y2="142" stroke="#7a5cff" strokeOpacity=".35" strokeDasharray="2 5" />
          <circle cx={x(i)} cy={p.y} r="6" fill={i === 4 ? "#fff" : "#07061c"} stroke="#b9a8ff" strokeWidth="2" />
          <text x={x(i)} y="164" textAnchor="middle" fill="#cfccec" fontSize="14">{p.s}</text>
        </g>
      ))}
    </svg>
  );
}

function Neighbours() {
  const dots = Array.from({ length: 70 }, (_, i) => {
    const a = i * 2.399963;
    const r = 11 * Math.sqrt(i + 1.5);
    return { x: +(200 + Math.cos(a) * r * 1.85).toFixed(1), y: +(92 + Math.sin(a) * r * 0.86).toFixed(1) };
  });
  const q = { x: 246, y: 78 };
  const near = [...dots].sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y)).slice(0, 6);
  return (
    <svg viewBox="0 0 400 184" className="w-full max-w-[440px]">
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="2.6" fill="#6a5be0" fillOpacity=".6" />)}
      <circle cx={q.x} cy={q.y} r="34" fill="#7a5cff" fillOpacity=".16" />
      {near.map((d, i) => (
        <g key={i}>
          <line x1={q.x} y1={q.y} x2={d.x} y2={d.y} stroke="#b9a8ff" strokeWidth="1.4" />
          <circle cx={d.x} cy={d.y} r="4" fill="#d9d0ff" />
        </g>
      ))}
      <circle cx={q.x} cy={q.y} r="6" fill="#fff" />
    </svg>
  );
}

function Pitch() {
  const rows = [[200], [95, 165, 235, 305], [120, 200, 280], [120, 200, 280]];
  const ys = [160, 124, 82, 40];
  return (
    <svg viewBox="0 0 400 184" className="w-full max-w-[440px]" fill="none" stroke="#7a5cff" strokeOpacity=".5">
      <path d="M72 8H328L372 178H28Z" />
      <path d="M52 86H348" />
      <ellipse cx="200" cy="86" rx="44" ry="20" />
      <path d="M140 178L148 146H252L260 178M154 8L150 28H250L246 8" />
      {rows.flatMap((r, i) =>
        r.map((x) => (
          <circle key={`${i}-${x}`} cx={x} cy={ys[i]} r={5 + i * -0.4 + 1} fill={i === 3 && x === 200 ? "#fff" : "#b9a8ff"} stroke="none" />
        ))
      )}
    </svg>
  );
}

const art = { obscurix: Redaction, planner: Lifecycle, legalytics: Neighbours, fplmate: Pitch };

export default function ProjectArt({ id }: { id: Project["id"] }) {
  const Art = art[id];
  return (
    <div aria-hidden="true" className="art grid h-[220px] place-items-center overflow-hidden rounded-t-[27px] px-4">
      <Art />
    </div>
  );
}
