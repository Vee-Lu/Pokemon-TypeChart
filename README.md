# Pokemon-TypeChart

A remaster of my old [PokeTypes](https://github.com/Vee-Lu/PokeTypes) project. The original used plain HTML, CSS and JavaScript. This version is rebuilt in **Next.js**, **TypeScript**, **Tailwind CSS** and **Framer Motion**, with a new Pokédex-style design.

## Features

- **Single or dual types:** pick one or two of the 18 types to match any Pokémon's typing. Clicking a third type replaces the oldest one.
- **2× and 4× weaknesses:** the screen lists every attacking type that hits for 4× or 2× damage. Dual-type multipliers are combined, so an immunity on one type cancels a weakness on the other. For example, Water/Ground is 4× weak to Grass but takes no damage from Electric.
- **Live PokeAPI data:** type matchups come from [PokeAPI](https://pokeapi.co) (`/type/{name}`). All 18 types are fetched once on the server and cached for a day.
- **Pokédex design:**
  - A red device with a blue lens that flashes when the selection changes.
  - Indicator lights: red for a 4× weakness, yellow for 2×, green for no weaknesses.
  - A retro LCD screen with scanlines, a pixel font and faded type icons.
  - Chunky type buttons that press in and light up in their type colour.
- **Animations:** entries appear on the screen one at a time, and the 4× badge blinks. Motion is reduced automatically if your system asks for it.
- **Responsive:** the type buttons show in 6 columns on desktop and 3 on phones.

## What changed from the original

| | Original PokeTypes | Remaster |
| --- | --- | --- |
| Stack | HTML, CSS, JavaScript | Next.js 16, React 19, TypeScript |
| Types selected | One | One or two |
| Weaknesses | 2× only | 2× and 4×, with dual-type maths |
| Data | One PokeAPI request per click | All 18 types fetched once and cached |
| Design | Static yellow page | Animated Pokédex device |

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone git@github.com:Vee-Lu/Pokemon-TypeChart.git
cd Pokemon-TypeChart/typechart
npm install
npm run dev
```

Then open http://localhost:3000. If port 3000 is busy, Next.js picks another one, and the terminal shows which.

From the repository root, you can also run:

```bash
npm --prefix typechart run dev
```

### Other commands

Run these inside `typechart/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server, which reloads when you save a file |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build (run `npm run build` first) |
| `npm test` | Runs the weakness-calculation tests with Vitest |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
typechart/
├── public/icons/types/          # SVG icon for each type
└── src/
    ├── app/                     # Next.js page, layout and global styles
    ├── lib/
    │   ├── types.ts             # The 18 type names and colours
    │   ├── pokeapi.ts           # PokeAPI fetching and caching
    │   └── weaknesses.ts        # 2× and 4× weakness calculation (+ tests)
    └── features/typechart/components/
        ├── TypePicker.tsx       # The Pokédex device and selection logic
        ├── TypeCard.tsx         # A type button
        └── WeaknessPanel.tsx    # The retro LCD screen
```

## Credits

Type data comes from [PokeAPI](https://pokeapi.co). Pokémon and type names are trademarks of Nintendo, Game Freak and The Pokémon Company. This is a fan project and isn't affiliated with them.
