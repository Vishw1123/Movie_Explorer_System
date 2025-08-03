import React from 'react';
import { useMovie } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

const Favorites = () => {
  const { favorites } = useMovie();

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Your Favorites</h1>
      {favorites.length === 0 && (
        <p>You haven't added any movies to favorites yet. Click the heart on a movie to like it.</p>
      )}
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
        {favorites.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;

