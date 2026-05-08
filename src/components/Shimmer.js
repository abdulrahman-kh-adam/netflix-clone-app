import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, interpolate } from 'react-native-reanimated';
import { COLORS, RADIUS } from '../constants/theme';

const Shimmer = ({ width, height, style }) => {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withRepeat(withTiming(1, { duration: 1200 }), -1, false);
  }, []);
  const animStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.5, 1], [0.3, 0.7, 0.3])
  }));
  return (
    <View style={[{ width, height, backgroundColor: COLORS.surfaceAlt, borderRadius: RADIUS.md, overflow: 'hidden' }, style]}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.border }, animStyle]} />
    </View>
  );
};

export default Shimmer;
