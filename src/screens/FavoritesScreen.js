import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";
import { removeFavorite } from "../redux/slices/favoritesSlice";
import { imageUrl } from "../services/tmdb";
import { COLORS, SPACING, FONTS, RADIUS } from "../constants/theme";

const FavoritesScreen = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const items = useSelector((s) => s.favorites.items);

    if (!items.length) {
        return (
            <>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.openDrawer()}>
                        <Text style={styles.menu}>☰</Text>
                    </TouchableOpacity>
                    <Text style={styles.title}>My List</Text>
                    <View style={{ width: 28 }} />
                </View>
                <View style={styles.empty}>
                    <Text style={styles.emptyIcon}>🎬</Text>
                    <Text style={styles.emptyTitle}>Your List is Empty</Text>
                    <Text style={styles.emptyText}>Add movies to your list to watch them later.</Text>
                </View>
            </>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.openDrawer()}>
                    <Text style={styles.menu}>☰</Text>
                </TouchableOpacity>
                <Text style={styles.title}>My List</Text>
                <View style={{ width: 28 }} />
            </View>
            <FlatList
                data={items}
                keyExtractor={(i) => String(i.id)}
                contentContainerStyle={{ padding: SPACING.lg, gap: SPACING.md }}
                renderItem={({ item }) => (
                    <Animated.View
                        entering={FadeIn}
                        exiting={FadeOut}
                        layout={Layout.springify()}
                        style={styles.card}
                    >
                        <TouchableOpacity
                            style={{ flexDirection: "row", flex: 1 }}
                            onPress={() => navigation.navigate("MovieDetails", { id: item.id })}
                        >
                            <Image source={{ uri: imageUrl(item.poster_path, "w185") }} style={styles.poster} />
                            <View style={styles.info}>
                                <Text style={styles.cardTitle} numberOfLines={1}>
                                    {item.title}
                                </Text>
                                <Text style={styles.cardMeta}>
                                    {item.release_date?.slice(0, 4)} • ★ {item.vote_average?.toFixed(1)}
                                </Text>
                                <Text style={styles.cardOverview} numberOfLines={3}>
                                    {item.overview}
                                </Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => dispatch(removeFavorite(item.id))} style={styles.remove}>
                            <Text style={styles.removeText}>✕</Text>
                        </TouchableOpacity>
                    </Animated.View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
    },
    menu: { color: COLORS.text, fontSize: 24 },
    title: { ...FONTS.h2 },
    empty: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLORS.background,
        paddingHorizontal: SPACING.xl,
    },
    emptyIcon: { fontSize: 64, marginBottom: SPACING.lg },
    emptyTitle: { ...FONTS.h2, marginBottom: SPACING.sm },
    emptyText: { color: COLORS.textMuted, textAlign: "center" },
    card: { flexDirection: "row", backgroundColor: COLORS.surface, borderRadius: RADIUS.md, overflow: "hidden" },
    poster: { width: 90, height: 130 },
    info: { flex: 1, padding: SPACING.md },
    cardTitle: { ...FONTS.h3, fontSize: 15 },
    cardMeta: { color: COLORS.textMuted, fontSize: 12, marginTop: 4 },
    cardOverview: { color: COLORS.textDim, fontSize: 12, marginTop: SPACING.sm, lineHeight: 16 },
    remove: { padding: SPACING.md, alignItems: "center", justifyContent: "center" },
    removeText: { color: COLORS.textMuted, fontSize: 18 },
});

export default FavoritesScreen;
