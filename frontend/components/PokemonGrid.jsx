"use client";

import { useState } from "react";
import { useSearch } from "./SearchProvider";
import PokemonModal from "./PokemonModal";

export default function PokemonGrid({ pokemons }) {
    const { search } = useSearch();
    const [selected, setSelected] = useState(null);

    const filtered = pokemons.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="content-layout">
            <div className="pokemon-container">
                {filtered.map((pokemon) => (
                    <div
                        className="pokemon-card"
                        key={pokemon.id}
                        onClick={() => setSelected(pokemon)}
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

            {selected && (
                <PokemonModal
                    key={selected.id}
                    pokemon={selected}
                    onClose={() => setSelected(null)}
                />
            )}
        </div>
    );
}