import "./App.css";

function App() {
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
  ];

  return (
    <div className="app">

      <header className="navbar">
        <h1>Pokémon</h1>
      </header>

      <main>
        <div className="pokemon-container">
          {pokemons.map((pokemon) => (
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