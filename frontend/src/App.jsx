import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const pokemons = [
    {
      id: 1,
      name: "Bulbizarre",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
    },
    {
      id: 2,
      name: "Herbizarre",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png"
    },
    {
      id: 3,
      name: "Florizarre",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png"
    },
    {
      id: 4,
      name: "Salamèche",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png"
    },
    {
      id: 5,
      name: "Reptincel",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png"
    },
    {
      id: 6,
      name: "Dracaufeu",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
    },
    {
      id: 7,
      name: "Carapuce",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png"
    },
    {
      id: 8,
      name: "Carabaffe",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png"
    },
    {
      id: 9,
      name: "Tortank",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png"
    },
    {
      id: 25,
      name: "Pikachu",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
    },
    {
      id: 133,
      name: "Évoli",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png"
    },
    {
      id: 150,
      name: "Mewtwo",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png"
    }
  ];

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
        <div className="pokemon-container">

          {filteredPokemons.map((pokemon) => (
            <div className="pokemon-card" key={pokemon.id}>

              <div className="pokemon-image">
                <img
                  src={pokemon.image}
                  alt={pokemon.name}
                />
              </div>

              <div className="pokemon-info">
                <h3>{pokemon.name}</h3>
                <p>id: {pokemon.id}</p>
              </div>

            </div>
          ))}

        </div>
      </main>

    </div>
  );
}

export default App;