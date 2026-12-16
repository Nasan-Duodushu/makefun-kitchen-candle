import { mkdir, writeFile } from "node:fs/promises";

const recipe = `Frosted Mahogany Woods (about 200 g, inspired by the public Mahogany Teakwood notes, not its formula)
For one 70 mm jar: soy wax 180 g; fragrance oils: mahogany 6 g, black teakwood 5 g, dark oak 3 g, frosted lavender 2 g (16 g total, about 9% load); one cotton wick sized for a 70 mm jar (about 1 g), centred and held straight.
Melt wax in a bain-marie to 70 C. Off the heat, cool to 60 C, stir in the fragrance for 2 minutes, then pour slowly at about 55 C. Leave undisturbed 24 hours, then cure 7 to 14 days before the first burn; the frosted lavender lifts the woods like cold air through a cabin door.
Safety: trim the wick to 5 mm before each burn, burn on a heatproof surface, and never leave it unattended.`;

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe.length);
