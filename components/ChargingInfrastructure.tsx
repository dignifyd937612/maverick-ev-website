"use client";
import FadeInUp from "@/components/FadeInUp";
import Link from "next/link";
import { useState } from "react";

const models = [
  {
    key: "COCO",
    name: "Company Owned. Company Operated.",
    description: "Maverick EV owns and operates the charging infrastructure end-to-end — a fully managed model for organisations that want infrastructure delivered, run and maintained for them.",
  },
  {
    key: "FOFO",
    name: "Franchise Owned. Franchise Operated.",
    description: "Maverick EV owns and operates the charging infrastructure end-to-end — a fully managed model for organisations that want infrastructure delivered, run and maintained for them.",
  },
  {
    key: "EOFO",
    name: "Entrepreneur Owned. Franchise Operated.",
    description: "Maverick EV owns and operates the charging infrastructure end-to-end — a fully managed model for organisations that want infrastructure delivered, run and maintained for them.",
  },
];

export default function ChargingInfrastructure() {
  const [active, setActive] = useState("COCO");
  const model = models.find((item) => item.key === active) ?? models[0];

  return (
    <section
      id="charging-infrastructure"
      className="relative w-full bg-[#12160B] bg-[url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:38%_auto]"
    >
      <div className="bg-[rgba(18,22,11,0.8)] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
        <div className="mx-auto w-full max-w-[1300px]">
          <div className="max-w-[900px]">
            <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#94C744] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
              01 — EV Charging Infrastructure
            </p>
             <FadeInUp delay={0.1}>
            <h2 className="m-0 font-heading text-[60px] font-semibold leading-[1.08] text-white max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
              Charging Infrastructure, Built
              <br />
              <span className="text-[#94C744]">Built to Work Together.</span>
            </h2>
            </FadeInUp>
            <p className="mt-5 mb-0 max-w-[760px] font-body text-[16px] font-normal leading-[1.5] text-[#A1A1AA] max-[767px]:text-[14px] max-[767px]:leading-[1.6]">
              One complete charging infrastructure offering — structured three ways. These are operating models, not products: different ways to own, run and grow an EV charging business.
            </p>
          </div>

          <div className="mt-[50px] grid grid-cols-[180px_minmax(0,1fr)] gap-5 max-[767px]:mt-[25px] max-[767px]:grid-cols-1 max-[767px]:gap-[15px]">
            <div className="flex flex-col gap-5 max-[767px]:flex-row max-[767px]:gap-[10px]" role="tablist" aria-label="Charging infrastructure operating models">
              {models.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active === item.key}
                  aria-controls="charging-model-panel"
                  onClick={() => setActive(item.key)}
                  className={`min-h-[66px] border px-5 py-[18px] text-left font-heading text-[30px] font-semibold leading-none text-white transition-colors duration-200 max-[767px]:min-h-[48px] max-[767px]:flex-1 max-[767px]:px-[10px] max-[767px]:py-3 max-[767px]:text-[20px] max-[767px]:text-center ${active === item.key ? "border-[#FFFFFF69] bg-[#A1A1AA1A]" : "border-[#A1A1AA2E] bg-[#94C7440D] hover:border-[#FFFFFF69] hover:bg-[#A1A1AA1A]"}`}
                >
                  {item.key}
                </button>
              ))}
            </div>

            <article id="charging-model-panel" role="tabpanel" className="min-w-0 border border-[#A1A1AA2E] p-[30px] text-white max-[767px]:p-5">
              <div>
                <h3 className="mb-[10px] font-heading text-[72px] font-bold leading-none text-white uppercase max-[1024px]:text-[50px] max-[767px]:text-[42px]">
                  {model.key}
                </h3>
                <p className="m-0 font-body text-[16px] font-normal tracking-[1.6px] text-[#A1A1AA] uppercase max-[767px]:text-[12px]">
                  {model.name}
                </p>
              </div>

              <div className="mt-[30px] grid grid-cols-2 gap-5 border-y border-[#A1A1AA2E] py-5 max-[767px]:gap-[10px]">
                <div className="flex flex-col gap-2">
                  <span className="font-body text-[12px] font-semibold tracking-[2.1px] text-[#A1A1AA] uppercase">Ownership</span>
                  <strong className="font-body text-[16px] font-semibold text-white">Maverick EV</strong>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-body text-[12px] font-semibold tracking-[2.1px] text-[#A1A1AA] uppercase">Operations</span>
                  <strong className="font-body text-[16px] font-semibold text-white">Maverick EV</strong>
                </div>
              </div>

              <p className="mt-[25px] mb-5 max-w-[760px] font-body text-[16px] font-normal leading-[1.7] text-[#A1A1AA] max-[767px]:text-[14px] max-[767px]:leading-[1.6]">
                {model.description}
              </p>
              <Link href="/contact/" className="inline-flex min-h-[48px] items-center justify-center gap-[18px] rounded-full border border-[#FFFFFF69] px-[30px] py-4 font-body text-[16px] font-normal leading-none text-white transition-colors hover:border-[#94C744] hover:text-[#94C744]">
                Tell Us What You Need <span>→</span>
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}