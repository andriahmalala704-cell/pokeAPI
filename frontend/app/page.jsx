// Server Component
import { Suspense } from "react";
import { SearchProvider } from "@/components/SearchProvider";
import SearchBar from "@/components/SearchBar";
import PokemonList from "@/components/PokemonList";

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);

  return (
    <SearchProvider>
      <div className="app">
        <header className="navbar">
          <h1>Pokémon</h1>
          <SearchBar />
        </header>

        <main>
          <Suspense
            key={page}
            fallback={<p style={{ color: "#ffffff" }}>Chargement en cours...</p>}
          >
            <PokemonList page={page} />
          </Suspense>
        </main>
      </div>
    </SearchProvider>
  );
}
