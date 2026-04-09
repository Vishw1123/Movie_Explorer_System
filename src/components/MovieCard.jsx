import React, { useEffect, useState } from 'react';
import { useMovie } from '../context/MovieContext';
import { getMovieById as fetchDetailFromApi } from '../services/api';

// in-memory cache
const detailCache = new Map();

const MovieCard = ({ movie, expanded, onToggleExpanded }) => {
  const { addFavorite, removeFavorite, isFavorite } = useMovie();
  const [details, setDetails] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const fav = isFavorite(movie.imdbID);

  const loadDetails = async () => {
    if (detailCache.has(movie.imdbID)) {
      setDetails(detailCache.get(movie.imdbID));
      return;
    }

    setLoadingDetail(true);

    try {
      const data = await fetchDetailFromApi(movie.imdbID);

      if (data.Response === 'True') {
        detailCache.set(movie.imdbID, data);
        setDetails(data);
      } else {
        setDetails(null);
      }
    } catch {
      setDetails(null);
    } finally {
      setLoadingDetail(false);
    }
  };

  // load details when card expands
  useEffect(() => {
    if (expanded && !details && !loadingDetail) {
      loadDetails();
    }
  }, [expanded]);

  const toggleFavorite = () => {
    if (fav) removeFavorite(movie.imdbID);
    else addFavorite(movie);
  };

  return (
    <div className="border rounded shadow p-3 flex flex-col w-full max-w-sm bg-white overflow-hidden">

      {movie.Poster && movie.Poster !== 'N/A' ? (
        <img
          src={movie.Poster}
          alt={`${movie.Title} poster`}
          className="w-full h-64 object-cover rounded mb-2"
        />
      ) : (
        <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-sm text-gray-500 rounded mb-2">
          No Image
        </div>
      )}

      {/* Title + Favorite */}
      <div className="flex justify-between items-center mb-1">
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-semibold truncate">{movie.Title}</h2>
          <p className="text-sm text-gray-600">
            {movie.Year} {movie.Type && `• ${movie.Type}`}
          </p>
        </div>

        <button
          onClick={toggleFavorite}
          className="ml-2 p-1.5 bg-white rounded-full shadow"
        >
          {fav ? (
            <span className="text-red-500 text-xl">♥</span>
          ) : (
            <span className="text-gray-400 text-xl">♡</span>
          )}
        </button>
      </div>

      {/* Movie Details */}
      {expanded && (
        <div className="mt-2 text-sm space-y-1">

          {loadingDetail && <p>Loading details...</p>}

          {!loadingDetail && details && (
            <>
              <p><strong>Genre:</strong> {details.Genre}</p>
              <p><strong>Director:</strong> {details.Director}</p>
              <p><strong>Actors:</strong> {details.Actors}</p>
              <p><strong>Plot:</strong> {details.Plot}</p>

              {details.Ratings?.length > 0 && (
                <div>
                  <strong>Ratings:</strong>
                  <ul className="list-disc list-inside text-xs">
                    {details.Ratings.map((r) => (
                      <li key={r.Source}>
                        {r.Source}: {r.Value}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p>
                <strong>IMDB Rating:</strong> {details.imdbRating} ({details.imdbVotes} votes)
              </p>
            </>
          )}

          {!loadingDetail && !details && (
            <p className="text-red-500 text-xs">Failed to load details.</p>
          )}
        </div>
      )}

      {/* Expand Button */}
      <div className="mt-3 flex justify-between">
        <button
        onClick={() => onToggleExpanded(movie.imdbID)}
        className="border rounded shadow p-3 flex flex-col w-full max-w-sm bg-white overflow-hidden h-fit text-sm font-medium px-4 py-1.5 rounded-full 
  bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 
  text-white shadow-md hover:scale-105 hover:shadow-lg 
  transition-all duration-300"
        >
        {expanded ? "View Less" : "View More"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;