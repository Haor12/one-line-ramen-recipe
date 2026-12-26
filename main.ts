// One-line ramen recipe (<=200 chars), printed verbatim.
const recipe = "Simmer 700ml water with garlic, ginger, 1 tbsp miso and 1 tsp sesame oil 8 min, cook fresh noodles 2 min in it, top with egg, spring onion, nori and chilli crisp, finish with lime.";
if (recipe.length > 200 || recipe.includes("\n")) throw new Error("recipe must be one line <=200 chars");
console.log(recipe);
