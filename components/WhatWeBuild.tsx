import Link from "next/link";
import FadeInUp from "@/components/FadeInUp";

const solutions = [
  {
    number: "01",
    title: "EV Charging Infrastructure",
    description: "A complete EV charging infrastructure offering — deployable through flexible operating models built around your business.",
    href: "/solutions/",
  },
  {
    number: "02",
    title: "EV Charging Infrastructure",
    description: "A complete EV charging infrastructure offering — deployable through flexible operating models built around your business.",
    href: "/solutions/",
  },
];

export default function WhatWeBuild() {
  return (
    <section
      id="what-we-build"
      className="relative w-full overflow-hidden bg-[#0F0F11] bg-[url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:38%_auto]"
    >
      <div className="relative w-full bg-[#12160BC7] px-[10px] py-[100px] before:pointer-events-none before:absolute before:inset-0 before:bg-[rgba(18,22,11,0.63)] before:content-[''] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
        <div className="relative z-[1] mx-auto w-full max-w-[1300px]">
          <div className="grid grid-cols-2 items-end max-[767px]:grid-cols-1">
            <div className="p-[10px]">
              <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#6A9A1E] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px]">
                Solutions
              </p>
              <FadeInUp delay={0.1}>
                <h2 className="m-0 font-heading text-[60px] font-semibold leading-[65px] text-white max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
                  What We Build
                </h2>
              </FadeInUp>
            </div>
            <p className="m-0 p-[10px] text-right font-body text-[16px] font-normal leading-[1.8571428571] text-white max-[767px]:text-left">
              Two solution pillars. One integrated EV ecosystem.
            </p>
          </div>
          <div className="mx-[-10px] grid grid-cols-2 max-[1024px]:grid-cols-1">
            {solutions.map((solution) => (
              <article
                key={solution.number}
                className="group relative m-[10px] min-w-0 border border-[#52525B] bg-[url('/images/charging-infrastructure.png')] bg-center bg-cover bg-no-repeat p-[30px] transition-[border-color,box-shadow] duration-300 before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(180deg,_#12160BA6_42%,_#0A0C07_80%)] before:opacity-[0.86] before:content-[''] hover:border-[#94C74466] hover:shadow-[0_0_30px_rgba(148,199,68,0.41)] max-[767px]:p-[10px]"
              >
                <div className="relative z-[1] mt-[180px] p-[10px] max-[767px]:mt-0">
                  <p className="mb-5 font-body text-[16px] font-semibold leading-none text-[#6A9A1E]">
                    {solution.number}
                  </p>
                  <h3 className="mb-5 font-heading text-[40px] font-semibold leading-none text-white uppercase max-[1024px]:text-[30px] max-[767px]:text-[20px]">
                    {solution.title}
                  </h3>
                  <p className="m-0 font-body text-[16px] font-normal leading-[1.8571428571] text-[#A1A1AA]">
                    {solution.description}
                  </p>
                </div>
                <Link href={solution.href} className="relative z-[1] mt-5 flex items-center justify-between gap-3 p-[10px]">
                  <span className="font-body text-[14px] font-semibold leading-none tracking-[0.7px] text-white uppercase [word-spacing:5px] max-[767px]:text-[12px]">
                    Explore Charging Infrastructure
                  </span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" className="h-[26px] w-[26px] shrink-0 rounded-full border border-white p-[6px] text-white">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}