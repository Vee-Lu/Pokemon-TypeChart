import { describe, expect, it } from "vitest";
import type { RelationsMap } from "./types";
import { getWeaknesses } from "./weaknesses";

// Defensive relations for the types these tests use, as PokeAPI reports them.
const relations = {
  grass: {
    doubleFrom: ["fire", "ice", "poison", "flying", "bug"],
    halfFrom: ["water", "electric", "grass", "ground"],
    noneFrom: [],
  },
  flying: {
    doubleFrom: ["electric", "ice", "rock"],
    halfFrom: ["grass", "fighting", "bug"],
    noneFrom: ["ground"],
  },
  water: {
    doubleFrom: ["electric", "grass"],
    halfFrom: ["fire", "water", "ice", "steel"],
    noneFrom: [],
  },
  ground: {
    doubleFrom: ["water", "grass", "ice"],
    halfFrom: ["poison", "rock"],
    noneFrom: ["electric"],
  },
  fire: {
    doubleFrom: ["water", "ground", "rock"],
    halfFrom: ["fire", "grass", "ice", "bug", "steel", "fairy"],
    noneFrom: [],
  },
} as unknown as RelationsMap;

describe("getWeaknesses", () => {
  it("returns nothing when no type is selected", () => {
    expect(getWeaknesses(relations, [])).toEqual({ x4: [], x2: [] });
  });

  it("lists 2x weaknesses for a single type", () => {
    expect(getWeaknesses(relations, ["fire"])).toEqual({
      x4: [],
      x2: ["water", "ground", "rock"],
    });
  });

  it("finds 4x weaknesses for a dual type", () => {
    const { x4, x2 } = getWeaknesses(relations, ["grass", "flying"]);
    expect(x4).toEqual(["ice"]);
    expect(x2).toEqual(["fire", "poison", "flying", "rock"]);
  });

  it("lets an immunity cancel a weakness", () => {
    const { x4, x2 } = getWeaknesses(relations, ["water", "ground"]);
    expect(x4).toEqual(["grass"]);
    expect(x2).toEqual([]);
  });
});
