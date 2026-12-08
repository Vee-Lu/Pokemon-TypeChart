import {
  TYPE_NAMES,
  isTypeName,
  type DefensiveRelations,
  type RelationsMap,
  type TypeName,
} from "./types";

const API = "https://pokeapi.co/api/v2";
const ONE_DAY = 60 * 60 * 24;

interface NamedResource {
  name: string;
  url: string;
}

interface TypeResponse {
  name: string;
  damage_relations: {
    double_damage_from: NamedResource[];
    half_damage_from: NamedResource[];
    no_damage_from: NamedResource[];
  };
}

/** PokeAPI also lists "stellar" etc., so keep only the 18 battle types. */
const toTypeNames = (list: NamedResource[]): TypeName[] =>
  list.map((r) => r.name).filter(isTypeName);

export async function getType(name: TypeName): Promise<DefensiveRelations> {
  const res = await fetch(`${API}/type/${name}`, {
    next: { revalidate: ONE_DAY },
  });
  if (!res.ok) {
    throw new Error(`PokeAPI /type/${name} failed with ${res.status}`);
  }
  const data = (await res.json()) as TypeResponse;
  const dr = data.damage_relations;
  return {
    doubleFrom: toTypeNames(dr.double_damage_from),
    halfFrom: toTypeNames(dr.half_damage_from),
    noneFrom: toTypeNames(dr.no_damage_from),
  };
}

export async function getAllTypeRelations(): Promise<RelationsMap> {
  const entries = await Promise.all(
    TYPE_NAMES.map(async (name) => [name, await getType(name)] as const),
  );
  return Object.fromEntries(entries) as RelationsMap;
}
