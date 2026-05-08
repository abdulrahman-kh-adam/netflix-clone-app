import React from 'react';
import { TouchableOpacity, Image, StyleSheet, View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { imageUrl } from '../services/tmdb';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

const MovieCard = ({ movie, width = 120, height = 180 }) => {
  const navigation = useNavigation();
  const uri = imageUrl(movie.poster_path, 'w342');
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate('MovieDetails', { id: movie.id })}
      style={[styles.card, { width, height }]}
    >
      {uri ? (
        <Image source={{ uri }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText} numberOfLines={3}>{movie.title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { marginRight: SPACING.sm, borderRadius: RADIUS.md, overflow: 'hidden', backgroundColor: COLORS.surface },
  image: { width: '100%', height: '100%' },
  fallback: { alignItems: 'center', justifyContent: 'center', padding: SPACING.sm },
  fallbackText: { color: COLORS.textMuted, textAlign: 'center', fontSize: 12 }
});

export default MovieCard;
