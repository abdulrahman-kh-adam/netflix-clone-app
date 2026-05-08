import React from "react";
import { ScrollView, TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS } from "../constants/theme";
import { GENRES } from "../constants/categories";

const GenreChips = ({ active, onChange }) => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {GENRES.map((g) => {
            const selected = g.id === active;
            return (
                <TouchableOpacity
                    key={g.id}
                    onPress={() => onChange(g.id)}
                    style={[styles.chip, selected && styles.chipActive]}
                >
                    <Text style={[styles.text, selected && styles.textActive]}>{g.name}</Text>
                </TouchableOpacity>
            );
        })}
    </ScrollView>
);

const styles = StyleSheet.create({
    row: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        gap: SPACING.sm,
        marginBottom: "100px",
    },
    chip: {
        paddingHorizontal: SPACING.md,
        paddingVertical: 6,
        borderRadius: RADIUS.xl,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginRight: SPACING.sm,
        height: 32,
    },
    chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    text: { color: COLORS.textMuted, fontSize: 13, fontWeight: "600" },
    textActive: { color: COLORS.text },
});

export default GenreChips;
