import React, { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import { fetchMovies, getRecommendations, getMovieDetails } from '../utils/movieApi';
import './MovieRecommender.css';

/**
 * Main MovieRecommender component
 * Handles movie selection and displays recommendations
 */
const MovieRecommender = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [selectedMovieData, setSelectedMovieData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize movie data
  useEffect(() => {
    const initializeData = async () => {
      try {
        setLoading(true);
        setError(null);

        const moviesList = await fetchMovies();
        setMovies(moviesList);

        setIsInitialized(true);
      } catch (err) {
        setError('Failed to initialize movie data: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  // Handle movie selection
  const handleMovieSelect = async (movieTitle) => {
    if (!movieTitle || !isInitialized) return;

    try {
      setLoading(true);
      setError(null);
      setSelectedMovie(movieTitle);

      // Clear previous recommendations while loading
      setRecommendations([]);
      setSelectedMovieData(null);

      // Fetch details for selected movie
      const movieInfo = await getMovieDetails(movieTitle);
      setSelectedMovieData(movieInfo);

      // Get recommendations
      const recs = await getRecommendations(movieTitle);
      setRecommendations(recs);

    } catch (err) {
      setError('Failed to get recommendations: ' + err.message);
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle recommendation button click
  const handleRecommendClick = () => {
    if (selectedMovie) {
      handleMovieSelect(selectedMovie);
    }
  };

  if (!isInitialized && loading) {
    return (
      <div className="movie-recommender-container">
        <div className="loading-state">
          <h2>Loading Movie Database...</h2>
          <p>Please wait while we initialize the recommendation system.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-recommender-container">
      <header className="app-header">
        <h1>Movie Recommender System</h1>
        <p>Select a movie to get personalized recommendations</p>
      </header>

      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
        </div>
      )}

      <div className="movie-selector">
        <label htmlFor="movie-select">Select a Movie:</label>
        <select
          id="movie-select"
          value={selectedMovie}
          onChange={(e) => setSelectedMovie(e.target.value)}
          disabled={loading}
        >
          <option value="">Choose a movie...</option>
          {movies.map((movie) => (
            <option key={movie.movie_id} value={movie.title}>
              {movie.title}
            </option>
          ))}
        </select>

        <button
          className="recommend-btn"
          onClick={handleRecommendClick}
          disabled={!selectedMovie || loading}
        >
          {loading ? 'Getting Recommendations...' : 'Recommend'}
        </button>
      </div>

      {(selectedMovieData || recommendations.length > 0) && (
        <div className="results-container">
          {selectedMovieData && (
            <div className="selected-movie-section">
              <h2>Selected Movie</h2>
              <div className="selected-movie-display">
                <MovieCard
                  title={selectedMovieData.title}
                  posterUrl={selectedMovieData.posterUrl}
                  releaseDate={selectedMovieData.releaseDate}
                  rating={selectedMovieData.rating}
                  isSelected={true}
                />
              </div>
            </div>
          )}

          {recommendations.length > 0 && (
            <div className="recommendations-section">
              <h2>Recommended Movies</h2>
              <div className="recommendations-grid">
                {recommendations.map((movie, index) => (
                  <MovieCard
                    key={`${movie.title}-${index}`}
                    title={movie.title}
                    posterUrl={movie.posterUrl}
                    similarityScore={movie.similarityScore}
                    releaseDate={movie.releaseDate}
                    rating={movie.rating}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MovieRecommender;
