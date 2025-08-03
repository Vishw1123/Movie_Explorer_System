import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const searchMovies = async (query, page = 1) => {
  if (!query || query.trim() === '') return { Search: [], totalResults: '0', Response: 'False' };
  const params = {
    apikey: API_KEY,
    s: query,
    page,
    type: 'movie', // optional: movie/show/series, remove or parameterize if desired
  };
  const res = await api.get('', { params });
  return res.data;
};

export const getMovieById = async (imdbID) => {
  const params = {
    apikey: API_KEY,
    i: imdbID,
    plot: 'full',
  };
  const res = await api.get('', { params });
  return res.data;
};

