import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/pokemon";
const LIMIT = 20;

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [search, setSearch] = useState("");
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const chargerPokemons = async () => {
      setLoading(true);
      setError("");

      try {
        const reponse = await fetch(`${API_URL}?limit=${LIMIT}&offset=${offset}`);
        if (!reponse.ok) {
          throw new Error("Impossible de charger les Pokémon depuis le serveur.");
        }

        const donnees = await reponse.json();
        const liste = Array.isArray(donnees) ? donnees : donnees.results || [];

        const pokemonsFormates = liste.map((item, index) => {
          const idExtrait =
              item.id ||
              Number(item.url?.split("/").filter(Boolean).pop()) ||
              offset + index + 1;

          return {
            id: idExtrait,
            name: item.name,
            image:
                item.image ||
                `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${idExtrait}.png`,
          };
        });

        setPokemons(pokemonsFormates);
      } catch (err) {
        setError(err.message || "Erreur de connexion au backend.");
      } finally {
        setLoading(false);
      }
    };

    chargerPokemons();
  }, [offset]);

  const ouvrirDetails = async (pokemon) => {
    setSelectedPokemon(pokemon);
    setLoadingDetails(true);
    try {
      const reponse = await fetch(`${API_URL}/${pokemon.id}`);
      if (reponse.ok) {
        const details = await reponse.json();
        setSelectedPokemon((prev) => ({
          ...prev,
          height: details.height,
          weight: details.weight,
          types: Array.isArray(details.types)
              ? details.types
                  .map((t) => (typeof t === "string" ? t : t.type?.name))
                  .filter(Boolean)
              : [],
        }));
      }
    } catch {
    } finally {
      setLoadingDetails(false);
    }
  };

  const filteredPokemons = pokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  const pageActuelle = Math.floor(offset / LIMIT) + 1;

  return (
      <div className="app">
        <header className="navbar">
          <h1>Pokémon</h1>

          <input
              type="text"
              placeholder="Rechercher un Pokémon..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
          />
        </header>

        <main>
          {error && (
              <p style={{ color: "#ffffff", marginBottom: "1rem" }}>{error}</p>
          )}

          {loading ? (
              <p style={{ color: "#ffffff" }}>Chargement en cours...</p>
          ) : (
              <>
                <div className="pokemon-container">
                  {filteredPokemons.map((pokemon) => (
                      <div
                          className="pokemon-card"
                          key={pokemon.id}
                          onClick={() => ouvrirDetails(pokemon)}
                      >
                        <div className="pokemon-image">
                          <img src={pokemon.image} alt={pokemon.name} />
                        </div>

                        <div className="pokemon-info">
                          <h3>{pokemon.name}</h3>
                          <p>id: {pokemon.id}</p>
                        </div>
                      </div>
                  ))}
                </div>

                <div className="pagination">
                  <button
                      type="button"
                      className="pagination-btn"
                      disabled={offset === 0 || loading}
                      onClick={() => setOffset((prev) => Math.max(0, prev - LIMIT))}
                  >
                    Précédent
                  </button>

                  <span className="pagination-info">Page {pageActuelle}</span>

                  <button
                      type="button"
                      className="pagination-btn"
                      disabled={loading}
                      onClick={() => setOffset((prev) => prev + LIMIT)}
                  >
                    Suivant
                  </button>
                </div>
              </>
          )}

          {selectedPokemon && (
              <div className="modal-backdrop" onClick={() => setSelectedPokemon(null)}>
                <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                  <button
                      type="button"
                      className="modal-close"
                      onClick={() => setSelectedPokemon(null)}
                  >
                    Fermer
                  </button>
                  <img
                      src={selectedPokemon.image}
                      alt={selectedPokemon.name}
                      className="modal-image"
                  />
                  <h2>{selectedPokemon.name}</h2>
                  <p className="modal-id">id: {selectedPokemon.id}</p>
                  {loadingDetails ? (
                      <p>Chargement des détails...</p>
                  ) : (
                      <div className="modal-details">
                        {selectedPokemon.types?.length > 0 && (
                            <p>
                              <strong>Types :</strong> {selectedPokemon.types.join(", ")}
                            </p>
                        )}
                        {typeof selectedPokemon.height === "number" && (
                            <p>
                              <strong>Taille :</strong> {(selectedPokemon.height / 10).toFixed(1)} m
                            </p>
                        )}
                        {typeof selectedPokemon.weight === "number" && (
                            <p>
                              <strong>Poids :</strong> {(selectedPokemon.weight / 10).toFixed(1)} kg
                            </p>
                        )}
                      </div>
                  )}
                </div>
              </div>
          )}
        </main>
      </div>
  );
}

export default App;