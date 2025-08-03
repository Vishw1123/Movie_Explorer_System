import React from 'react';
import MovieCard from './MovieCard';

const MovieGrid = ({
  movies,
  onMovieClick,
  currentPage,
  totalPages,
  onPageChange,
  loadingMore,
  loadAll,
  loadingAll,
  totalResults,
  shownCount,
}) => {
  return (
    <div className="mb-8">
      <div className="mb-6 flex flex-col md:flex-row md:justify-between md:items-center gap-2">
        <div>
          <h2 className="text-2xl font-bold mb-1">Search Results</h2>
          <p className="text-gray-600">
            {movies.length > 0
              ? `${shownCount || movies.length} of ${totalResults || 0} movies found`
              : 'No movies found'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          {loadAll && (
            <button
              onClick={loadAll}
              disabled={loadingAll || movies.length >= totalResults}
              className="px-4 py-2 bg-gradient-to-r from-green-400 to-teal-500 text-white rounded-full text-sm 
                         hover:scale-[1.02] transition flex items-center gap-1 disabled:opacity-60"
            >
              {loadingAll
                ? `Loading all...`
                : `Load All (${totalPages} pages)`}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onMovieClick={onMovieClick}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center mt-8 gap-4">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}

      {loadingMore && (
        <p className="text-center mt-4 text-sm text-gray-600">
          Loading more...
        </p>
      )}
    </div>
  );
};

export default MovieGrid;

