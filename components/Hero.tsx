
"use client";

import Link from "next/link";
import { motion } from "motion/react";

const categories = [
  "EV Infrastructure",
  "Fleet Technology",
  "Hardware + Software",
];

const marqueeItems = [
  "HARDWARE",
  "SOFTWARE",
  "PARTNERSHIP",
  "SCALE",
  "PRECISION",
  "EV INFRASTRUCTURE",
  "FLEET MANAGEMENT",
];

export default function Hero() {
  return (
    <section
      className="relative isolate -mt-[122px] w-full overflow-hidden bg-center bg-cover bg-no-repeat bg-scroll"
      style={{
        backgroundImage:
          "linear-gradient(0deg, #6A9A1E69 0%, #0A0C07 100%), url('/images/hero-background.webp')",
      }}
    >
      <div className="relative z-[2] pt-[300px] before:pointer-events-none before:absolute before:inset-0 before:z-0 before:bg-[linear-gradient(180deg,_#0A0C0759_0%,_#0A0C07C4_100%)] before:content-[''] max-[1024px]:pt-[200px]">
        <div className="relative z-[1] mx-auto w-full max-w-[1300px] px-[10px]">
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="-ml-[8.5px] mb-5 flex list-none flex-wrap items-center p-0"
          >
            {categories.map((category) => (
              <li
                key={category}
                className="mx-[8.5px] inline-flex items-center font-body text-[14px] font-semibold tracking-[2.2px] text-maverick-primary uppercase before:mr-2 before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-maverick-primary before:content-['']"
              >
                {category}
              </li>
            ))}
          </motion.ul>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="m-0 mb-5 p-0 font-heading text-[101px] font-bold leading-[105px] text-white uppercase max-[1024px]:text-[50px] max-[1024px]:leading-[55px] max-[767px]:text-[30px] max-[767px]:leading-[35px]"
          >
            Building the
            <br />
            <span className="whitespace-nowrap text-maverick-primary max-[767px]:whitespace-normal">
              Infrastructure Behind
            </span>
            <br />
            the Electric Future.
          </motion.h2>        

          <p className="m-0 mb-5 font-body text-[16px] font-normal leading-[1.5] text-maverick-accent">
            End-to-end EV infrastructure and technology solutions built for
            <br className="max-[767px]:hidden" />
            businesses, fleets and organisations ready to move forward.
          </p>

          <div className="grid grid-cols-[21%_79%] items-start max-[1024px]:grid-cols-[40%_60%] max-[767px]:grid-cols-1">
            <Link
              href="/contact/"
              className="inline-flex min-h-[48px] w-max items-center justify-center justify-self-start rounded-full bg-maverick-green-dark px-[30px] py-4 font-body text-[16px] font-normal leading-none whitespace-nowrap text-white transition-colors duration-300 hover:bg-maverick-primary"
            >
              Tell Us What You Need →
            </Link>

            <Link
              href="/solutions/"
              className="inline-flex min-h-[48px] w-max items-center justify-center justify-self-start rounded-full border border-[#FFFFFF54] bg-transparent px-[30px] py-4 font-body text-[16px] font-normal leading-none whitespace-nowrap text-white transition-colors duration-300 hover:border-maverick-primary max-[767px]:mt-[10px]"
            >
              Explore Solutions →
            </Link>
          </div>
        </div>

        <div className="relative z-[2] mt-[200px] overflow-hidden border-y border-[#FFFFFF36] bg-[linear-gradient(180deg,_#12160B9C_0%,_#0F0F11_100%)] py-5 max-[1024px]:mt-[50px]">
          <div className="flex w-max animate-marquee items-center">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex shrink-0 items-center font-sans text-[36px] font-bold tracking-[-0.04em] whitespace-nowrap text-[#FFFFFF26] uppercase after:mx-8 after:text-[20px] after:text-maverick-primary after:content-['•']"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
