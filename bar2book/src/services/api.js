export async function fetchRandomCocktail() {
  const res = await fetch("https://www.thecocktaildb.com/api/json/v1/1/random.php");
  if (!res.ok) throw new Error("Errore nel fetch della ricetta");
  const data = await res.json();
  return data?.drinks?.[0]; // { strDrink, strInstructions, strDrinkThumb, ... }
}
