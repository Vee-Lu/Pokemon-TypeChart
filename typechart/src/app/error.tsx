"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-3xl">Couldn&apos;t reach PokeAPI</h1>
      <p className="text-white/70">Check your connection and try again.</p>
      <button
        type="button"
        onClick={reset}
        className="rounded-full bg-white/10 px-6 py-2 font-semibold hover:bg-white/20"
      >
        Try again
      </button>
    </main>
  );
}
