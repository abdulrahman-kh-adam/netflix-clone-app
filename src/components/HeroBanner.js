import React from "react";
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeIn } from "react-native-reanimated";
import { imageUrl } from "../services/tmdb";
import { COLORS, FONTS, SPACING, RADIUS } from "../constants/theme";
import { useFavorite } from "../hooks/useFavorite";

const { width } = Dimensions.get("window");
const HEIGHT = width * 1.2;

const HeroBanner = ({ movie }) => {
    const navigation = useNavigation();
    const { isFavorite, toggle } = useFavorite(movie);
    if (!movie) return null;
    const bg = imageUrl(movie.backdrop_path || movie.poster_path, "w780");
    return (
        <Animated.View entering={FadeIn.duration(600)}>
            <ImageBackground source={{ uri: bg }} style={{ width, height: HEIGHT }}>
                <LinearGradient
                    colors={["transparent", "rgba(0,0,0,0.4)", COLORS.background]}
                    style={StyleSheet.absoluteFill}
                />
                <View style={styles.content}>
                    <Text style={styles.title} numberOfLines={2}>
                        {movie.title}
                    </Text>
                    <Text style={styles.meta} numberOfLines={2}>
                        {movie.overview}
                    </Text>
                    <View style={styles.actions}>
                        <TouchableOpacity
                            style={[styles.btn, styles.btnPrimary]}
                            onPress={() => navigation.navigate("MovieDetails", { id: movie.id })}
                        >
                            <Text style={styles.btnPrimaryText}>▶ Play</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={toggle}>
                            <Text style={styles.btnSecondaryText}>{isFavorite ? "✓  My List" : "+  My List"}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ImageBackground>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    content: { position: "absolute", bottom: SPACING.xl, left: 0, right: 0, paddingHorizontal: SPACING.lg },
    title: {
        ...FONTS.h1,
        fontSize: 30,
        marginBottom: SPACING.sm,
        textShadowColor: "rgba(0,0,0,0.8)",
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 6,
    },
    meta: { color: COLORS.textMuted, fontSize: 13, marginBottom: SPACING.lg },
    actions: { flexDirection: "row", gap: SPACING.md },
    btn: {
        flex: 1,
        paddingVertical: SPACING.md,
        borderRadius: RADIUS.sm,
        alignItems: "center",
        justifyContent: "center",
    },
    btnPrimary: { backgroundColor: COLORS.text },
    btnPrimaryText: { color: "#000", fontWeight: "700", fontSize: 15 },
    btnSecondary: { backgroundColor: "rgba(80,80,80,0.7)" },
    btnSecondaryText: { color: COLORS.text, fontWeight: "700", fontSize: 15 },
});

export default HeroBanner;
