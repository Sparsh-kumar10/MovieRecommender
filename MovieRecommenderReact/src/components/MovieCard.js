import React from 'react';
import './MovieCard.css';

/**
 * MovieCard component to display individual movie information
 * @param {Object} props - Component properties
 * @param {string} props.title - Movie title
 * @param {string} props.posterUrl - URL for movie poster image
 * @param {number} props.similarityScore - Similarity score (optional)
 * @param {string} props.releaseDate - Movie release date (optional)
 * @param {number} props.rating - Movie rating (optional)
 * @param {boolean} props.isSelected - Whether this is the selected movie
 * @returns {JSX.Element} MovieCard component
 */
const MovieCard = ({ 
  title, 
  posterUrl, 
  similarityScore, 
  releaseDate, 
  rating,
  isSelected = false 
}) => {
  const handleImageError = (e) => {
    e.target.src = '/placeholder-movie.png';
    e.target.alt = 'Movie poster not available';
  };

  const formatSimilarityScore = (score) => {
    if (typeof score === 'number') {
      return (score * 100).toFixed(1);
    }
    return null;
  };

  const formatReleaseYear = (dateString) => {
    if (dateString) {
      return new Date(dateString).getFullYear();
    }
    return null;
  };

  return (
    <div className={`movie-card ${isSelected ? 'selected' : ''}`}>
      <div className="movie-poster-container">
        <img
          src={posterUrl || '/placeholder-movie.png'}
          alt={`${title} poster`}
          className="movie-poster"
          onError={handleImageError}
        />
        {similarityScore && (
          <div className="similarity-badge">
            {formatSimilarityScore(similarityScore)}% match
          </div>
        )}
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title" title={title}>
          {title}
        </h3>
        
        <div className="movie-details">
          {releaseDate && (
            <span className="release-year">
              {formatReleaseYear(releaseDate)}
            </span>
          )}
          
          {typeof rating === 'number' && (
            <span className="movie-rating">
              ⭐ {rating.toFixed(1)}
            </span>
          )}
        </div>
        
        {isSelected && (
          <div className="selected-indicator">
            Selected Movie
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
