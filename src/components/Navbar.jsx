import React from 'react';
import { Link } from 'react-router-dom';
import { useMovie } from '../context/MovieContext';

const Navbar = () => {
  const {
    searchQuery,
    setSearchQuery,
    performSearch,
    loading,
    favorites,
  } = useMovie();

  const onSubmit = (e) => {
    e.preventDefault();
    performSearch(searchQuery);
  };

  return (
    <nav className="sticky top-0 z-50 w-full px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-3 
                    bg-gradient-to-r from-indigo-600 via-violet-500 to-fuchsia-500 text-white 
                    shadow-2xl backdrop-blur-sm rounded-b-xl">
      <div className="flex items-center gap-2">
        <Link to="/" className="text-2xl font-extrabold tracking-tight flex items-center">
          <div className="mr-2 bg-white/20 rounded-full p-1">
            {/* Simple film icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5h18M3 19h18M3 5v14M21 5v14M7 5v14M17 5v14"
              />
            </svg>
          </div>
          <span className="ml-1">MovieVerse</span>
        </Link>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-1 max-w-xl w-full relative"
        aria-label="movie search form"
      >
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-white/70"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.387a1 1 0 01-1.414 1.414l-4.387-4.387zM8 14a6 6 0 100-12 6 6 0 000 12z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <input
  aria-label="Search movies"
  type="text"
  placeholder="Search movies..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="w-full pl-10 pr-32 py-2 rounded-full bg-white/10 
             text-gray-200 placeholder-gray-400 
             focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-white
             backdrop-blur-sm text-sm shadow-inner transition duration-200"
/>

    
        <button
          type="submit"
          disabled={loading}
          className="ml-2 absolute right-0 top-1/2 transform -translate-y-1/2 px-4 py-2 
                     bg-gradient-to-r from-pink-500 to-orange-400 hover:scale-[1.02] 
                     rounded-full font-medium text-sm shadow-lg flex items-center gap-1 disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center gap-1">
              <svg
                className="animate-spin h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4l-3 3 3 3H4z"
                ></path>
              </svg>
              Searching...
            </span>
          ) : (
            'Search'
          )}
        </button>
      </form>

      <div className="flex items-center gap-4">
        <Link
  to="/favorites"
  className="relative flex items-center gap-2 px-4 py-2 
             bg-gradient-to-br from-slate-800 via-gray-900 to-slate-800 
             hover:from-violet-500 hover:to-fuchsia-500 transition-all duration-300 
             rounded-full text-sm font-semibold overflow-hidden"
>
  {/* Animated gradient heart */}
  <div className="relative flex items-center">
    <span
      className={`absolute inset-0 rounded-full blur-2xl opacity-0 
                  ${favorites.length > 0 ? 'animate-pulse bg-gradient-to-r from-pink-500 to-orange-400/70 opacity-60' : ''}`}
      aria-hidden="true"
    ></span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-5 w-5 flex-shrink-0 transition-transform ${
        favorites.length > 0 ? 'scale-110' : ''
      }`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21C12 21 4 13.5 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.9 14 5.44C15.09 3.9 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.5 16 21 16 21H12Z"
        className={favorites.length > 0 ? 'fill-gradient text-pink-400' : 'text-gray-300'}
      />
    </svg>
  </div>
  <span className="relative z-10 flex items-center gap-1">
    Favorites
    {favorites.length > 0 && (
      <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none 
                       text-white bg-gradient-to-r from-pink-500 to-red-500 rounded-full shadow-md">
        {favorites.length}
      </span>
    )}
  </span>
</Link>

    </div>
    </nav>
  );
};

export default Navbar;
