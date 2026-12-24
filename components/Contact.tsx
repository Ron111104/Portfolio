"use client";

import { useState } from "react";
import { profile, socials } from "@/lib/data";
import EmailLink from "./EmailLink";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the address is written out just above
    }
  };

  return (
    <section id="contact" className="horizon horizon-open mt-28 md:mt-40">
      <div className="wrap relative pb-10 pt-28 text-center md:pt-40">
        <h2 className="mx-auto max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
          Building something with data, models or markets?
        </h2>
        <p className="mt-5 text-lg text-[#d8d6f0]">
          I&apos;d like to hear about it.
          <br />
          <span className="select-all font-medium text-ink">{profile.email}</span>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <EmailLink className="pill">Email me</EmailLink>
          <button type="button" onClick={copy} className="pill pill-dark" aria-live="polite">
            {copied ? "Address copied" : "Copy my address"}
          </button>
        </div>
        <footer className="mt-32 flex flex-col items-center justify-between gap-4 md:mt-48 md:flex-row">
          <p>
            {profile.name}, {profile.location}
          </p>
          <ul className="flex gap-7">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="block py-2.5 underline-offset-4 hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
}
