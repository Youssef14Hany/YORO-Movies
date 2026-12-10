import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";

function Favorites({ movies, favoriteIds, onToggleFavorite, onClear, onOpen }) {
  const favoriteMovies = movies.filter((m) => favoriteIds.includes(m.id));

  return (
    <main className="favorites-page">
      <div className="page-header">
        <p className="hero-label">YOUR COLLECTION</p>
        <h1>My Favorites</h1>
        <p>All the movies you have saved in your favorites.</p>
      </div>
      {favoriteMovies.length > 0 ? (
        <>
          <div className="fav-bar">
            <p className="result-count">{favoriteMovies.length} saved</p>
            <button type="button" className="secondary-btn clear-btn" onClick={onClear}>Clear all</button>
          </div>
          <div className="movies-grid">
            {favoriteMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} isFavorite onToggleFavorite={onToggleFavorite} onOpen={onOpen} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty-favorites">
          <span>❤️</span>
          <h2>No Favorites Yet</h2>
          <p>You haven't added any movies to your favorites yet.</p>
          <Link to="/movies" className="primary-btn">Browse Movies</Link>
        </div>
      )}
    </main>
  );
}

export default Favorites;
