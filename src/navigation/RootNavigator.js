import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import MovieDetailsScreen from '../screens/MovieDetailsScreen';
import TrailerScreen from '../screens/TrailerScreen';
import CustomDrawer from './CustomDrawer';
import { COLORS } from '../constants/theme';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const DrawerNav = () => (
  <Drawer.Navigator
    drawerContent={(props) => <CustomDrawer {...props} />}
    screenOptions={{
      headerShown: false,
      drawerStyle: { backgroundColor: COLORS.background, width: 280 },
      sceneContainerStyle: { backgroundColor: COLORS.background }
    }}
  >
    <Drawer.Screen name="Home" component={HomeScreen} />
    <Drawer.Screen name="Favorites" component={FavoritesScreen} />
  </Drawer.Navigator>
);

const theme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: COLORS.background, card: COLORS.background, primary: COLORS.primary }
};

const RootNavigator = () => (
  <NavigationContainer theme={theme}>
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.background }, animation: 'fade' }}>
      <Stack.Screen name="Main" component={DrawerNav} />
      <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="Trailer" component={TrailerScreen} options={{ animation: 'slide_from_bottom', presentation: 'modal' }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default RootNavigator;
