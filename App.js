import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider, useDispatch } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/redux/store';
import { loadFavorites } from './src/redux/slices/favoritesSlice';
import RootNavigator from './src/navigation/RootNavigator';
import SplashScreen from './src/screens/SplashScreen';

const Bootstrap = () => {
  const [ready, setReady] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => { dispatch(loadFavorites()); }, [dispatch]);
  if (!ready) return <SplashScreen onFinish={() => setReady(true)} />;
  return <RootNavigator />;
};

export default function App() {
  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <StatusBar style="light" />
          <Bootstrap />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Provider>
  );
}
