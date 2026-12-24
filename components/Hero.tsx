import type { CSSProperties } from "react";
import Eclipse from "./Eclipse";
import { profile } from "@/lib/data";

// The entrance is plain CSS so the name appears without waiting for JavaScript.
export default function Hero() {
  return (
    <section id="home" className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <Eclipse variant="hero" />

      <h1
        aria-label={profile.name}
        className="absolute inset-x-[7vw] top-[58%] mx-auto flex max-w-[1500px] -translate-y-1/2 justify-between font-display text-[clamp(2.5rem,7.4vw,8rem)] leading-none"
      >
        {"RONAK".split("").map((c, i) => (
          <span key={i} aria-hidden="true" className="letter" style={{ "--from": 2 - i } as CSSProperties}>
            {c}
          </span>
        ))}
      </h1>

      <div className="rise absolute inset-x-5 top-[69%] mx-auto max-w-[540px] text-center">
        <p className="text-xl font-medium md:text-2xl">{profile.headline}</p>
        <p className="mt-2.5 text-muted">{profile.intro}</p>
        <a href="#work" className="pill mt-6">
          See my work
        </a>
      </div>
    </section>
  );
}
