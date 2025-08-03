import React, { useEffect, useRef, useCallback } from 'react';
import { useMovie } from '../context/MovieContext';
import MovieGrid from '../components/MovieGrid';

const Home = () => {
  const {
    searchResults,
    performSearch,
    searchQuery,
    loading,
    error,
    totalResults,
    loadMore,
    loadAll,
    hasMore,
    loadingAll,
    loadedPagesCount,
    currentPage,
    goToPage,
  } = useMovie();

  const observerRef = useRef(null);
  const sentinelRef = useCallback(
    (node) => {
      if (loading || loadingAll) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) {
            loadMore();
          }
        },
        {
          root: null,
          rootMargin: '200px',
          threshold: 0.1,
        }
      );
      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore, loadMore, loadingAll]
  );

  useEffect(() => {
    if (!searchQuery) {
      performSearch('Avengers');
    }
    // eslint-disable-next-line
  }, []);

  const totalPages = Math.ceil((totalResults || 0) / 10);

  return (
    <div className="p-4 space-y-4">
      {error && (
        <div className="bg-red-100 text-red-800 p-2 rounded">{error}</div>
      )}

      <MovieGrid
        movies={searchResults}
        onMovieClick={() => {}}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(p) => {
          if (p >= 1 && p <= totalPages) goToPage(p);
        }}
        loadingMore={loading && !loadingAll}
        loadAll={loadAll}
        loadingAll={loadingAll}
        totalResults={totalResults}
        shownCount={searchResults.length}
      />

      {/* sentinel for infinite scroll (kept after grid so scroll triggers) */}
      <div ref={sentinelRef} className="h-1" />

      {!hasMore && !loadingAll && totalResults > 0 && (
        <p className="text-center text-sm text-gray-500 mt-2">
          You've reached the end of results.
        </p>
      )}
    </div>
  );
};

export default Home;
