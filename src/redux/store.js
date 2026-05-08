import { configureStore } from '@reduxjs/toolkit';
import movies from './slices/moviesSlice';
import favorites from './slices/favoritesSlice';
import search from './slices/searchSlice';

export const store = configureStore({
  reducer: { movies, favorites, search },
  middleware: (gDM) => gDM({ serializableCheck: false })
});
