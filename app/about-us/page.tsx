
"use client";

import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { motion } from "motion/react";

const pillars = [
  {
    number: "01",
    title: "Vision",
    text: "Electric mobility only scales when the infrastructure behind it does. Maverick EV exists to build that backbone — the charging networks, technology and operating models the ecosystem runs on.",
  },
  {
    number: "02",
    title: "Capability",
    text: "Hardware and software under one roof. EV charging infrastructure, fleet management technology, custom development, R&D, custom SDKs and white-label possibilities.",
  },
  {
    number: "03",
    title: "Execution",
    text: "End-to-end delivery through flexible operating models — COCO, FOFO and EOFO — so organisations can participate in EV infrastructure in the way that fits them.",
  },
  {
    number: "04",
    title: "Partnership",
    text: "We work with corporates, fleet operators, government organisations, hardware partners and software partners. The ecosystem gets built together, or not at all.",
  },
];

const capabilities = [
  "HARDWARE",
  "SOFTWARE",
  "PARTNERSHIP",
  "SCALE",
  "PRECISION",
  "EV INFRASTRUCTURE",
  "FLEET MANAGEMENT",
];

export default function AboutUsPage() {
  return (
    <>
      <Header />

      <main className="w-full bg-[#12160B]">
        <section className="relative -mt-[122px] w-full bg-[#12160B]">
          <div className="mx-auto w-full max-w-[1140px]">
            <div className="relative bg-[#12160BC7] px-[10px] pb-[100px] pt-[300px] max-[1024px]:pb-[50px] max-[1024px]:pt-[200px] max-[767px]:pb-[20px] max-[767px]:pt-[150px] before:pointer-events-none before:absolute before:inset-0 before:bg-[rgba(18,22,11,0.63)] before:content-['']">
              <div className="relative z-10 flex flex-col items-start px-[10px]">
                <motion.div
                  className="mb-5 flex items-center gap-[7px] font-body text-[12px] font-semibold uppercase tracking-[2.5px] text-[#6A9A1E]"
                  initial={{ opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#94C744]" />
                  <span>Partnerships</span>
                </motion.div>

                <motion.h2
                  className="m-0 w-full font-heading text-[101px] font-bold uppercase leading-[105px] text-white max-[1024px]:text-[50px] max-[1024px]:leading-[55px] max-[767px]:text-[30px] max-[767px]:leading-[35px]"
                  initial={{ opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  An EV technology company,{" "}
                  <span className="text-[#94C744]">
                    built for what comes next.
                  </span>
                </motion.h2>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-[#12160B]">
          <div className="mx-auto w-full max-w-[1140px]">
            <div className="relative bg-[#12160BC7] pt-[100px] max-[1024px]:pt-[50px] max-[767px]:pt-[20px] before:pointer-events-none before:absolute before:inset-0 before:bg-[rgba(18,22,11,0.63)] before:content-['']">
              <div className="relative z-10 flex flex-col">
                <div className="mx-[10px]">
                  {pillars.map((item) => (
                    <article
                      key={item.number}
                      className="grid grid-cols-1 border-t border-[#A1A1AA2E] px-0 py-[10px] transition-colors duration-300 hover:bg-[#A1A1AA1A] md:grid-cols-[10%_90%]"
                    >
                      <div className="flex px-[10px] md:items-center md:justify-center">
                        <h2 className="m-0 font-body text-[16px] font-normal leading-[65px] text-[#94C744] max-[1024px]:leading-[45px] max-[767px]:leading-[30px] md:text-center">
                          {item.number}
                        </h2>
                      </div>

                      <div className="flex flex-col px-[10px]">
                        <h2 className="mb-5 mt-0 font-heading text-[30px] font-semibold leading-[35px] text-white max-[1024px]:text-[25px] max-[1024px]:leading-[30px] max-[767px]:text-[20px] max-[767px]:leading-[25px]">
                          {item.title}
                        </h2>

                        <p className="-mt-[10px] mb-5 font-body text-[16px] font-normal leading-[1.8571428571] text-[#A1A1AA]">
                          {item.text}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-5 px-5">
                  <Link
                    href="/contact/"
                    className="inline-flex items-center justify-center rounded-full bg-[#6A9A1E] px-[30px] py-4 font-body text-[16px] font-normal leading-none text-white transition-colors duration-300"
                  >
                    Start a Conversation →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="relative left-1/2 mt-[200px] w-screen max-w-none -translate-x-1/2 overflow-hidden border-y border-[#FFFFFF36] py-5 max-[1024px]:mt-[50px]">
            <motion.div
              className="flex w-max items-center whitespace-nowrap text-[36px] font-bold uppercase leading-[1.8571428571] tracking-[-0.04em] text-[#FFFFFF26]"
              style={{ fontFamily: "Inter, sans-serif" }}
              animate={{ x: "-50%" }}
              transition={{
                duration: 25,
                ease: "linear",
                repeat: Infinity,
              }}
              aria-hidden="true"
            >
              {[...capabilities, ...capabilities].map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="flex items-center after:ml-[32px] after:mr-[32px] after:text-[20px] after:font-normal after:text-[#94C744] after:content-['•']"
                >
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
