# Movie Recommender System - React Version

This is a React.js implementation of a movie recommendation system, converted from the original Streamlit version. It provides movie recommendations based on similarity calculations using machine learning techniques.

## Features

- **Movie Selection**: Choose from a curated list of popular movies
- **Smart Recommendations**: Get 5 similar movie recommendations based on content similarity
- **Movie Posters**: Automatically fetches movie posters from The Movie Database (TMDB) API
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, gradient-based design with smooth animations

## Technologies Used

- **React.js 18**: Frontend framework
- **Axios**: HTTP client for API requests
- **TMDB API**: Movie data and poster images
- **CSS3**: Modern styling with gradients and animations
- **JavaScript ES6+**: Modern JavaScript features

## Project Structure

```
src/
├── components/
│   ├── MovieCard.js          # Individual movie display component
│   ├── MovieCard.css         # Styling for movie cards
│   ├── MovieRecommender.js   # Main recommendation component
│   └── MovieRecommender.css  # Main component styling
├── utils/
│   ├── movieApi.js           # TMDB API integration
│   └── recommendationEngine.js # Recommendation algorithm
├── data/
│   └── movies.json           # Sample movie data
├── App.js                    # Main app component
├── App.css                   # App styling
├── index.js                  # React entry point
└── index.css                 # Global styles
```

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- TMDB API key (optional, for poster images)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd "E:\\ML project\\Movie_recommeded_system\\MovieRecommenderReact"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up TMDB API (Optional):**
   - Create a `.env` file in the root directory
   - Add your TMDB API key:
     ```
     REACT_APP_TMDB_API_KEY=your_api_key_here
     ```
   - Get a free API key from [TMDB](https://www.themoviedb.org/settings/api)

4. **Start the development server:**
   ```bash
   npm start
   ```

5. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Usage

1. **Select a Movie**: Choose a movie from the dropdown menu
2. **Get Recommendations**: Click the "Recommend" button
3. **View Results**: See the selected movie and 5 similar recommendations with posters and similarity scores

## Customization

### Adding Your Own Movie Data

To use your own movie dataset:

1. **Convert your pickle files to JSON:**
   ```python
   import pickle
   import json
   
   # Load your movie data
   movies_dict = pickle.load(open('movie_dict.pkl', 'rb'))
   similarity = pickle.load(open('similarity.pkl', 'rb'))
   
   # Convert to JSON
   with open('src/data/movies.json', 'w') as f:
       json.dump(movies_dict, f)
   
   with open('src/data/similarity.json', 'w') as f:
       json.dump(similarity.tolist(), f)  # Convert numpy array to list
   ```

2. **Update the MovieRecommender component** to load from your JSON files instead of using sample data.

### Modifying the Recommendation Algorithm

The recommendation logic is in `src/utils/recommendationEngine.js`. Key functions:

- `calculateCosineSimilarity()`: Computes similarity between feature vectors
- `getMovieRecommendations()`: Main recommendation function
- `generateSimilarityMatrix()`: Creates similarity matrix from features

## API Integration

The app integrates with TMDB API for movie posters and additional metadata. Key functions in `src/utils/movieApi.js`:

- `searchMovieByTitle()`: Searches for movies by title
- `fetchMoviePoster()`: Gets poster images
- `fetchMultipleMoviePosters()`: Batch fetches multiple posters

## Comparison with Original Streamlit Version

| Feature | Streamlit | React |
|---------|-----------|--------|
| Framework | Streamlit | React.js |
| UI | Simple, functional | Modern, responsive |
| Data Loading | Pickle files | JSON + API |
| Styling | Basic Streamlit themes | Custom CSS with gradients |
| Interactivity | Server-side | Client-side |
| Performance | Slower (server round-trips) | Faster (client-side) |
| Deployment | Streamlit Cloud | Any web server |

## Available Scripts

- `npm start`: Runs the development server
- `npm build`: Builds the app for production
- `npm test`: Runs the test suite
- `npm eject`: Ejects from Create React App (irreversible)

## Production Deployment

1. **Build the production version:**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder** to your preferred hosting service (Netlify, Vercel, GitHub Pages, etc.)

## Troubleshooting

### Common Issues

1. **Movies not loading**: Check that `movies.json` is in the correct path
2. **No movie posters**: Ensure TMDB API key is correctly set in `.env` file
3. **CORS errors**: TMDB API should work fine, but if you encounter issues, check your API key

### Performance Tips

- Implement lazy loading for movie posters
- Add caching for API responses
- Use React.memo() for optimization
- Consider virtualization for large movie lists

## Contributing

Feel free to fork this project and submit pull requests for improvements such as:

- Additional movie data sources
- Enhanced UI/UX features
- Performance optimizations
- Mobile app version using React Native

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Note**: This React version provides the same core functionality as the original Streamlit app but with enhanced user experience, better performance, and modern web development practices.
