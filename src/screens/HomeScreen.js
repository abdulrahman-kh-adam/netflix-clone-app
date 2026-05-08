import React, { useCallback, useEffect, useState } from 'react';
import { View, ScrollView, RefreshControl, StyleSheet, FlatList, Text, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loadAllCategories } from '../redux/slices/moviesSlice';
import { runSearch, filterByGenre, setQuery, setGenre, clearSearch } from '../redux/slices/searchSlice';
import { CATEGORIES } from '../constants/categories';
import HeroBanner from '../components/HeroBanner';
import CategoryRow from '../components/CategoryRow';
import SearchBar from '../components/SearchBar';
import GenreChips from '../components/GenreChips';
import MovieCard from '../components/MovieCard';
import { COLORS, SPACING, FONTS } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { byCategory, hero, status } = useSelector(s => s.movies);
  const { query, genreId, results, status: searchStatus } = useSelector(s => s.search);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { dispatch(loadAllCategories()); }, [dispatch]);

  useEffect(() => {
    const t = setTimeout(() => { if (query.trim()) dispatch(runSearch(query)); }, 350);
    return () => clearTimeout(t);
  }, [query]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await dispatch(loadAllCategories());
    setRefreshing(false);
  }, [dispatch]);

  const onGenreChange = (id) => {
    dispatch(setGenre(id));
    if (id) dispatch(filterByGenre(id)); else dispatch(clearSearch());
  };

  const isSearchMode = query.trim().length > 0 || genreId > 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.brand}>NETFLIX</Text>
        <View style={{ width: 28 }} />
      </View>

      <SearchBar
        value={query}
        onChangeText={(t) => dispatch(setQuery(t))}
        onClear={() => dispatch(clearSearch())}
      />
      <GenreChips active={genreId} onChange={onGenreChange} />

      {isSearchMode ? (
        <FlatList
          data={results}
          keyExtractor={(i) => String(i.id)}
          numColumns={3}
          renderItem={({ item }) => <MovieCard movie={item} width={'31%'} height={170} />}
          columnWrapperStyle={{ paddingHorizontal: SPACING.md, gap: SPACING.sm }}
          contentContainerStyle={{ paddingBottom: SPACING.xxl, gap: SPACING.sm }}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {searchStatus === 'loading' ? 'Searching...' : 'No results'}
            </Text>
          }
        />
      ) : (
        <ScrollView
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
          showsVerticalScrollIndicator={false}
        >
          <HeroBanner movie={hero} />
          {CATEGORIES.map(c => (
            <CategoryRow
              key={c.key}
              title={c.title}
              data={byCategory[c.key] || []}
              loading={status === 'loading' && !byCategory[c.key]}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  menu: { color: COLORS.text, fontSize: 24 },
  brand: { color: COLORS.primary, fontSize: 22, fontWeight: '900', letterSpacing: 2 },
  empty: { color: COLORS.textMuted, textAlign: 'center', marginTop: SPACING.xxl }
});

export default HomeScreen;
