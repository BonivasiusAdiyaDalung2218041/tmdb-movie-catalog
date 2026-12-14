const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const IMG = {
  poster: (path) => (path ? `https://image.tmdb.org/t/p/w500${path}` : null),
  backdrop: (path) => (path ? `https://image.tmdb.org/t/p/w1280${path}` : null),
};

async function request(endpoint, params = {}) {
  if (!API_KEY) {
    throw new Error('API key belum diisi. Buat file .env dan isi VITE_TMDB_API_KEY.');
  }
  const url = new URL(BASE_URL + endpoint);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', 'id-ID');
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(
      res.status === 401
        ? 'API key tidak valid. Periksa kembali isi file .env.'
        : `Permintaan gagal (kode ${res.status}).`
    );
  }
  return res.json();
}

export const getPopular = () => request('/movie/popular');
export const searchMovies = (query) => request('/search/movie', { query });
export const getMovieDetail = (id) => request(`/movie/${id}`);
