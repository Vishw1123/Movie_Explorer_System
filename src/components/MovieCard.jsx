import React, { useEffect, useState } from 'react';
import { useMovie } from '../context/MovieContext';
import { getMovieById as fetchDetailFromApi } from '../services/api';

// simple in-memory cache for movie details to avoid repeated network calls
const detailCache = new Map();

const MovieCard = ({
  movie,
  showFullDetails = false, // if true, always show full fetched details
  autoFetchFullDetails = false, // if true, trigger fetch on mount
}) => {
  const { addFavorite, removeFavorite, isFavorite } = useMovie();
  const [details, setDetails] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [expanded, setExpanded] = useState(showFullDetails); // user toggle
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

  useEffect(() => {
    if (showFullDetails || autoFetchFullDetails) {
      loadDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movie.imdbID, showFullDetails, autoFetchFullDetails]);

  const toggleFavorite = () => {
    if (fav) removeFavorite(movie.imdbID);
    else addFavorite(movie);
  };

  const toggleExpanded = () => {
    if (!details && !loadingDetail) {
      loadDetails();
    }
    setExpanded((e) => !e);
  };

  const display = expanded ? details || movie : movie;

  return (
    <div className="border rounded shadow p-3 flex flex-col w-full max-w-sm bg-white relative overflow-hidden">
      {/* Favorite badge top-right */}
      <button
        onClick={toggleFavorite}
        aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        className="absolute top-3 right-3 p-1 bg-white/90 rounded-full shadow flex items-center justify-center"
      >
        {fav ? (
          <span aria-hidden="true" className="text-red-500 text-xl">
            ♥
          </span>
        ) : (
          <span aria-hidden="true" className="text-gray-400 text-xl">♡</span>
        )}
      </button>

      {display?.Poster && display?.Poster !== 'N/A' ? (
        <img
          src={display.Poster}
          alt={`${display.Title} poster`}
          className="w-full h-64 object-cover rounded mb-2"
        />
      ) : (
        <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-sm text-gray-500 rounded mb-2">
          No Image
        </div>
      )}

      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-semibold truncate">{display?.Title}</h2>
          <p className="text-sm text-gray-600 truncate">
            {display?.Year} {display?.Type && `• ${display.Type}`}
          </p>
        </div>
        {/* optional small indicator if full details are available */}
        {expanded && details && (
          <div className="ml-2 text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
            Full info
          </div>
        )}
      </div>

      {/* Expanded details or summary */}
      {expanded && (
        <div className="mt-2 text-sm flex-grow space-y-1">
          {loadingDetail && (
            <div className="animate-pulse space-y-2">
              <div className="h-3 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-full" />
              <div className="h-3 bg-gray-200 rounded w-5/6" />
            </div>
          )}

          {!loadingDetail && details && (
            <>
              <p className="mb-1">
                <strong>Genre:</strong> {details.Genre}
              </p>
              <p className="mb-1">
                <strong>Director:</strong> {details.Director}
              </p>
              <p className="mb-1">
                <strong>Actors:</strong> {details.Actors}
              </p>
              <p className="mb-1">
                <strong>Plot:</strong>{' '}
                <span className="block max-h-24 overflow-hidden text-ellipsis">
                  {details.Plot}
                </span>
              </p>
              {details.Ratings && details.Ratings.length > 0 && (
                <div className="mt-1">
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
              <p className="mt-1">
                <strong>IMDB Rating:</strong> {details.imdbRating} (
                {details.imdbVotes} votes)
              </p>
            </>
          )}

          {!loadingDetail && !details && expanded && (
            <p className="text-xs text-red-500">Failed to load full details.</p>
          )}
        </div>
      )}

      {/* actions / toggle */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          onClick={toggleExpanded}
          className="text-sm px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:brightness-110 transition"
        >
          {expanded ? 'View less' : 'View More'}
        </button>
        {!expanded && (
          <div className="text-xs text-gray-500 italic">
            {details ? 'Details cached' : 'Click to load details'}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
