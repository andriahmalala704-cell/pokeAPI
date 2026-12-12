// Server Component : charge les données sur le serveur
import { getPokemons } from "@/lib/pokemon";
import { LIMIT } from "@/lib/config";
import PokemonGrid from "./PokemonGrid";
import Pagination from "./Pagination";

export default async function PokemonList({ page }) {
  let pokemons = [];
  let error = "";

  try {
    pokemons = await getPokemons((page - 1) * LIMIT);
  } catch (err) {
    error = err.message || "Erreur de connexion au backend.";
  }

  return (
    <>
      {error && <p style={{ color: "#ffffff", marginBottom: "1rem" }}>{error}</p>}
      <PokemonGrid pokemons={pokemons} />
      <Pagination page={page} />
    </>
  );
}
