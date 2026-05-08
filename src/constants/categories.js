export const CATEGORIES = [
  { key: 'trending', title: 'Trending Now', endpoint: '/trending/movie/week' },
  { key: 'top_rated', title: 'Top Rated', endpoint: '/movie/top_rated' },
  { key: 'popular', title: 'Popular on Netflix', endpoint: '/movie/popular' },
  { key: 'upcoming', title: 'Coming Soon', endpoint: '/movie/upcoming' },
  { key: 'action', title: 'Action & Adventure', endpoint: '/discover/movie', params: { with_genres: 28 } },
  { key: 'comedy', title: 'Comedies', endpoint: '/discover/movie', params: { with_genres: 35 } },
  { key: 'horror', title: 'Horror', endpoint: '/discover/movie', params: { with_genres: 27 } }
];

export const GENRES = [
  { id: 0, name: 'All' },
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' }
];
