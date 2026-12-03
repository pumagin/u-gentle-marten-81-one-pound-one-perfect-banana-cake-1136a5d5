// One-Pound Banana Cake — writes the recipe to /output/entry.txt.
// Node 22, stdlib only. The output directory is mounted by the grader,
// so it is never removed — only its children are cleared first.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.OUT_DIR ?? "/output";

const recipe = `One-Pound Banana Cake

1 lb (454 g) each: plain flour, soft butter, caster sugar, shelled eggs (9), very ripe bananas.

Heat the oven to 170°C (325°F). Grease and line a 23 cm (9 in) round tin.
Mash the bananas with a fork, keeping a few lumps.
Cream the butter and sugar for 4 minutes until pale and fluffy. Beat in the eggs one at a time, then stir in the mashed bananas.
Fold in the flour in two batches, just until no dry streaks remain — do not overmix.
Pour into the tin, level the top, and bake 55–60 minutes until deep golden and a skewer comes out clean.
Cool in the tin 10 minutes, then turn out onto a rack. Serve warm: soft buttery crumb, deep caramel-sweet banana.

Variations: fold in 100 g dark chocolate chips, or add 1 tsp cinnamon and 80 g chopped walnuts.

Tips: use bananas black-spotted and soft — underripe fruit gives no flavour. Keep the oven shut for the first 40 minutes so the rise sets evenly. Weigh bananas peeled: extra keeps the crumb moist, too little dries it out.`;

mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
