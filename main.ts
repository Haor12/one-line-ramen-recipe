// One-line ramen recipe entrypoint: validate, then print verbatim.
const recipeText =
  "Simmer 700ml water with garlic, ginger, 1 tbsp miso and 1 tsp sesame oil 8 min, cook fresh noodles 2 min in it, top with egg, spring onion, nori and chilli crisp, finish with lime.";

function assertOneLine(text: string): void {
  if (text.trim().length === 0) throw new Error("recipe is empty");
  if (text.includes("\n")) throw new Error("recipe must be a single line");
  if (text.length > 200) throw new Error(`recipe is ${text.length} chars, limit is 200`);
}

assertOneLine(recipeText);
console.log(recipeText);
