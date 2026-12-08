
"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type FadeInUpProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function FadeInUp({
  children,
  className = "",
  delay = 0.1,
}: FadeInUpProps) {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <motion.div
        className="flow-root"
        initial={{
          opacity: 0,
          y: "65%",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 1.05,
          ease: [0.22, 1, 0.36, 1],
          delay,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
