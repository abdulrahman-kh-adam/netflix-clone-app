import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCategory } from '../../services/tmdb';
import { CATEGORIES } from '../../constants/categories';

export const loadAllCategories = createAsyncThunk(
  'movies/loadAll',
  async () => {
    const results = await Promise.all(
      CATEGORIES.map(c => fetchCategory(c.endpoint, c.params || {}).then(data => ({ key: c.key, data })))
    );
    return results.reduce((acc, { key, data }) => ({ ...acc, [key]: data }), {});
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: { byCategory: {}, status: 'idle', error: null, hero: null },
  reducers: {
    setHero: (state, action) => { state.hero = action.payload; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadAllCategories.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(loadAllCategories.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.byCategory = a.payload;
        const trending = a.payload.trending || [];
        if (trending.length && !s.hero) {
          s.hero = trending[Math.floor(Math.random() * Math.min(5, trending.length))];
        }
      })
      .addCase(loadAllCategories.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; });
  }
});

export const { setHero } = moviesSlice.actions;
export default moviesSlice.reducer;
