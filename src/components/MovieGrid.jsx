import React, { useState } from "react";
import MovieCard from "./MovieCard";

const MoviesList = ({ movies }) => {

  const [expandedMovieId, setExpandedMovieId] = useState(null);

  const handleToggleExpanded = (id) => {
    setExpandedMovieId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start ">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          expanded={expandedMovieId === movie.imdbID}
          onToggleExpanded={handleToggleExpanded}
        />
      ))}
    </div>
  );
};

export default MoviesList;