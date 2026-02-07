import axios from 'axios';

const BACKEND_URL = 'http://localhost:5002/api';

/**
 * Fetch all movies from the backend
 * @returns {Promise<Array>} - List of movies
 */
export const fetchMovies = async () => {
  try {
    const response = await axios.get(`${BACKEND_URL}/movies`);
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};

/**
 * Get details for a specific movie
 * @param {string} movieTitle - Title of the movie
 * @returns {Promise<Object>} - Movie details
 */
export const getMovieDetails = async (movieTitle) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/movie`, { movie: movieTitle });
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};

/**
 * Get recommendations for a specific movie
 * @param {string} movieTitle - Title of the movie
 * @returns {Promise<Array>} - List of recommended movies with posters
 */
export const getRecommendations = async (movieTitle) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/recommend`, { movie: movieTitle });
    return response.data;
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    return [];
  }
};
