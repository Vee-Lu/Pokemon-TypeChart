# PokeTypes

A remaster of the original PokeTypes (plain HTML/CSS/JS) as a Next.js + TypeScript app with a Pokédex look. The app is in `typechart/`.

## Features
- Pick 1 or 2 types, for single-type or dual-type Pokémon.
- The Pokédex screen lists the weaknesses for that type combination, each marked **2×** or **4×**.
  - For dual types the multipliers are multiplied together, so an immunity (0×) on one type cancels a weakness on the other.
- Type data comes live from PokeAPI (`/type/{name}`) and is cached for a day.
- A Pokédex design with a red shell, lens, indicator lights and a green LCD screen. Type icons on the screen keep their own colour in a faded retro shade.
- Animations use Framer Motion and respect reduced motion.

## Commands (run from the repo root)
- `npm --prefix typechart run dev`: start the dev server at http://localhost:3000
- `npm --prefix typechart test`: run the unit tests
- `npm --prefix typechart run lint`: run lint
- `npm --prefix typechart run build`: make a production build

## Rules
- **Run the tests and lint before saying any change is done.**
- **Show me the changes before committing.** Don't commit until I say so.
- **Never push without asking.**
- **Keep the Pokédex design.** That includes the retro-shaded type icons on the screen.
- **Don't add features I didn't ask for.** If you think a feature would help the project, ask me first.
- **When there is a new change, if the localhost is not open, run the NPM steps and open the localhost in browser so I can see the changes**
