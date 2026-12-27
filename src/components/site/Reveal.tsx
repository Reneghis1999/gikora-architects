"use client";

import { MotionConfig, motion } from "framer-motion";

import { cn } from "@/lib/utils";

const settle = [0.16, 1, 0.3, 1] as const;
const line = [0.65, 0, 0.15, 1] as const;

/** Apparition discrète au défilement (une seule fois). */
export default function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.9, delay, ease: settle }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/**
 * Image dévoilée par le trait : une ligne brune la traverse de gauche
 * à droite pendant que l'image se pose à son échelle définitive.
 * Le cadre doit fixer ses propres dimensions (aspect-ratio ou hauteur).
 */
export function RevealImage({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={cn("relative overflow-hidden", className)}
        initial="hidden"
        whileInView="shown"
        viewport={viewport}
      >
        <motion.div
          className="absolute inset-0 overflow-hidden"
          variants={{
            hidden: { clipPath: "inset(0% 100% 0% 0%)" },
            shown: { clipPath: "inset(0% 0% 0% 0%)" },
          }}
          transition={{ duration: 1.25, delay, ease: line }}
        >
          <motion.div
            className="absolute inset-0"
            variants={{ hidden: { scale: 1.12 }, shown: { scale: 1 } }}
            transition={{ duration: 1.7, delay, ease: settle }}
          >
            {children}
          </motion.div>
        </motion.div>
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-brand"
          variants={{
            hidden: { left: "0%", opacity: 1 },
            shown: { left: "100%", opacity: 1 },
          }}
          transition={{ duration: 1.25, delay, ease: line }}
        />
      </motion.div>
    </MotionConfig>
  );
}
