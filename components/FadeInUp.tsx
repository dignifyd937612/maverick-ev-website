"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type FadeInUpProps = {
  children: ReactNode;
  className?: string;
};

export default function FadeInUp({ children, className }: FadeInUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: "100%" }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
