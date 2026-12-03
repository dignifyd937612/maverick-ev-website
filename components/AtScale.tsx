
"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const infrastructureItems = Array.from(
  { length: 6 },
  () => "EV CHARGING INFRASTRUCTURE"
);

const fleetItems = Array.from(
  { length: 6 },
  () => "FLEET MANAGEMENT"
);

function Ticker({
  items,
  outlined = false,
  x,
}: {
  items: string[];
  outlined?: boolean;
  x: MotionValue<string>;
}) {
  return (
    <div className="w-full overflow-hidden py-[18px]">
      <motion.div
        className="flex w-max items-center"
        style={{ x }}
        aria-hidden="true"
      >
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className={
              outlined
                ? "mx-[30px] shrink-0 font-heading text-[clamp(80px,10vw,180px)] font-bold leading-[0.9] whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1px_#FFFFFF26]"
                : "mx-[30px] shrink-0 font-heading text-[clamp(80px,10vw,180px)] font-bold leading-[0.9] whitespace-nowrap text-[#EAF2D8] uppercase"
            }
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function AtScale() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const infrastructureX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", "-35vw"]
  );

  const fleetX = useTransform(
    scrollYProgress,
    [0, 1],
    ["-35vw", "0vw"]
  );

  return (
    <section
      ref={sectionRef}
      id="at-scale"
      className="w-full overflow-hidden bg-black py-[80px] max-[767px]:py-[35px]"
    >
      <div className="mx-auto mb-[35px] w-full max-w-[1300px] px-[10px] text-center max-[767px]:mb-5">
        <p className="font-body text-[12px] font-semibold tracking-[2.5px] text-[#94C744] uppercase max-[767px]:text-[10px]">
          What We Build — At Scale
        </p>
      </div>

      <Ticker
        items={infrastructureItems}
        x={infrastructureX}
      />

      <Ticker
        items={fleetItems}
        outlined
        x={fleetX}
      />

      <div className="mt-[25px] flex items-center justify-center gap-8 font-body text-[12px] font-semibold tracking-[2px] text-[#A1A1AA] uppercase max-[767px]:gap-4 max-[767px]:text-[9px]">
        <span>01 — Infrastructure</span>
        <span className="text-[#94C744]">•</span>
        <span>02 — Technology</span>
      </div>
    </section>
  );
}
