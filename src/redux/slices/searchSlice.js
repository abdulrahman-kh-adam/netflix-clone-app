import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { searchMovies, discoverByGenre } from '../../services/tmdb';

export const runSearch = createAsyncThunk('search/run', async (query) => {
  if (!query?.trim()) return [];
  return await searchMovies(query.trim());
});

export const filterByGenre = createAsyncThunk('search/byGenre', async (genreId) => {
  if (!genreId) return [];
  return await discoverByGenre(genreId);
});

const searchSlice = createSlice({
  name: 'search',
  initialState: { query: '', genreId: 0, results: [], status: 'idle' },
  reducers: {
    setQuery: (s, a) => { s.query = a.payload; },
    setGenre: (s, a) => { s.genreId = a.payload; },
    clearSearch: (s) => { s.query = ''; s.results = []; s.genreId = 0; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(runSearch.pending, (s) => { s.status = 'loading'; })
      .addCase(runSearch.fulfilled, (s, a) => { s.status = 'succeeded'; s.results = a.payload; })
      .addCase(filterByGenre.pending, (s) => { s.status = 'loading'; })
      .addCase(filterByGenre.fulfilled, (s, a) => { s.status = 'succeeded'; s.results = a.payload; });
  }
});

export const { setQuery, setGenre, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
