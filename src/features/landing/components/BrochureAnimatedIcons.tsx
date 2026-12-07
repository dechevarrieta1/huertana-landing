"use client";

import { motion } from "motion/react";
import type { CategoryPropertyBadge } from "../types/huertana.types";
import { BrochureMedallion } from "./BrochureIcons";

export { BrochureSvgGlyph, BrochureMedallion, BrochureContactIcon } from "./BrochureIcons";

interface FloatingPropertyPillProps {
  badge: CategoryPropertyBadge;
  index: number;
  positionClass: string;
}

export function FloatingPropertyPill({
  badge,
  index,
  positionClass,
}: FloatingPropertyPillProps) {
  return (
    <motion.div
      initial={false}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -4, 0],
      }}
      transition={{
        y: {
          duration: 3.6 + index * 0.35,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.25,
        },
      }}
      whileHover={{ scale: 1.04, y: -3 }}
      className={`group z-20 ${positionClass}`}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-white/85 bg-[#FFFDF8]/82 backdrop-blur-2xl py-1.5 pl-1.5 pr-4 shadow-[0_12px_32px_rgba(27,27,27,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]">
        <motion.span
          whileHover={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 0.4 }}
          className="inline-flex shrink-0"
        >
          <BrochureMedallion
            kind={badge.icon}
            variant={index}
            sizeClass="h-9 w-9"
            iconClass="h-5.5 w-5.5"
          />
        </motion.span>

        <div className="min-w-0">
          <span className="block font-ui text-[11px] font-bold tracking-wide text-[#1B1B1B] leading-tight md:whitespace-nowrap">
            {badge.label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
