import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const SearchBar = ({ value, onChangeText, onClear }) => (
  <View style={styles.container}>
    <Text style={styles.icon}>🔍</Text>
    <TextInput
      placeholder="Search movies, shows..."
      placeholderTextColor={COLORS.textDim}
      value={value}
      onChangeText={onChangeText}
      style={styles.input}
      returnKeyType="search"
    />
    {!!value && (
      <TouchableOpacity onPress={onClear}>
        <Text style={styles.clear}>✕</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.surfaceAlt, marginHorizontal: SPACING.lg,
    paddingHorizontal: SPACING.md, borderRadius: RADIUS.md, height: 44
  },
  icon: { color: COLORS.textMuted, marginRight: SPACING.sm },
  input: { flex: 1, color: COLORS.text, fontSize: 14 },
  clear: { color: COLORS.textMuted, fontSize: 16, paddingHorizontal: SPACING.sm }
});

export default SearchBar;
