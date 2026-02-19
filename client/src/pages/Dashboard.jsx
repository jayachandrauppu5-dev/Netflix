import { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { omdbAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const debounceTimer = useRef(null);

  const searchMovies = async (term) => {
    if (!term.trim()) {
      setMovies([]);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await omdbAPI.searchMovies(term);
      if (data.Response === 'True') {
        setMovies(data.Search || []);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Clear previous timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new timer
    debounceTimer.current = setTimeout(() => {
      searchMovies(searchTerm);
    }, 500);

    // Cleanup
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [searchTerm]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="dashboard">
      <Navbar onSearch={handleSearch} />
      
      <div className="dashboard-content">
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Searching movies...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-container">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && searchTerm && (
          <div className="empty-state">
            <p>No movies found. Try a different search term.</p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && !searchTerm && (
          <div className="empty-state">
            <h2>Welcome to Netflix Movie App</h2>
            <p>Search for movies using the search bar above</p>
          </div>
        )}

        {movies.length > 0 && (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
