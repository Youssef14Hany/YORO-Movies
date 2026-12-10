import { useMemo, useState } from "react";
import MovieCard from "./MovieCard";

const SORTS = {
  default: { label: "Default", fn: null },
  "title-asc": { label: "Title A–Z", fn: (a, b) => a.title.localeCompare(b.title) },
  "year-desc": { label: "Newest first", fn: (a, b) => b.year - a.year },
  "year-asc": { label: "Oldest first", fn: (a, b) => a.year - b.year },
};

function Movies({ movies, favoriteIds, onToggleFavorite, onOpen }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const categories = useMemo(() => ["All", ...new Set(movies.map((m) => m.category))], [movies]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = movies.filter((m) =>
      (category === "All" || m.category === category) &&
      (!q || m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q))
    );
    const fn = SORTS[sort].fn;
    return fn ? [...list].sort(fn) : list;
  }, [movies, search, category, sort]);

  const reset = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
  };

  return (
    <main className="movies-page">
      <div className="page-header">
        <p className="hero-label">YORO COLLECTION</p>
        <h1>Discover Movies</h1>
        <p>Explore our collection and find your next favorite movie.</p>
      </div>
      <div className="toolbar">
        <div className="search-container">
          <label htmlFor="movie-search" className="sr-only">Search movies</label>
          <input id="movie-search" type="search" placeholder="Search by title or director..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <span aria-hidden="true">🔍</span>
        </div>
        <div className="sort-box">
          <label htmlFor="movie-sort">Sort by</label>
          <select id="movie-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([key, s]) => <option key={key} value={key}>{s.label}</option>)}
          </select>
        </div>
      </div>
      <div className="chips" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button key={c} type="button" className={`chip ${category === c ? "active" : ""}`} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <p className="result-count" aria-live="polite">{visible.length} {visible.length === 1 ? "movie" : "movies"} found</p>
      {visible.length > 0 ? (
        <div className="movies-grid">
          {visible.map((movie) => (
            <MovieCard key={movie.id} movie={movie} isFavorite={favoriteIds.includes(movie.id)} onToggleFavorite={onToggleFavorite} onOpen={onOpen} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <span>🎬</span>
          <h2>No Movies Found</h2>
          <p>Try another title or clear the filters.</p>
          <button type="button" className="primary-btn" onClick={reset}>Clear filters</button>
        </div>
      )}
    </main>
  );
}

export default Movies;
