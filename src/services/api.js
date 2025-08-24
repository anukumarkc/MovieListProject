const API_KEY = "1cc521b2570104f6b6b0bd7b88167103";

const BASE_URL ='https://api.themoviedb.org/3';

export const getPopularMovies = async() => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json()
  return data.results;
}

export const searchMovies = async(query) => {
    const response = await fetch(`${BASE_URL}/search/movie/popular?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json()
  return data.results;
}