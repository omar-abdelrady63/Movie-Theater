import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // تحميل الفيفوريت من localStorage أول ما الصفحة تفتح
  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites");
    console.log("🔹 Reading from localStorage:", storedFavs);

    if (storedFavs) {
      try {
        setFavorites(JSON.parse(storedFavs));
        console.log("✅ Favorites loaded:", JSON.parse(storedFavs));
      } catch (err) {
        console.error("❌ Error parsing favorites:", err);
      }
    }
  }, []);

  // تخزين الفيفوريت كل ما يتغير
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    console.log("💾 Saved to localStorage:", favorites);
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites((prev) => {
      if (prev.some((m) => m.id === movie.id)) {
        console.log("⚠️ Movie already in favorites:", movie.title);
        return prev;
      }
      console.log("➕ Adding to favorites:", movie.title);
      return [...prev, movie];
    });
  };

  const removeFromFavorites = (movieId) => {
    console.log("🗑 Removing from favorites:", movieId);
    setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};
