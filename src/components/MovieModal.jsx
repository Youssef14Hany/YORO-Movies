import { useEffect, useRef } from "react";
import Poster from "./Poster";

function MovieModal({ movie, isFavorite, onToggleFavorite, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close details">✕</button>
        <div className="modal-poster"><Poster movie={movie} /></div>
        <div className="modal-body">
          <p className="hero-label">{movie.category.toUpperCase()}</p>
          <h2 id="modal-title">{movie.title}</h2>
          {movie.subtitle && <p className="modal-sub">{movie.subtitle}</p>}
          <div className="modal-facts">
            <span>{movie.year}</span>
            <span>{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</span>
          </div>
          <p className="modal-synopsis">{movie.synopsis}</p>
          <dl className="modal-list">
            <dt>Director</dt><dd>{movie.director}</dd>
            <dt>Genres</dt>
            <dd className="genre-list">{movie.genres.map((g) => <span key={g} className="genre-tag">{g}</span>)}</dd>
          </dl>
          <button type="button" className={`primary-btn modal-fav ${isFavorite ? "is-fav" : ""}`} aria-pressed={isFavorite} onClick={() => onToggleFavorite(movie.id)}>
            {isFavorite ? "❤️ In your favorites" : "♡ Add to favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
