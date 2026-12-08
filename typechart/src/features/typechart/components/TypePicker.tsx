"use client";

import { MotionConfig, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { TYPE_NAMES, type RelationsMap, type TypeName } from "@/lib/types";
import { getWeaknesses } from "@/lib/weaknesses";
import TypeCard from "./TypeCard";
import WeaknessPanel from "./WeaknessPanel";

const MAX_SELECTED = 2;

/** The small coloured lights next to the lens. */
function IndicatorLights({
  active,
  x4,
  x2,
}: {
  active: boolean;
  x4: boolean;
  x2: boolean;
}) {
  const lights = [
    { color: "#ff3b3b", on: x4, label: "4× weakness found" },
    { color: "#ffd93b", on: x2, label: "2× weakness found" },
    { color: "#4bd66b", on: active && !x4 && !x2, label: "No weaknesses" },
  ];
  return (
    <div className="flex gap-2 self-start pt-1">
      {lights.map((l) => (
        <motion.span
          key={l.color}
          title={l.label}
          className="indicator-light block h-4 w-4 rounded-full sm:h-5 sm:w-5"
          style={{ background: l.color }}
          animate={{ opacity: l.on ? 1 : 0.35, scale: l.on ? 1 : 0.9 }}
          transition={{ duration: 0.25 }}
        />
      ))}
    </div>
  );
}

export default function TypePicker({ relations }: { relations: RelationsMap }) {
  const [selected, setSelected] = useState<TypeName[]>([]);

  const toggle = (type: TypeName) =>
    setSelected((prev) => {
      if (prev.includes(type)) return prev.filter((t) => t !== type);
      // A third pick replaces the oldest one.
      return [...prev, type].slice(-MAX_SELECTED);
    });

  const weaknesses = useMemo(
    () => getWeaknesses(relations, selected),
    [relations, selected],
  );
  const hasSelection = selected.length > 0;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="pokedex rounded-[2rem] p-4 sm:p-6"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 24 }}
      >
        {/* Top bar: lens, lights and title. */}
        <div className="flex items-center gap-3 sm:gap-4">
          <motion.div
            key={selected.join("-")}
            aria-hidden
            className="lens h-14 w-14 shrink-0 rounded-full sm:h-20 sm:w-20"
            initial={{ filter: "brightness(1.8)" }}
            animate={{ filter: "brightness(1)" }}
            transition={{ duration: 0.6 }}
          />
          <IndicatorLights
            active={hasSelection}
            x4={weaknesses.x4.length > 0}
            x2={weaknesses.x2.length > 0}
          />
          <h1 className="title ml-auto font-display text-3xl tracking-tight sm:text-5xl">
            PokeTypes
          </h1>
        </div>
        <div className="pokedex-divider my-4 sm:my-5" aria-hidden />

        <WeaknessPanel selected={selected} weaknesses={weaknesses} />

        <p className="mt-4 text-center text-sm font-semibold text-white/85">
          Pick one or two types
        </p>

        <div
          role="group"
          aria-label="Pokémon types"
          className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3"
        >
          {TYPE_NAMES.map((type, i) => {
            const idx = selected.indexOf(type);
            return (
              <TypeCard
                key={type}
                type={type}
                index={i}
                slot={idx === -1 ? null : idx + 1}
                onToggle={toggle}
              />
            );
          })}
        </div>

        <div className="mt-5 flex justify-center">
          <motion.button
            type="button"
            onClick={() => setSelected([])}
            disabled={!hasSelection}
            whileTap={{ y: 3 }}
            className="device-button rounded-full px-8 py-2 text-sm font-bold tracking-widest text-white uppercase disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear
          </motion.button>
        </div>
      </motion.div>
    </MotionConfig>
  );
}
