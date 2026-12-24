import Image from "next/image";
import Reveal from "./Reveal";
import { about, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="wrap pt-10 md:pt-16">
      <Reveal>
        <div className="horizon grid items-end gap-10 overflow-hidden rounded-[32px] px-6 pt-12 md:grid-cols-[1.15fr_1fr] md:px-14 md:pt-16">
          <div className="relative md:pb-16">
            <h2 className="text-[clamp(2.4rem,5vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Software.
              <br />
              Models.
              <br />
              Markets.
            </h2>
            {about.map((p) => (
              <p key={p.slice(0, 20)} className="mt-5 max-w-[52ch] text-[#cfccec]">
                {p}
              </p>
            ))}
          </div>
          <div className="relative mx-auto w-full max-w-[330px] rounded-t-[42px] border border-b-0 border-[#8f84ff]/50 bg-[#07061c] p-2.5 pb-0 shadow-[0_-10px_90px_-10px_rgba(122,92,255,.65)]">
            <div className="relative overflow-hidden rounded-t-[33px]">
              <Image
                src="/ronak.jpg"
                alt="Ronak Chordia smiling and looking to the side, in a navy striped polo in front of bamboo"
                width={650}
                height={812}
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07061c] to-transparent px-5 pb-5 pt-20">
                <p className="text-lg font-medium">{profile.name}</p>
                <p className="text-[15px] text-[#cfccec]">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
