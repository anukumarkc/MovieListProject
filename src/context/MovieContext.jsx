import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedfavs = localStorage.getItem("favorites");

    if (storedfavs) setFavorites(JSON.parse(storedfavs));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie)=>{
    setFavorites(prev => [...prev, movie])
  }
  const removeFromFavorites = (movieId) =>{
    setFavorites(prev => prev.filter(movie => movie.id != movieId))
  }

  const isFavorites = (movieId) =>{
    return favorites.some(movie => movie.id === movieId)
  }
  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorites
  };
  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};
