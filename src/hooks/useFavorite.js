import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/slices/favoritesSlice';

export const useFavorite = (movie) => {
  const dispatch = useDispatch();
  const isFavorite = useSelector(s => !!s.favorites.items.find(m => m.id === movie?.id));
  const toggle = () => movie && dispatch(toggleFavorite(movie));
  return { isFavorite, toggle };
};
