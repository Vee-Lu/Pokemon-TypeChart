"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { TYPE_COLORS, capitalize, type TypeName } from "@/lib/types";
import TypeIcon from "./TypeIcon";

interface TypeCardProps {
  type: TypeName;
  /** 1 or 2 when selected, otherwise null. */
  slot: number | null;
  index: number;
  onToggle: (type: TypeName) => void;
}

/** A physical-looking Pokédex button that lights up in its type colour. */
export default function TypeCard({ type, slot, index, onToggle }: TypeCardProps) {
  const selected = slot !== null;

  return (
    <motion.button
      type="button"
      onClick={() => onToggle(type)}
      aria-pressed={selected}
      aria-label={`${capitalize(type)} type${selected ? `, selected as type ${slot}` : ""}`}
      style={{ "--type": TYPE_COLORS[type] } as CSSProperties}
      className={`type-button relative flex flex-col items-center gap-1.5 rounded-xl px-1 pt-3 pb-2 outline-none focus-visible:ring-4 focus-visible:ring-white/70 ${
        selected ? "is-selected" : ""
      }`}
      initial={{ opacity: 0, y: 10 }}
      // Selected buttons sit pressed into the device.
      animate={{ opacity: 1, y: selected ? 3 : 0 }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 30,
        opacity: { delay: index * 0.02 },
      }}
      whileHover={selected ? undefined : { y: -2 }}
      whileTap={{ y: 4 }}
    >
      <motion.span
        className="block"
        animate={selected ? { rotate: [0, -12, 12, 0] } : { rotate: 0 }}
        transition={{ duration: 0.4 }}
      >
        <TypeIcon type={type} size={40} className="drop-shadow" />
      </motion.span>
      <span className="text-xs font-bold tracking-wide text-white sm:text-sm">
        {capitalize(type)}
      </span>

      {selected && (
        <motion.span
          className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full border-2 border-[#222] bg-white text-xs font-bold text-[#222]"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
        >
          {slot}
        </motion.span>
      )}
    </motion.button>
  );
}
