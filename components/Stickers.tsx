"use client";

import type { ReactNode, RefObject } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DraggableStickerProps {
  children: ReactNode;
  className?: string;
  /** Resting tilt in degrees. */
  rotate?: number;
  /** Entry delay in seconds. */
  delay?: number;
  /** Element the sticker can be dragged around inside. */
  bounds?: RefObject<HTMLElement | null>;
  label: string;
}

/** Wraps any sticker so it pops in, wobbles on hover and can be dragged around the canvas. */
export function DraggableSticker({
  children,
  className,
  rotate = 0,
  delay = 0,
  bounds,
  label,
}: DraggableStickerProps) {
  return (
    <motion.div
      drag
      dragConstraints={bounds}
      dragElastic={0.12}
      dragTransition={{ power: 0.25, timeConstant: 220 }}
      initial={{ opacity: 0, scale: 0.4, rotate: rotate - 20 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ type: "spring", stiffness: 180, damping: 14, delay }}
      whileHover={{ scale: 1.06, rotate: rotate + 4 }}
      whileDrag={{ scale: 1.12, rotate: rotate - 3, zIndex: 50 }}
      data-cursor-label="DRAG"
      aria-label={label}
      role="img"
      className={cn("sticker absolute z-20 cursor-grab touch-none select-none active:cursor-grabbing", className)}
    >
      {children}
    </motion.div>
  );
}

/** Paper cup of chiya with curling steam. */
export function ChiyaCup() {
  return (
    <svg viewBox="0 0 80 110" className="h-24 w-[4.5rem]" aria-hidden="true">
      <g className="steam" fill="none" stroke="#7d81ff" strokeWidth="3" strokeLinecap="round">
        <path d="M32 22 C 26 15, 38 11, 32 3">
          <animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0 4; 0 -3" dur="2.4s" repeatCount="indefinite" />
        </path>
        <path d="M46 22 C 40 15, 52 11, 46 3">
          <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0 4; 0 -3" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
        </path>
      </g>
      {/* lid */}
      <rect x="12" y="26" width="56" height="10" rx="4" fill="#1d1b5e" />
      <rect x="16" y="22" width="48" height="7" rx="3" fill="#2c2a86" />
      {/* cup */}
      <path d="M16 36 L64 36 L58 104 L22 104 Z" fill="#ffffff" stroke="#1d1b5e" strokeWidth="2.5" strokeLinejoin="round" />
      {/* sleeve */}
      <path d="M18.5 56 L61.5 56 L59.3 82 L20.7 82 Z" fill="#ff5a1f" />
      <text x="40" y="73" textAnchor="middle" fontSize="11" fontStyle="italic" fontWeight="700" fill="#ffffff" fontFamily="Georgia, serif">
        chiya
      </text>
    </svg>
  );
}
