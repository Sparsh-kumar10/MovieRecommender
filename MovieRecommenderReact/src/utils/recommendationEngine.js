/**
 * Movie recommendation engine
 * This module handles the core recommendation logic converted from Python
 */

/**
 * Calculate cosine similarity between two vectors
 * @param {number[]} vectorA - First vector
 * @param {number[]} vectorB - Second vector  
 * @returns {number} - Cosine similarity score
 */
export const calculateCosineSimilarity = (vectorA, vectorB) => {
  if (vectorA.length !== vectorB.length) {
    throw new Error('Vectors must have the same length');
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];
    magnitudeA += vectorA[i] * vectorA[i];
    magnitudeB += vectorB[i] * vectorB[i];
  }

  magnitudeA = Math.sqrt(magnitudeA);
  magnitudeB = Math.sqrt(magnitudeB);

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return dotProduct / (magnitudeA * magnitudeB);
};

/**
 * Find recommendations for a given movie
 * @param {string} selectedMovie - The movie title to find recommendations for
 * @param {Object[]} moviesData - Array of movie objects with features
 * @param {number[][]} similarityMatrix - Pre-computed similarity matrix
 * @param {number} numRecommendations - Number of recommendations to return (default: 5)
 * @returns {Object[]} - Array of recommended movies with similarity scores
 */
export const getMovieRecommendations = (selectedMovie, moviesData, similarityMatrix, numRecommendations = 5) => {
  // Find the index of the selected movie
  const movieIndex = moviesData.findIndex(movie => movie.title === selectedMovie);
  
  if (movieIndex === -1) {
    throw new Error(`Movie "${selectedMovie}" not found in the database`);
  }

  // Get similarity scores for the selected movie
  const similarities = similarityMatrix[movieIndex];
  
  // Create array of [movieIndex, similarity] pairs, excluding the selected movie itself
  const movieSimilarities = similarities
    .map((similarity, index) => ({ index, similarity }))
    .filter(item => item.index !== movieIndex); // Exclude the selected movie
  
  // Sort by similarity in descending order and take top N
  const topRecommendations = movieSimilarities
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, numRecommendations);

  // Map to movie objects with similarity scores
  return topRecommendations.map(item => ({
    ...moviesData[item.index],
    similarityScore: item.similarity
  }));
};

/**
 * Generate similarity matrix from movie features
 * This is a simplified version - in production, you'd load this from your trained model
 * @param {Object[]} moviesData - Array of movie objects with feature vectors
 * @returns {number[][]} - Similarity matrix
 */
export const generateSimilarityMatrix = (moviesData) => {
  const numMovies = moviesData.length;
  const similarityMatrix = [];

  for (let i = 0; i < numMovies; i++) {
    similarityMatrix[i] = [];
    for (let j = 0; j < numMovies; j++) {
      if (i === j) {
        similarityMatrix[i][j] = 1.0; // Same movie has similarity of 1
      } else {
        // Calculate cosine similarity between feature vectors
        // Note: This assumes each movie has a 'features' array
        const featuresA = moviesData[i].features || [];
        const featuresB = moviesData[j].features || [];
        
        if (featuresA.length > 0 && featuresB.length > 0) {
          similarityMatrix[i][j] = calculateCosineSimilarity(featuresA, featuresB);
        } else {
          // If no features available, use a random similarity for demo purposes
          // In production, this would be replaced with actual feature vectors
          similarityMatrix[i][j] = Math.random() * 0.5 + 0.1; // Random between 0.1 and 0.6
        }
      }
    }
  }

  return similarityMatrix;
};

/**
 * Load similarity matrix from JSON data
 * @param {number[][]} matrixData - Pre-computed similarity matrix
 * @returns {number[][]} - Similarity matrix
 */
export const loadSimilarityMatrix = (matrixData) => {
  if (!Array.isArray(matrixData) || matrixData.length === 0) {
    throw new Error('Invalid similarity matrix data');
  }
  
  // Validate that it's a square matrix
  const size = matrixData.length;
  for (let i = 0; i < size; i++) {
    if (!Array.isArray(matrixData[i]) || matrixData[i].length !== size) {
      throw new Error('Similarity matrix must be square');
    }
  }
  
  return matrixData;
};

/**
 * Search movies by title (fuzzy matching)
 * @param {string} query - Search query
 * @param {Object[]} moviesData - Array of movie objects
 * @returns {Object[]} - Filtered movies matching the query
 */
export const searchMovies = (query, moviesData) => {
  if (!query || query.trim() === '') {
    return moviesData;
  }

  const queryLower = query.toLowerCase();
  
  return moviesData.filter(movie => 
    movie.title.toLowerCase().includes(queryLower)
  );
};
