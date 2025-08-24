import { useMovieContext } from "../context/MovieContext";
import "../css/MovieCard.css";
function MovieCard({ movie }) {
  const { favorites, addToFavorites, removeFromFavorites, isFavorites } = useMovieContext();

  const favorite = isFavorites(movie.id)
  function onFavoriteClick(e) {

    e.preventDefault();

    if(favorite){
      removeFromFavorites(movie.id)
    }else{
      addToFavorites(movie)
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button className={`favorite-btn ${favorite ?"active" :""}`} onClick={onFavoriteClick}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              width="24"
              height="24"
            >
              <path d="M12.1 8.64l-.1.1-.11-.1C10.14 6.73 7.26 6.73 5.37 8.64c-1.9 1.9-1.9 4.98 0 6.88l6.36 6.36 6.36-6.36c1.9-1.9 1.9-4.98 0-6.88-1.89-1.91-4.77-1.91-6.36 0z" />
            </svg>{" "}
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
}

export default MovieCard;
