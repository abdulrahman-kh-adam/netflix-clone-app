import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, ActivityIndicator, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { fetchMovieDetails, imageUrl } from '../services/tmdb';
import { COLORS, SPACING, FONTS, RADIUS } from '../constants/theme';
import MovieCard from '../components/MovieCard';
import SectionTitle from '../components/SectionTitle';
import { useFavorite } from '../hooks/useFavorite';

const { width } = Dimensions.get('window');

const MovieDetailsScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggle } = useFavorite(movie);

  useEffect(() => {
    setLoading(true);
    fetchMovieDetails(id)
      .then(setMovie)
      .catch(() => setMovie(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}><ActivityIndicator color={COLORS.primary} size="large" /></View>
    );
  }
  if (!movie) {
    return <View style={styles.center}><Text style={{ color: COLORS.text }}>Failed to load</Text></View>;
  }

  const trailer = movie.videos?.results?.find(v => v.site === 'YouTube' && v.type === 'Trailer');
  const cast = movie.credits?.cast?.slice(0, 12) || [];
  const similar = movie.similar?.results?.slice(0, 12) || [];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View>
        <Image source={{ uri: imageUrl(movie.backdrop_path, 'w780') }} style={styles.backdrop} />
        <LinearGradient
          colors={['transparent', COLORS.background]}
          style={[StyleSheet.absoluteFill, { top: '40%' }]}
        />
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
      </View>

      <Animated.View entering={FadeInDown.duration(400)} style={styles.body}>
        <Text style={styles.title}>{movie.title}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>{movie.release_date?.slice(0, 4)}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.meta}>{movie.runtime}m</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={[styles.meta, { color: COLORS.gold }]}>★ {movie.vote_average?.toFixed(1)}</Text>
        </View>
        <View style={styles.genres}>
          {movie.genres?.map(g => (
            <View key={g.id} style={styles.genreChip}><Text style={styles.genreText}>{g.name}</Text></View>
          ))}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.btn, styles.btnPrimary]}>
            <Text style={styles.btnPrimaryText}>▶  Play</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={toggle}>
            <Text style={styles.btnSecondaryText}>{isFavorite ? '✓ My List' : '+ My List'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.overview}>{movie.overview}</Text>

        {trailer && (
          <>
            <SectionTitle>Trailer</SectionTitle>
            <TouchableOpacity
              style={styles.trailer}
              onPress={() => navigation.navigate('Trailer', { videoKey: trailer.key })}
            >
              <Image source={{ uri: `https://img.youtube.com/vi/${trailer.key}/hqdefault.jpg` }} style={styles.trailerImg} />
              <View style={styles.playOverlay}><Text style={styles.playIcon}>▶</Text></View>
            </TouchableOpacity>
          </>
        )}

        {!!cast.length && (
          <>
            <SectionTitle>Cast</SectionTitle>
            <FlatList
              data={cast}
              horizontal
              keyExtractor={(i) => String(i.id)}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: SPACING.lg }}
              renderItem={({ item }) => (
                <View style={styles.castItem}>
                  {item.profile_path ? (
                    <Image source={{ uri: imageUrl(item.profile_path, 'w185') }} style={styles.castImg} />
                  ) : (
                    <View style={[styles.castImg, { backgroundColor: COLORS.surfaceAlt }]} />
                  )}
                  <Text style={styles.castName} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.castChar} numberOfLines={1}>{item.character}</Text>
                </View>
              )}
            />
          </>
        )}

        {!!similar.length && (
          <>
            <SectionTitle>More Like This</SectionTitle>
            <FlatList
              data={similar}
              horizontal
              keyExtractor={(i) => String(i.id)}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: SPACING.xxl }}
              renderItem={({ item }) => <MovieCard movie={item} />}
            />
          </>
        )}
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
  backdrop: { width, height: width * 0.85 },
  back: { position: 'absolute', top: 44, left: SPACING.lg, width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  backText: { color: COLORS.text, fontSize: 26, lineHeight: 28 },
  body: { paddingHorizontal: SPACING.lg, marginTop: -60 },
  title: { ...FONTS.h1, fontSize: 26 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: SPACING.sm },
  meta: { color: COLORS.textMuted, fontSize: 13 },
  dot: { color: COLORS.textDim, marginHorizontal: SPACING.sm },
  genres: { flexDirection: 'row', flexWrap: 'wrap', marginTop: SPACING.md, gap: SPACING.xs },
  genreChip: { borderColor: COLORS.border, borderWidth: 1, paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: RADIUS.sm, marginRight: SPACING.xs, marginBottom: SPACING.xs },
  genreText: { color: COLORS.textMuted, fontSize: 11 },
  actions: { flexDirection: 'row', gap: SPACING.md, marginVertical: SPACING.lg },
  btn: { flex: 1, paddingVertical: SPACING.md, borderRadius: RADIUS.sm, alignItems: 'center' },
  btnPrimary: { backgroundColor: COLORS.text },
  btnPrimaryText: { color: '#000', fontWeight: '700' },
  btnSecondary: { backgroundColor: COLORS.surfaceAlt },
  btnSecondaryText: { color: COLORS.text, fontWeight: '700' },
  overview: { color: COLORS.text, lineHeight: 21, fontSize: 14 },
  trailer: { marginHorizontal: SPACING.lg, borderRadius: RADIUS.md, overflow: 'hidden' },
  trailerImg: { width: '100%', height: 200 },
  playOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)' },
  playIcon: { color: COLORS.text, fontSize: 40 },
  castItem: { width: 90, marginRight: SPACING.md },
  castImg: { width: 90, height: 90, borderRadius: 45, marginBottom: SPACING.xs },
  castName: { color: COLORS.text, fontSize: 12, fontWeight: '600' },
  castChar: { color: COLORS.textMuted, fontSize: 11 }
});

export default MovieDetailsScreen;
