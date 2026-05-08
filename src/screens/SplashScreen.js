import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSequence, withDelay, Easing, runOnJS } from 'react-native-reanimated';
import { COLORS } from '../constants/theme';

const SplashScreen = ({ onFinish }) => {
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 600 });
    scale.value = withSequence(
      withTiming(1.1, { duration: 900, easing: Easing.out(Easing.exp) }),
      withTiming(1, { duration: 400 }),
      withDelay(600, withTiming(1.4, { duration: 500 }, () => {
        runOnJS(onFinish)();
      }))
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={style}>
        <Text style={styles.logo}>NETFLIX</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' },
  logo: {
    color: COLORS.primary, fontSize: 64, fontWeight: '900', letterSpacing: 8,
    textShadowColor: 'rgba(229,9,20,0.6)', textShadowOffset: { width: 0, height: 4 }, textShadowRadius: 16
  }
});

export default SplashScreen;
