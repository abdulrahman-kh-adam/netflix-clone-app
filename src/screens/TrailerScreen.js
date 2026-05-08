import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import { COLORS, SPACING } from '../constants/theme';

const TrailerScreen = ({ route, navigation }) => {
  const { videoKey } = route.params;
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.close} onPress={() => navigation.goBack()}>
        <Text style={styles.closeText}>✕</Text>
      </TouchableOpacity>
      <WebView
        source={{ uri: `https://www.youtube.com/embed/${videoKey}?autoplay=1` }}
        style={styles.web}
        allowsFullscreenVideo
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  web: { flex: 1, backgroundColor: '#000' },
  close: { position: 'absolute', top: 50, right: SPACING.lg, zIndex: 10, width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(0,0,0,0.7)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontSize: 18 }
});

export default TrailerScreen;
