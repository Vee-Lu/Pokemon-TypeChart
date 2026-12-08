import { TYPE_NAMES, type RelationsMap, type TypeName } from "./types";

export interface Weaknesses {
  x4: TypeName[];
  x2: TypeName[];
}

/** Damage multiplier of one attacking type against one defending type. */
export function multiplier(
  relations: RelationsMap,
  attacker: TypeName,
  defender: TypeName,
): number {
  const r = relations[defender];
  if (r.noneFrom.includes(attacker)) return 0;
  if (r.doubleFrom.includes(attacker)) return 2;
  if (r.halfFrom.includes(attacker)) return 0.5;
  return 1;
}

/**
 * Weaknesses of a single- or dual-type defender. Multipliers from both
 * types are multiplied, so an immunity on one type cancels a weakness on
 * the other, and a resistance turns it back to neutral.
 */
export function getWeaknesses(
  relations: RelationsMap,
  selected: readonly TypeName[],
): Weaknesses {
  const result: Weaknesses = { x4: [], x2: [] };
  if (selected.length === 0) return result;

  for (const attacker of TYPE_NAMES) {
    const total = selected.reduce(
      (acc, defender) => acc * multiplier(relations, attacker, defender),
      1,
    );
    if (total >= 4) result.x4.push(attacker);
    else if (total >= 2) result.x2.push(attacker);
  }
  return result;
}
