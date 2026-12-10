import Poster from "./Poster";

function MovieCard({ movie, isFavorite, onToggleFavorite, onOpen }) {
  return (
    <article className="movie-card">
      <div className="movie-image-container">
        <button
          type="button"
          className="poster-btn"
          onClick={() => onOpen(movie)}
          aria-label={`View details for ${movie.title}`}
        >
          <Poster movie={movie} />
        </button>

        <button
          type="button"
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(movie.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
        >
          {isFavorite ? "❤️" : "♡"}
        </button>
      </div>

      <div className="movie-info">
        <h2>{movie.title}</h2>
        <div className="movie-meta">
          <span>{movie.year}</span>
          <span>{movie.category}</span>
        </div>
        <button type="button" className="favorite-text-btn" onClick={() => onToggleFavorite(movie.id)}>
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </article>
  );
}

export default MovieCard;
