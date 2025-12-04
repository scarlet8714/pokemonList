export default async function () {
  const result = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10000");
  const data = await result.json();
  return data.results;
}
