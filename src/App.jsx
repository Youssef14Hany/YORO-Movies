import { useCallback, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Movies from "./components/Movies";
import Favorites from "./components/Favorites";
import MovieModal from "./components/MovieModal";
import NotFound from "./components/NotFound";
import useFavorites from "./hooks/useFavorites";
import movies from "./data/movies";

import "./App.css";

function App() {
  const { ids, toggle, clear } = useFavorites();
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar favoritesCount={ids.length} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/movies"
          element={<Movies movies={movies} favoriteIds={ids} onToggleFavorite={toggle} onOpen={setSelected} />}
        />
        <Route
          path="/favorites"
          element={
            <Favorites movies={movies} favoriteIds={ids} onToggleFavorite={toggle} onClear={clear} onOpen={setSelected} />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {selected && (
        <MovieModal
          movie={selected}
          isFavorite={ids.includes(selected.id)}
          onToggleFavorite={toggle}
          onClose={closeModal}
        />
      )}

      <footer className="site-footer">
        <p>© 2026 YORO Movies · Built with React by Youssef Hany &amp; Omar Roshdy</p>
      </footer>
    </>
  );
}

export default App;
