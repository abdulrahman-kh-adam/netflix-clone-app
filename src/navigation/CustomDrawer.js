import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';
import { COLORS, SPACING, FONTS, RADIUS } from '../constants/theme';

const items = [
  { label: 'Home', route: 'Home', icon: '🏠' },
  { label: 'My List', route: 'Favorites', icon: '❤️' }
];

const CustomDrawer = (props) => {
  const favCount = useSelector(s => s.favorites.items.length);
  const { state, navigation } = props;
  const activeRoute = state.routeNames[state.index];
  return (
    <LinearGradient colors={['#000', '#1a0000']} style={{ flex: 1 }}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
        <View style={styles.header}>
          <Text style={styles.brand}>NETFLIX</Text>
          <Text style={styles.tag}>Welcome back</Text>
        </View>
        <View style={styles.items}>
          {items.map(it => {
            const active = activeRoute === it.route;
            return (
              <TouchableOpacity
                key={it.route}
                style={[styles.item, active && styles.itemActive]}
                onPress={() => navigation.navigate(it.route)}
              >
                <Text style={styles.icon}>{it.icon}</Text>
                <Text style={[styles.label, active && styles.labelActive]}>{it.label}</Text>
                {it.route === 'Favorites' && favCount > 0 && (
                  <View style={styles.badge}><Text style={styles.badgeText}>{favCount}</Text></View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </DrawerContentScrollView>
      <Text style={styles.footer}>v1.0.0</Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: { padding: SPACING.xl, paddingTop: SPACING.xxl + SPACING.lg, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.border },
  brand: { color: COLORS.primary, fontSize: 28, fontWeight: '900', letterSpacing: 3 },
  tag: { color: COLORS.textMuted, marginTop: SPACING.xs, fontSize: 12 },
  items: { paddingVertical: SPACING.lg },
  item: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, borderRadius: RADIUS.md, marginHorizontal: SPACING.md },
  itemActive: { backgroundColor: 'rgba(229,9,20,0.15)' },
  icon: { fontSize: 18, marginRight: SPACING.md },
  label: { color: COLORS.text, fontSize: 16, fontWeight: '600', flex: 1 },
  labelActive: { color: COLORS.primary },
  badge: { backgroundColor: COLORS.primary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, minWidth: 22, alignItems: 'center' },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  footer: { color: COLORS.textDim, textAlign: 'center', padding: SPACING.lg, fontSize: 11 }
});

export default CustomDrawer;
