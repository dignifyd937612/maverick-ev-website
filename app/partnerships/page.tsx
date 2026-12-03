"use client";

import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { motion } from "motion/react";

const partnershipTypes = [
  {
    number: "01",
    title: "Software Partnerships",
    text: "For technology and software collaboration — integrations, platforms and custom development across the EV stack.",
  },
  {
    number: "02",
    title: "Hardware Partnerships",
    text: "For hardware and infrastructure collaboration — building the physical layer of the charging ecosystem together.",
  },
  {
    number: "03",
    title: "Business / Franchise Partnerships",
    text: "For organisations that want to participate in EV charging through the available operating models.",
  },
];

const operatingModels = [
  {
    key: "COCO",
    name: "Company Owned. Company Operated.",
    text: "Maverick EV owns and operates the charging infrastructure end-to-end — a fully managed model for organisations that want infrastructure delivered, run and maintained for them.",
  },
  {
    key: "FOFO",
    name: "Franchise Owned. Franchise Operated.",
    text: "The franchise partner owns and operates the charging station, built on Maverick EV’s infrastructure, technology and operating framework.",
  },
  {
    key: "COCO",
    name: "Entrepreneur Owned. Franchise Operated.",
    text: "An entrepreneur owns the charging asset while operations run under the franchise model — combining individual ownership with a structured operating system.",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <Header />

      <main className="bg-[#12160B]">
        <section className="relative -mt-[122px] bg-[#12160B]">
          <div className="mx-auto max-w-[1140px]">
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
                  Let&apos;s Build the EV{" "}
                  <span className="text-[#94C744]">
                    Ecosystem Together.
                  </span>
                </motion.h2>

                <p className="mb-0 mt-5 w-full font-body text-[16px] font-normal leading-[1.8571428571] text-[#A1A1AA]">
                  Whether you build hardware, write software or want to operate EV
                  <br />
                  infrastructure — there’s a way to build with Maverick.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#12160B]">
          <div className="mx-auto max-w-[1140px]">
            <div className="relative bg-[#12160BC7] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px] before:pointer-events-none before:absolute before:inset-0 before:bg-[rgba(18,22,11,0.63)] before:content-['']">
              <div className="relative z-10 flex flex-col">
                <div className="grid grid-cols-3 items-stretch max-[1024px]:grid-cols-1">
                  {partnershipTypes.map((item) => (
                    <article
                      key={item.number}
                      className="relative m-[10px] flex min-h-full flex-col border border-[#52525B] bg-[#94C744] bg-[url('/images/section-pattern.webp')] bg-[length:100%_auto] bg-repeat p-[50px] transition-[border-color,box-shadow] duration-300 hover:border-[#94C74440] hover:shadow-[0_0_30px_0_rgba(148,199,68,0.302)] max-[1024px]:p-[30px] before:pointer-events-none before:absolute before:inset-0 before:bg-[rgba(18,22,11,0.92)] before:content-['']"
                    >
                      <div className="relative z-10 flex flex-col">
                        <h2 className="mb-5 mt-0 font-body text-[16px] font-normal leading-[65px] text-[#94C744] max-[1024px]:leading-[45px] max-[767px]:leading-[30px]">
                          {item.number}
                        </h2>

                        <h2 className="mb-5 mt-0 font-heading text-[22px] font-semibold leading-[65px] text-white max-[1024px]:leading-[45px] max-[767px]:leading-[30px]">
                          {item.title}
                        </h2>

                        <p className="-mt-[10px] mb-5 font-body text-[16px] font-normal leading-[1.8571428571] text-[#A1A1AA]">
                          {item.text}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-[30px] px-[10px] max-[767px]:mt-5">
                  <motion.div
                    className="flex items-center gap-[7px] font-body text-[12px] font-semibold uppercase tracking-[2.5px] text-[#6A9A1E]"
                    initial={{ opacity: 0, y: "100%" }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  >
                    <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#94C744]" />
                    <span>Operating Models</span>
                  </motion.div>
                </div>

                <div className="mt-5 grid grid-cols-3 px-[10px] py-[10px] max-[1024px]:grid-cols-1">
                  {operatingModels.map((model, index) => (
                    <article
                      key={`${model.key}-${index}`}
                      className={`flex flex-col justify-center border-y border-l border-[#A1A1AA] px-[50px] py-[50px] transition-colors duration-300 hover:bg-[#A1A1AA1A] max-[1024px]:px-[30px] max-[1024px]:py-[30px] ${
                        index === 2 ? "border-r" : "max-[1024px]:border-r"
                      } ${index > 0 ? "max-[1024px]:border-t-0" : ""}`}
                    >
                      <h2 className="mb-5 mt-0 font-heading text-[30px] font-semibold leading-[35px] text-white max-[1024px]:text-[25px] max-[1024px]:leading-[30px] max-[767px]:text-[20px] max-[767px]:leading-[25px]">
                        {model.key}
                      </h2>

                      <p className="-mt-[10px] mb-5 font-body text-[16px] font-normal leading-[1.8571428571] text-[#A1A1AA]">
                        {model.name}
                      </p>

                      <p className="-mt-[10px] mb-5 font-body text-[16px] font-normal leading-[1.8571428571] text-[#A1A1AA]">
                        {model.text}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-[18%_82%] max-[1024px]:grid-cols-[32%_68%] max-[767px]:grid-cols-1">
                  <div className="mb-5 px-[10px]">
                    <Link
                      href="/contact/"
                      className="inline-flex items-center justify-center rounded-full bg-[#6A9A1E] px-[30px] py-4 font-body text-[16px] font-normal leading-none text-white transition-colors duration-300"
                    >
                      Partner With Us →
                    </Link>
                  </div>

                  <div className="mb-5 px-[10px]">
                    <Link
                      href="/contact/"
                      className="inline-flex items-center justify-center rounded-full border border-[#FFFFFF54] bg-transparent px-[30px] py-4 font-body text-[16px] font-normal leading-none text-white transition-colors duration-300"
                    >
                      Request a Demo →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}