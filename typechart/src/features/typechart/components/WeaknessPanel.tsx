"use client";

import { AnimatePresence, motion } from "framer-motion";
import { capitalize, type TypeName } from "@/lib/types";
import type { Weaknesses } from "@/lib/weaknesses";
import TypeIcon from "./TypeIcon";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

// Entries "blip" onto the screen like an old LCD drawing them in.
const entry = {
  hidden: { opacity: 0, x: -6 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.12, ease: "linear" as const },
  },
};

function WeaknessRow({
  multiplier,
  types,
}: {
  multiplier: 2 | 4;
  types: TypeName[];
}) {
  if (types.length === 0) return null;

  return (
    <div className="flex items-start gap-3">
      <span
        className={`screen-badge mt-0.5 shrink-0 ${multiplier === 4 ? "is-x4" : ""}`}
        aria-label={`${multiplier} times damage`}
      >
        {multiplier}×
      </span>
      <motion.ul
        variants={list}
        initial="hidden"
        animate="show"
        className="flex flex-wrap gap-x-4 gap-y-2"
      >
        {types.map((t) => (
          <motion.li key={t} variants={entry} className="flex items-center gap-1.5">
            <TypeIcon type={t} size={24} className="retro-icon" />
            {capitalize(t)}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

export default function WeaknessPanel({
  selected,
  weaknesses,
}: {
  selected: TypeName[];
  weaknesses: Weaknesses;
}) {
  const key = selected.join("-") || "empty";
  const none = weaknesses.x4.length === 0 && weaknesses.x2.length === 0;

  return (
    <div className="screen-bezel relative rounded-xl px-3 py-4 sm:px-4 sm:py-5">
      {/* Dots sit centred inside the top padding so the top border band
          matches the bottom one instead of adding extra height. */}
      <div
        className="absolute inset-x-0 top-0 flex h-4 items-center justify-center gap-3 sm:h-5"
        aria-hidden
      >
        <span className="h-2 w-2 rounded-full bg-[#dc0a2d]" />
        <span className="h-2 w-2 rounded-full bg-[#dc0a2d]" />
      </div>

      <div
        className="screen min-h-44 rounded-md p-4 font-pixel text-base sm:text-lg"
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          {selected.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid h-36 place-items-center text-center"
            >
              <span>
                SELECT A TYPE<span className="blink-cursor">_</span>
              </span>
            </motion.p>
          ) : (
            <motion.div
              key={key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center gap-2 screen-divider pb-2 text-lg sm:text-xl">
                {selected.map((t, i) => (
                  <span key={t} className="flex items-center gap-1.5">
                    {i > 0 && <span className="mr-1">/</span>}
                    <TypeIcon type={t} size={26} className="retro-icon" />
                    {t.toUpperCase()}
                  </span>
                ))}
              </div>
              <p className="text-sm opacity-80">WEAK TO:</p>
              <WeaknessRow multiplier={4} types={weaknesses.x4} />
              <WeaknessRow multiplier={2} types={weaknesses.x2} />
              {none && <p>NO WEAKNESSES!</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
