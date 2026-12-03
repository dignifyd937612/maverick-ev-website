"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";

const steps = [
  {
    number: "01",
    title: "Engage",
    description:
      "We start with your goals — sites, fleets, constraints and the role you want to play in the EV ecosystem.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Hardware, software and operating model are shaped into one solution architecture around your business.",
  },
  {
    number: "03",
    title: "Deploy",
    description:
      "Charging infrastructure and fleet technology rolled out with precision — built to scale from day one.",
  },
  {
    number: "04",
    title: "Operate",
    description:
      "Run under the model that fits — COCO, FOFO or EOFO — with technology keeping operations visible and in control.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: "100%" },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 1.25, ease: "easeOut" as const },
};

export default function HowWeWorkPage() {
  return (
    <>
      <Header />
      <main>
        <section
          className="relative -mt-[122px] bg-[#0F0F11] bg-center bg-repeat"
          style={{
            backgroundImage: "url('/images/section-pattern.webp')",
            backgroundSize: "38% auto",
          }}
        >
          <div className="relative bg-[#12160BC7] px-[10px] pt-[300px] pb-[100px] max-[1025px]:pt-[200px] max-[1025px]:pb-[50px] max-[768px]:pt-[150px] max-[768px]:pb-[20px]">
            <div className="absolute inset-0 bg-[#12160B]/[0.63]" />
            <div className="relative mx-auto grid w-full max-w-[1300px] grid-cols-[65%_35%] max-[1025px]:grid-cols-1">
              <div className="p-[10px]">
                <motion.p
                  {...fadeInUp}
                  style={{ fontFamily: "Poppins, sans-serif" }}
                  className="mb-[20px] text-[12px] font-semibold uppercase leading-[19.8px] tracking-[2.5px] text-[#6A9A1E]"
                >
                  Process
                </motion.p>
                <motion.h2
                  {...fadeInUp}
                  style={{ fontFamily: "Inter Tight, sans-serif" }}
                  className="mb-[20px] text-[101px] font-bold uppercase leading-[105px] text-white max-[1025px]:text-[50px] max-[1025px]:leading-[55px] max-[768px]:text-[30px] max-[768px]:leading-[35px]"
                >
                  How We <span className="text-[#94C744]">Work.</span>
                </motion.h2>
                <p
                  style={{ fontFamily: "Poppins, sans-serif" }}
                  className="text-[16px] font-normal leading-[26.4px] text-[#A1A1AA]"
                >
                  A clear path from first conversation to operating EV infrastructure.
                </p>
              </div>
              <div className="hidden min-[1025px]:block" />
            </div>
          </div>
        </section>

        <section
          className="bg-[#0F0F11] bg-center bg-repeat"
          style={{
            backgroundImage: "url('/images/section-pattern.webp')",
            backgroundSize: "38% auto",
          }}
        >
          <div className="relative bg-[#12160BC7] px-[10px] py-[100px] max-[1025px]:py-[50px] max-[768px]:py-[20px]">
            <div className="absolute inset-0 bg-[#12160B]/[0.63]" />
            <div className="relative mx-auto w-full max-w-[1300px] p-[10px]">
              <div>
                <div
                  style={{ fontFamily: "Poppins, sans-serif" }}
                  className="mb-[20px] text-[12px] font-semibold uppercase leading-[19.8px] tracking-[2.5px] text-[#6A9A1E]"
                >
                  01 — Infrastructure
                </div>
                <h2
                  style={{ fontFamily: "Inter Tight, sans-serif" }}
                  className="mb-[20px] text-[60px] font-semibold leading-[65px] text-white max-[1025px]:text-[40px] max-[1025px]:leading-[45px] max-[768px]:text-[25px] max-[768px]:leading-[30px]"
                >
                  EV Charging Infrastructure
                </h2>
                <p
                  style={{ fontFamily: "Poppins, sans-serif" }}
                  className="mb-[20px] text-[16px] font-normal leading-[26.4px] text-[#A1A1AA]"
                >
                  A complete EV charging infrastructure offering — delivered through operating models that fit how your organisation wants to own and run the business.
                </p>
              </div>

              <div className="w-full">
                {steps.map((step) => (
                  <section
                    key={step.number}
                    className="mx-auto grid w-full max-w-[1300px] grid-cols-2 max-[1025px]:grid-cols-1"
                  >
                    <article className="relative border-l border-[#94C744] px-[30px] py-[30px]">
                      <span className="absolute -left-[7px] -top-[8px] h-[14px] w-[14px] rounded-full bg-[#94C744] max-[1025px]:-left-[5px] max-[1025px]:-top-[4px] max-[1025px]:h-[10px] max-[1025px]:w-[10px] max-[768px]:-top-[5px]" />
                      <motion.p
                        {...fadeInUp}
                        style={{ fontFamily: "Poppins, sans-serif" }}
                        className="mb-[20px] text-[12px] font-semibold uppercase leading-[19.8px] tracking-[2.5px] text-[#6A9A1E]"
                      >
                        {step.number}
                      </motion.p>
                      <motion.h3
                        {...fadeInUp}
                        style={{ fontFamily: "Inter Tight, sans-serif" }}
                        className="mb-[20px] text-[30px] font-semibold leading-[35px] text-white max-[1025px]:text-[25px] max-[1025px]:leading-[30px] max-[768px]:text-[20px] max-[768px]:leading-[25px]"
                      >
                        {step.title}
                      </motion.h3>
                      <p
                        style={{ fontFamily: "Poppins, sans-serif" }}
                        className="mb-[20px] text-[16px] font-normal leading-[26.4px] text-[#A1A1AA]"
                      >
                        {step.description}
                      </p>
                    </article>
                    <div className="hidden min-[1025px]:block" />
                  </section>
                ))}
              </div>

              <div className="w-full p-[10px]">
                <Link
                  href="/contact/"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#FFFFFF",
                    textDecoration: "none",
                  }}
                  className="mt-[20px] inline-flex items-center justify-center rounded-full bg-[#6A9A1E] px-[30px] py-[16px] text-[16px] font-normal leading-[16px] transition-colors duration-300 hover:bg-[#94C744]"
                >
                  Start the Conversation →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
