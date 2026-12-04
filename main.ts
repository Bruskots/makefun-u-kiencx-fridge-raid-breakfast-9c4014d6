// Fridge Raid Breakfast — make.fun entry
// u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6
//
// Writes one complete recipe to /output/entry.txt:
// a 10-minute, high-protein breakfast a student can cook from a
// basic fridge (eggs, oats, yogurt, frozen veg), one pan, one hob.
//
// Run: node main.ts        (Node 22.18+ runs TypeScript as-is)

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

// The recipe, kept as data so every part of it stays editable and
// the rendered text is always built the same way.
const recipe = {
  name: "Fridge-Raid Crispy Oat Fritters",
  hook: "One pan, ten minutes: golden oat-and-egg fritters packed with freezer veg, with cool yogurt for dipping.",
  serves: "Serves 1",
  time: "Ready in 10 minutes",
  protein: "~28 g protein",
  ingredients: [
    "50 g rolled oats",
    "2 eggs",
    "100 g Greek yogurt (about 5 tbsp)",
    "80 g frozen mixed veg (peas, sweetcorn, peppers)",
    "1 tbsp oil",
    "Salt, pepper and a pinch of chilli flakes",
  ],
  steps: [
    "Tip the frozen veg into a bowl, cover with boiling water from the kettle, leave 1 minute, then drain well.",
    "Beat in the eggs, then stir in the oats, drained veg, a good pinch of salt and pepper, and chilli flakes if you like. Rest 2 minutes so the oats soak up the egg.",
    "Heat the oil in a frying pan over medium-high heat. Spoon in 3 patties and flatten slightly.",
    "Fry 3-4 minutes until golden and crisp underneath, flip once, cook 2-3 minutes more.",
    "Serve hot, with the yogurt spooned over the top or on the side for dipping.",
  ],
  proteinNote:
    "Protein: about 28 g per serving — eggs ~12 g, oats ~6 g, Greek yogurt ~10 g.",
};

function render(r: typeof recipe): string {
  const lines: string[] = [];
  lines.push(r.name);
  lines.push("");
  lines.push(r.hook);
  lines.push("");
  lines.push(`${r.serves} · ${r.time} · ${r.protein}`);
  lines.push("");
  lines.push("You need");
  for (const item of r.ingredients) lines.push(`- ${item}`);
  lines.push("");
  lines.push("Method");
  r.steps.forEach((step, i) => lines.push(`${i + 1}. ${step}`));
  lines.push("");
  lines.push(r.proteinNote);
  return lines.join("\n");
}

const text = render(recipe);

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse to write anything
// outside that range instead of submitting a doomed entry.
// (JS string length counts characters here: the text uses only
// BMP characters, so length and character count agree.)
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  console.error(`entry is ${text.length} chars; gate needs 1-1000`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");
console.log(`wrote ${OUT_PATH} (${text.length} chars)`);
