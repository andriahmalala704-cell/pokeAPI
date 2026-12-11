import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/pokemon";

function App() {
  const [search, setSearch] = useState("");
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const chargerPokemons = async () => {
      setLoading(true);
      setError("");

      try {
        const reponse = await fetch(`${API_URL}?limit=20&offset=0`);
        if (!reponse.ok) {
          throw new Error("Impossible de charger les Pokémon depuis le serveur.");
        }

        const donnees = await reponse.json();
        const liste = Array.isArray(donnees) ? donnees : donnees.results || [];

        const pokemonsFormates = liste.map((item, index) => {
          const idExtrait =
              item.id ||
              Number(item.url?.split("/").filter(Boolean).pop()) ||
              index + 1;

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
  }, []);

  const filteredPokemons = pokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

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
              <div className="pokemon-container">
                {filteredPokemons.map((pokemon) => (
                    <div className="pokemon-card" key={pokemon.id}>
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
          )}
        </main>
      </div>
  );
}

export default App;