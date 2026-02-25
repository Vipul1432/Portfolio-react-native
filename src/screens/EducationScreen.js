import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GraduationCap, MapPin, Star, CheckCircle } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { education } from '../data/portfolioData';

const degreeColors = [
    ['#7c3aed', '#4f46e5'],
    ['#06b6d4', '#3b82f6'],
];

export default function EducationScreen() {
    const { theme } = useTheme();
    const s = makeStyles(theme);

    return (
        <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
            <View style={s.sectionHeader}>
                <Text style={s.tag}>Academic Background</Text>
                <Text style={s.title}>Education</Text>
                <View style={s.divider} />
            </View>

            {education.map((edu, i) => (
                <View key={i} style={s.card}>
                    {/* Gradient banner */}
                    <LinearGradient colors={degreeColors[i % 2]} style={s.banner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                        <View style={s.bannerIcon}>
                            <GraduationCap size={26} color="#fff" />
                        </View>
                        <View style={{ flex: 1, marginLeft: 14 }}>
                            <Text style={s.degree} numberOfLines={2}>{edu.degree}</Text>
                            <Text style={s.institution}>{edu.institution}</Text>
                        </View>
                        {/* Score badge */}
                        <View style={s.scoreBadge}>
                            <Star size={12} color="#fff" />
                            <Text style={s.scoreText}>{edu.score}</Text>
                        </View>
                    </LinearGradient>

                    {/* Meta row */}
                    <View style={s.metaRow}>
                        <View style={s.metaItem}>
                            <MapPin size={13} color={theme.textMuted} />
                            <Text style={s.metaText}>{edu.location}</Text>
                        </View>
                        <View style={[s.durationPill, { backgroundColor: degreeColors[i % 2][0] + '20', borderColor: degreeColors[i % 2][0] + '55' }]}>
                            <Text style={[s.durationText, { color: degreeColors[i % 2][0] }]}>{edu.duration}</Text>
                        </View>
                    </View>

                    {/* Highlights */}
                    <View style={s.highlights}>
                        {edu.highlights.map((h, j) => (
                            <View key={j} style={s.highlightRow}>
                                <CheckCircle size={14} color={degreeColors[i % 2][0]} style={{ marginTop: 2 }} />
                                <Text style={s.highlightText}>{h}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            ))}
        </ScrollView>
    );
}

const makeStyles = (theme) => StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    content: { padding: 24, paddingBottom: 48 },
    sectionHeader: { marginBottom: 28 },
    tag: { fontSize: 11, color: theme.primary, fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
    title: { fontSize: 30, fontWeight: '900', color: theme.text, letterSpacing: -0.5 },
    divider: { width: 40, height: 3, borderRadius: 2, marginTop: 10, backgroundColor: theme.primary },
    card: {
        backgroundColor: theme.card, borderRadius: 24,
        borderWidth: 1, borderColor: theme.cardBorder, overflow: 'hidden', marginBottom: 24,
        shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 20, elevation: 6,
    },
    banner: { flexDirection: 'row', alignItems: 'flex-start', padding: 20 },
    bannerIcon: {
        width: 50, height: 50, borderRadius: 15,
        backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center',
    },
    degree: { fontSize: 14, fontWeight: '800', color: '#fff', lineHeight: 20, marginBottom: 4 },
    institution: { fontSize: 12, color: 'rgba(255,255,255,0.75)' },
    scoreBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12,
        paddingHorizontal: 10, paddingVertical: 5, alignSelf: 'flex-start',
    },
    scoreText: { fontSize: 12, color: '#fff', fontWeight: '800' },
    metaRow: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        padding: 16, borderBottomWidth: 1, borderBottomColor: theme.cardBorder,
    },
    metaItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    metaText: { fontSize: 12, color: theme.textMuted },
    durationPill: {
        borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1,
    },
    durationText: { fontSize: 12, fontWeight: '700' },
    highlights: { padding: 16 },
    highlightRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 10 },
    highlightText: { fontSize: 13, color: theme.textSecondary, lineHeight: 20, flex: 1 },
});
