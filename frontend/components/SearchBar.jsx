"use client";

import { useSearch } from "./SearchProvider";

export default function SearchBar() {
  const { search, setSearch } = useSearch();

  return (
    <input
      type="text"
      placeholder="Rechercher un Pokémon..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
