"use client";

import { useRouter } from "next/navigation";

export default function Pagination({ page }) {
  const router = useRouter();

  return (
    <div className="pagination">
      <button
        type="button"
        className="pagination-btn"
        disabled={page === 1}
        onClick={() => router.push(`/?page=${page - 1}`)}
      >
        Précédent
      </button>

      <span className="pagination-info">Page {page}</span>

      <button
        type="button"
        className="pagination-btn"
        onClick={() => router.push(`/?page=${page + 1}`)}
      >
        Suivant
      </button>
    </div>
  );
}
