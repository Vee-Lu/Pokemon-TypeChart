import TypePicker from "@/features/typechart/components/TypePicker";
import { getAllTypeRelations } from "@/lib/pokeapi";

// Type matchups rarely change, so refresh the cached PokeAPI data once a day.
export const revalidate = 86400;

export default async function Home() {
  const relations = await getAllTypeRelations();

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-6 px-3 py-6 sm:px-4 sm:py-12">
      <TypePicker relations={relations} />

      <footer className="mt-auto text-center text-xs text-white/40">
        Type data from{" "}
        <a
          href="https://pokeapi.co"
          className="underline hover:text-white/70"
          target="_blank"
          rel="noopener noreferrer"
        >
          PokeAPI
        </a>
      </footer>
    </main>
  );
}
