export const TYPE_NAMES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
] as const;

export type TypeName = (typeof TYPE_NAMES)[number];

/** Colours match the circle fill of each icon in /public/icons/types. */
export const TYPE_COLORS: Record<TypeName, string> = {
  normal: "#9099a1",
  fire: "#ff9c54",
  water: "#4d90d5",
  electric: "#f3d23b",
  grass: "#63bb5b",
  ice: "#74cec0",
  fighting: "#ce4069",
  poison: "#ab6ac8",
  ground: "#d97746",
  flying: "#92aade",
  psychic: "#f97176",
  bug: "#90c12c",
  rock: "#c7b78b",
  ghost: "#5269ac",
  dragon: "#096dc4",
  dark: "#5a5366",
  steel: "#5a8ea1",
  fairy: "#ec8fe6",
};

/** How a single defending type takes damage from attacking types. */
export interface DefensiveRelations {
  doubleFrom: TypeName[];
  halfFrom: TypeName[];
  noneFrom: TypeName[];
}

export type RelationsMap = Record<TypeName, DefensiveRelations>;

export const isTypeName = (value: string): value is TypeName =>
  (TYPE_NAMES as readonly string[]).includes(value);

export const capitalize = (name: string) =>
  name.charAt(0).toUpperCase() + name.slice(1);
