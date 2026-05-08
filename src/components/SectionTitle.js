import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONTS } from '../constants/theme';

const SectionTitle = ({ children }) => (
  <Text style={styles.title}>{children}</Text>
);

const styles = StyleSheet.create({
  title: { ...FONTS.h3, marginHorizontal: SPACING.lg, marginTop: SPACING.lg, marginBottom: SPACING.md }
});

export default SectionTitle;
