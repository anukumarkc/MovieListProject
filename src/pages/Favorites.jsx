import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../context/MovieContext";
import "../css/favorites.css";
function Favorites() {
  const { favorites } = useMovieContext();
  console.log('anu',favorites);
  if (favorites.length>0) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }
  else {
  return(
  <div className="favorites-empty">
    <h2>No favorites</h2>
  </div>
  );
}
}

export default Favorites;
