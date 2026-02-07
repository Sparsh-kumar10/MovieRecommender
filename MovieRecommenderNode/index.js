const express = require('express');
const cors = require('cors');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5002;

app.use(cors());
app.use(express.json());

// Load data
let movies = [];
let similarity = [];

try {
    console.log("Loading data...");
    const moviesData = fs.readFileSync(path.join(__dirname, 'movies.json'), 'utf8');
    movies = JSON.parse(moviesData);

    // Check if similarity.json exists before loading, as it might be large
    const similarityPath = path.join(__dirname, 'similarity.json');
    if (fs.existsSync(similarityPath)) {
        const similarityData = fs.readFileSync(similarityPath, 'utf8');
        similarity = JSON.parse(similarityData);
    } else {
        console.warn("similarity.json not found!");
    }

    console.log("Data loaded successfully");
} catch (error) {
    console.error("Error loading data:", error);
}

// Helper function to fetch poster
async function fetchPoster(movieId) {
    try {
        const url = `https://api.themoviedb.org/3/movie/${movieId}?api_key=8265bd1679663a7ea12ac168da84d2e8&language=en-US`;
        const response = await axios.get(url);
        const posterPath = response.data.poster_path;
        return "https://image.tmdb.org/t/p/w500/" + posterPath;
    } catch (error) {
        console.error(`Error fetching poster for ${movieId}:`, error.message);
        return "https://via.placeholder.com/500x750?text=No+Image";
    }
}

// Routes

// Get all movies
app.get('/api/movies', (req, res) => {
    if (!movies.length) {
        return res.status(500).json({ error: "Data not loaded" });
    }
    const movieList = movies.map(m => ({ movie_id: m.movie_id, title: m.title }));
    res.json(movieList);
});

// Get movie details
app.post('/api/movie', async (req, res) => {
    if (!movies.length) {
        return res.status(500).json({ error: "Data not loaded" });
    }

    const { movie } = req.body;
    if (!movie) {
        return res.status(400).json({ error: "Movie title is required" });
    }

    const movieData = movies.find(m => m.title === movie);
    if (!movieData) {
        return res.status(404).json({ error: "Movie not found" });
    }

    try {
        const poster = await fetchPoster(movieData.movie_id);
        res.json({
            title: movieData.title,
            posterUrl: poster,
            movie_id: movieData.movie_id,
            releaseDate: null,
            rating: null
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get recommendations
app.post('/api/recommend', async (req, res) => {
    if (!movies.length || !similarity.length) {
        return res.status(500).json({ error: "Data not loaded" });
    }

    const { movie } = req.body;
    if (!movie) {
        return res.status(400).json({ error: "Movie title is required" });
    }

    const movieIndex = movies.findIndex(m => m.title === movie);
    if (movieIndex === -1) {
        return res.status(404).json({ error: "Movie not found" });
    }

    try {
        const distances = similarity[movieIndex];
        // Enumerate, sort, and slice
        const moviesList = distances
            .map((score, index) => ({ index, score }))
            .sort((a, b) => b.score - a.score)
            .slice(1, 6);

        const recommendations = [];
        for (const item of moviesList) {
            const m = movies[item.index];
            const poster = await fetchPoster(m.movie_id);
            recommendations.push({
                title: m.title,
                posterUrl: poster,
                releaseDate: null,
                rating: null
            });
        }

        res.json(recommendations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
