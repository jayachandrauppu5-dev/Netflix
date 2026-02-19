import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { omdbAPI } from '../services/api';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await omdbAPI.getMovieDetails(id);
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie not found');
        }
      } catch (err) {
        setError('Failed to load movie details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  const handleSearch = () => {
    // Search functionality handled by Navbar
  };

  return (
    <div className="movie-details-page">
      <Navbar onSearch={handleSearch} />
      
      <div className="movie-details-content">
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading movie details...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-container">
            <p>{error}</p>
            <button onClick={() => navigate('/dashboard')} className="back-button">
              Back to Dashboard
            </button>
          </div>
        )}

        {movie && !loading && (
          <div className="movie-details">
            <div className="movie-details-poster">
              {movie.Poster && movie.Poster !== 'N/A' ? (
                <img src={movie.Poster} alt={movie.Title} />
              ) : (
                <div className="no-poster-large">No Image Available</div>
              )}
            </div>

            <div className="movie-details-info">
              <h1 className="movie-details-title">{movie.Title}</h1>
              
              <div className="movie-details-meta">
                <span className="movie-year">{movie.Year}</span>
                <span className="movie-runtime">{movie.Runtime}</span>
                <span className="movie-type">{movie.Type}</span>
              </div>

              {movie.Genre && (
                <div className="movie-genre">
                  <strong>Genre:</strong> {movie.Genre}
                </div>
              )}

              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <div className="movie-rating">
                  <strong>IMDb Rating:</strong>{' '}
                  <span className="rating-value">{movie.imdbRating}</span>
                  <span className="rating-max">/10</span>
                </div>
              )}

              {movie.Plot && movie.Plot !== 'N/A' && (
                <div className="movie-plot">
                  <h3>Plot</h3>
                  <p>{movie.Plot}</p>
                </div>
              )}

              {movie.Director && movie.Director !== 'N/A' && (
                <div className="movie-director">
                  <strong>Director:</strong> {movie.Director}
                </div>
              )}

              {movie.Actors && movie.Actors !== 'N/A' && (
                <div className="movie-actors">
                  <strong>Cast:</strong> {movie.Actors}
                </div>
              )}

              <button onClick={() => navigate('/dashboard')} className="back-button">
                Back to Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
