import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import { searchMovies, getMovieById } from '../services/api';

const MovieContext = createContext();
export const useMovie = () => useContext(MovieContext);

const FAVORITES_KEY = 'movie_explorer_favorites';

export const MovieProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [loadedPagesCount, setLoadedPagesCount] = useState(0);
  const [favorites, setFavorites] = useState({});
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  // load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch {}
  }, []);

  // sync favorites to localStorage
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const resetAbortController = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
  };

  const performSearch = useCallback(
    async (query) => {
      if (!query || query.trim() === '') {
        setSearchResults([]);
        setTotalResults(0);
        setHasMore(false);
        setError(null);
        return;
      }

      resetAbortController();
      setLoading(true);
      setError(null);
      setSearchQuery(query);
      setLoadingAll(false);
      try {
        const data = await searchMovies(query, 1);
        if (data.Response === 'True') {
          const total = parseInt(data.totalResults, 10) || 0;
          setSearchResults(data.Search);
          setTotalResults(total);
          setCurrentPage(1);
          setHasMore(1 * 10 < total);
          setLoadedPagesCount(1);
        } else {
          setSearchResults([]);
          setTotalResults(0);
          setCurrentPage(1);
          setHasMore(false);
          setLoadedPagesCount(0);
          setError(data.Error || 'No results');
        }
      } catch (e) {
        setError('Failed to fetch');
        setSearchResults([]);
        setTotalResults(0);
        setCurrentPage(1);
        setHasMore(false);
        setLoadedPagesCount(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // load next page (infinite scroll)
  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const nextPage = currentPage + 1;
      const data = await searchMovies(searchQuery, nextPage);
      if (data.Response === 'True') {
        setSearchResults((prev) => [...prev, ...data.Search]);
        setCurrentPage(nextPage);
        const total = parseInt(data.totalResults, 10) || 0;
        setHasMore(nextPage * 10 < total);
        setLoadedPagesCount(nextPage);
      } else {
        setHasMore(false);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [currentPage, hasMore, loading, searchQuery]);

  // jump to a specific page (replaces results)
  const goToPage = useCallback(
    async (page) => {
      if (!searchQuery || page < 1) return;
      setLoading(true);
      setError(null);
      try {
        const data = await searchMovies(searchQuery, page);
        if (data.Response === 'True') {
          const total = parseInt(data.totalResults, 10) || 0;
          setSearchResults(data.Search);
          setTotalResults(total);
          setCurrentPage(page);
          setHasMore(page * 10 < total);
          setLoadedPagesCount(page);
        } else {
          setSearchResults([]);
          setHasMore(false);
          setError(data.Error || 'No results');
        }
      } catch {
        setError('Failed to fetch');
      } finally {
        setLoading(false);
      }
    },
    [searchQuery]
  );

  // load all remaining pages
  const loadAll = useCallback(async () => {
    if (!searchQuery) return;
    const total = parseInt(totalResults, 10) || 0;
    const totalPages = Math.ceil(total / 10);
    if (totalPages <= currentPage) return;

    setLoadingAll(true);
    resetAbortController();
    const controller = abortControllerRef.current;
    let aggregated = [...searchResults];

    try {
      for (let page = currentPage + 1; page <= totalPages; page++) {
        if (controller.signal.aborted) break;
        const data = await searchMovies(searchQuery, page);
        if (data.Response === 'True') {
          aggregated = [...aggregated, ...data.Search];
          setSearchResults(aggregated);
          setCurrentPage(page);
          setLoadedPagesCount(page);
          setHasMore(page < totalPages);
        } else {
          break;
        }
      }
    } catch {
      // ignore errors / aborts
    } finally {
      setLoadingAll(false);
    }
  }, [searchQuery, currentPage, searchResults, totalResults]);

  const addFavorite = (movie) => {
    setFavorites((prev) => ({
      ...prev,
      [movie.imdbID]: movie,
    }));
  };

  const removeFavorite = (imdbID) => {
    setFavorites((prev) => {
      const copy = { ...prev };
      delete copy[imdbID];
      return copy;
    });
  };

  const isFavorite = (imdbID) => imdbID in favorites;

  return (
    <MovieContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        searchResults,
        totalResults,
        currentPage,
        hasMore,
        performSearch,
        loadMore,
        loadAll,
        goToPage,
        loading,
        loadingAll,
        loadedPagesCount,
        error,
        favorites: Object.values(favorites),
        addFavorite,
        removeFavorite,
        isFavorite,
        getMovieById,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};
