"use client";

import { useAnimate, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/* ---------- Big blue lens ---------- */

// Every filter uses the same functions so framer-motion can tween between them.
const LENS_OFF = "brightness(0.55) saturate(0.6)";
const LENS_ON = "brightness(1.1) saturate(1.1)";
const LENS_FLASH = "brightness(1.8) saturate(1.2)";

/**
 * The lens is dark while nothing is selected, blinks three times whenever a
 * type is clicked (`pulse` changes), then stays lit until the selection is
 * cleared.
 */
export function Lens({ lit, pulse }: { lit: boolean; pulse: number }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!scope.current) return;
    if (!lit) {
      animate(scope.current, { filter: LENS_OFF }, { duration: 0.3 });
    } else if (reduceMotion) {
      animate(scope.current, { filter: LENS_ON }, { duration: 0.2 });
    } else {
      animate(
        scope.current,
        { filter: [LENS_FLASH, LENS_OFF, LENS_FLASH, LENS_OFF, LENS_FLASH, LENS_ON] },
        { duration: 0.8, ease: "linear" },
      );
    }
  }, [lit, pulse, reduceMotion, animate, scope]);

  return (
    <div
      ref={scope}
      aria-hidden
      className="lens h-14 w-14 shrink-0 rounded-full sm:h-20 sm:w-20"
      style={{ filter: LENS_OFF }}
    />
  );
}

/* ---------- Small indicator lights ---------- */

// A random light blinks every 1.2–3.2 s, never the same light twice in a row,
// and any light that hasn't blinked for 7 s goes next. Each light ends up
// blinking roughly every 4–7 s, so it feels alive without becoming a rhythm.
const GAP_MIN_MS = 1200;
const GAP_MAX_MS = 3200;
const MAX_IDLE_MS = 7000;
const DOUBLE_BLINK_CHANCE = 0.3;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

function useRandomBlinks(count: number) {
  const [blinks, setBlinks] = useState(() => Array<number>(count).fill(0));
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const lastBlink = Array<number>(count).fill(Date.now());
    let previous = -1;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const now = Date.now();
      // The light that has waited longest, if it's overdue…
      const stalest = lastBlink.indexOf(Math.min(...lastBlink));
      let next = stalest;
      if (now - lastBlink[stalest] <= MAX_IDLE_MS) {
        // …otherwise any light except the one that just blinked.
        do next = Math.floor(Math.random() * count);
        while (count > 1 && next === previous);
      }

      lastBlink[next] = now;
      previous = next;
      setBlinks((b) => b.map((n, i) => (i === next ? n + 1 : n)));
      timer = setTimeout(tick, randomBetween(GAP_MIN_MS, GAP_MAX_MS));
    };

    timer = setTimeout(tick, randomBetween(GAP_MIN_MS, GAP_MAX_MS));
    return () => clearTimeout(timer);
  }, [count, reduceMotion]);

  return blinks;
}

function IndicatorLight({
  color,
  on,
  label,
  blink,
}: {
  color: string;
  on: boolean;
  label: string;
  blink: number;
}) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const rest = { opacity: on ? 1 : 0.35, scale: on ? 1 : 0.9 };

  // Settle into the on/off state whenever it changes.
  useEffect(() => {
    if (scope.current) animate(scope.current, rest, { duration: 0.25 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);

  // A blink flashes a dim light on, or dips a lit light off, then returns.
  useEffect(() => {
    if (blink === 0 || !scope.current) return;
    const flash = on ? { opacity: 0.3, scale: 0.95 } : { opacity: 1, scale: 1.08 };
    const twice = Math.random() < DOUBLE_BLINK_CHANCE;
    const opacity = twice
      ? [rest.opacity, flash.opacity, rest.opacity, flash.opacity, rest.opacity]
      : [rest.opacity, flash.opacity, rest.opacity];
    const scale = twice
      ? [rest.scale, flash.scale, rest.scale, flash.scale, rest.scale]
      : [rest.scale, flash.scale, rest.scale];
    animate(scope.current, { opacity, scale }, { duration: twice ? 0.4 : 0.22, ease: "linear" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blink]);

  return (
    <span
      ref={scope}
      title={label}
      className="indicator-light block h-4 w-4 rounded-full sm:h-5 sm:w-5"
      style={{ background: color, opacity: rest.opacity, transform: `scale(${rest.scale})` }}
    />
  );
}

/**
 * The small coloured lights next to the lens. Their steady on/off state still
 * reports the weaknesses; on top of that they blink at random to look alive.
 */
export function IndicatorLights({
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
  const blinks = useRandomBlinks(lights.length);

  return (
    <div className="flex gap-2 self-start pt-1">
      {lights.map((l, i) => (
        <IndicatorLight key={l.color} {...l} blink={blinks[i]} />
      ))}
    </div>
  );
}
