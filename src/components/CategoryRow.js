import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import MovieCard from "./MovieCard";
import Shimmer from "./Shimmer";
import { COLORS, SPACING, FONTS } from "../constants/theme";

const CategoryRow = ({ title, data, loading }) => (
    <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        {loading ? (
            <View style={{ flexDirection: "row", paddingHorizontal: SPACING.lg }}>
                {[1, 2, 3, 4].map((i) => (
                    <Shimmer key={i} width={120} height={180} style={{ marginRight: SPACING.sm }} />
                ))}
            </View>
        ) : (
            <FlatList
                data={data}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => <MovieCard movie={item} />}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: SPACING.lg }}
                initialNumToRender={5}
                windowSize={5}
                removeClippedSubviews
            />
        )}
    </View>
);

const styles = StyleSheet.create({
    row: { marginBottom: SPACING.xxl },
    title: { ...FONTS.h3, marginHorizontal: SPACING.lg, marginBottom: SPACING.md, color: COLORS.text },
});

export default CategoryRow;
