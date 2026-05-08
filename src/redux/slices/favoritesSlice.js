import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getItem, setItem, KEYS } from '../../utils/storage';

export const loadFavorites = createAsyncThunk('favorites/load', async () => {
  const data = await getItem(KEYS.FAVORITES);
  return data || [];
});

export const toggleFavorite = createAsyncThunk(
  'favorites/toggle',
  async (movie, { getState }) => {
    const list = getState().favorites.items;
    const exists = list.find(m => m.id === movie.id);
    const next = exists ? list.filter(m => m.id !== movie.id) : [movie, ...list];
    await setItem(KEYS.FAVORITES, next);
    return next;
  }
);

export const removeFavorite = createAsyncThunk(
  'favorites/remove',
  async (id, { getState }) => {
    const next = getState().favorites.items.filter(m => m.id !== id);
    await setItem(KEYS.FAVORITES, next);
    return next;
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadFavorites.fulfilled, (s, a) => { s.items = a.payload; s.status = 'succeeded'; })
      .addCase(toggleFavorite.fulfilled, (s, a) => { s.items = a.payload; })
      .addCase(removeFavorite.fulfilled, (s, a) => { s.items = a.payload; });
  }
});

export default favoritesSlice.reducer;
