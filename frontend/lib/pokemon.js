// Utilisé uniquement côté serveur.
import { API_URL, LIMIT } from "./config";

export async function getPokemons(offset) {
  const reponse = await fetch(`${API_URL}?limit=${LIMIT}&offset=${offset}`, {
    cache: "no-store",
  });
  if (!reponse.ok) {
    throw new Error("Impossible de charger les Pokémon depuis le serveur.");
  }

  const donnees = await reponse.json();
  const liste = Array.isArray(donnees) ? donnees : donnees.results || [];

  return liste.map((item, index) => {
    const id =
      item.id ||
      Number(item.url?.split("/").filter(Boolean).pop()) ||
      offset + index + 1;

    return {
      id,
      name: item.name,
      image:
        item.image ||
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });
}
