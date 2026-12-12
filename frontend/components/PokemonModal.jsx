"use client";

import { useEffect, useState } from "react";

export default function PokemonModal({ pokemon, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const chargerDetails = async () => {
      try {
        const reponse = await fetch(`/api/pokemon/${pokemon.id}`, {
          signal: controller.signal,
        });
        if (!reponse.ok) {
          setError(`Détails indisponibles (erreur ${reponse.status}).`);
          return;
        }
        setDetails(await reponse.json());
      } catch (err) {
        if (err.name !== "AbortError") setError("Détails indisponibles.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    chargerDetails();
    return () => controller.abort();
  }, [pokemon.id]);

  const types = Array.isArray(details?.types)
      ? details.types
          .map((t) => (typeof t === "string" ? t : t.type?.name))
          .filter(Boolean)
      : [];

  return (
      <aside className="modal-card details-panel">
        <button type="button" className="modal-close" onClick={onClose}>
          Fermer
        </button>
        <img src={pokemon.image} alt={pokemon.name} className="modal-image" />
        <h2>{pokemon.name}</h2>
        <p className="modal-id">id: {pokemon.id}</p>
        {loading ? (
            <p>Chargement des détails...</p>
        ) : (
            <div className="modal-details">
              {error && <p>{error}</p>}
              {types.length > 0 && (
                  <p>
                    <strong>Types :</strong> {types.join(", ")}
                  </p>
              )}
              {typeof details?.height === "number" && (
                  <p>
                    <strong>Taille :</strong> {(details.height / 10).toFixed(1)} m
                  </p>
              )}
              {typeof details?.weight === "number" && (
                  <p>
                    <strong>Poids :</strong> {(details.weight / 10).toFixed(1)} kg
                  </p>
              )}
            </div>
        )}
      </aside>
  );
}