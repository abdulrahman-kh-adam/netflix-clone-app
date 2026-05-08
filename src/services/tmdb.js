import axios from "axios";
import Constants from "expo-constants";

const extra = Constants.expoConfig?.extra || {};
export const TMDB_IMAGE_URL = extra.TMDB_IMAGE_URL || "https://image.tmdb.org/t/p";
const API_KEY = extra.TMDB_API_KEY;
const BASE_URL = extra.TMDB_BASE_URL || "https://api.themoviedb.org/3";

const api = axios.create({
    baseURL: BASE_URL,
    params: { api_key: API_KEY, language: "en-US" },
    timeout: 15000,
});

export const imageUrl = (path, size = "w500") => (path ? `${TMDB_IMAGE_URL}/${size}${path}` : null);

export const fetchCategory = (endpoint, params = {}) =>
    api.get(endpoint, { params }).then((r) => r.data.results || []);

export const fetchMovieDetails = (id) =>
    api
        .get(`/movie/${id}`, {
            params: { append_to_response: "credits,videos,similar" },
        })
        .then((r) => r.data);

export const searchMovies = (query, page = 1) =>
    api.get("/search/movie", { params: { query, page } }).then((r) => r.data.results || []);

export const discoverByGenre = (genreId, page = 1) =>
    api
        .get("/discover/movie", {
            params: { with_genres: genreId, page, sort_by: "popularity.desc" },
        })
        .then((r) => r.data.results || []);

export default api;
