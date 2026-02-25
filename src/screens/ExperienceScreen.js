import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Briefcase, ChevronDown, ChevronUp, Calendar } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { experiences } from '../data/portfolioData';

function ExperienceCard({ exp, index, theme }) {
    const [expanded, setExpanded] = useState(index === 0);
    const colors = [['#7c3aed', '#4f46e5'], ['#06b6d4', '#3b82f6']];
    const s = makeStyles(theme);

    return (
        <View style={s.card}>
            {/* Colored top bar */}
            <LinearGradient colors={colors[index % 2]} style={s.cardBar} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} />

            <View style={s.cardBody}>
                {/* Header row */}
                <View style={s.cardHeaderRow}>
                    <LinearGradient colors={colors[index % 2]} style={s.iconBg}>
                        <Briefcase size={18} color="#fff" />
                    </LinearGradient>
                    <View style={{ flex: 1, marginLeft: 14 }}>
                        <Text style={s.role}>{exp.role}</Text>
                        <Text style={s.company}>{exp.company}</Text>
                        <View style={s.durationRow}>
                            <Calendar size={11} color={theme.textMuted} />
                            <Text style={s.duration}>{exp.duration}</Text>
                        </View>
                    </View>
                </View>

                {/* Tech chips */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
                    <View style={{ flexDirection: 'row', gap: 7 }}>
                        {exp.technologies.map((tech, i) => (
                            <View key={i} style={[s.techChip, { borderColor: colors[index % 2][0] + '55' }]}>
                                <Text style={[s.techText, { color: colors[index % 2][0] }]}>{tech}</Text>
                            </View>
                        ))}
                    </View>
                </ScrollView>

                {/* Toggle */}
                <TouchableOpacity style={s.toggleRow} onPress={() => setExpanded(!expanded)} activeOpacity={0.7}>
                    <Text style={[s.toggleText, { color: colors[index % 2][0] }]}>
                        {expanded ? 'Hide Details' : 'View Details'}
                    </Text>
                    {expanded
                        ? <ChevronUp size={15} color={colors[index % 2][0]} />
                        : <ChevronDown size={15} color={colors[index % 2][0]} />}
                </TouchableOpacity>

                {expanded && (
                    <View style={s.responsList}>
                        {exp.responsibilities.map((r, i) => (
                            <View key={i} style={s.responsRow}>
                                <View style={[s.bullet, { backgroundColor: colors[index % 2][0] }]} />
                                <Text style={s.responsText}>{r}</Text>
                            </View>
                        ))}
                    </View>
                )}
            </View>
        </View>
    );
}

export default function ExperienceScreen() {
    const { theme } = useTheme();
    const s = makeStyles(theme);

    return (
        <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
            <View style={s.sectionHeader}>
                <Text style={s.tag}>My Journey</Text>
                <Text style={s.title}>Work Experience</Text>
                <View style={s.divider} />
            </View>

            {/* Timeline */}
            <View style={{ position: 'relative' }}>
                {/* Vertical line */}
                <View style={s.timelineLine} />
                {experiences.map((exp, i) => (
                    <View key={i} style={s.timelineItem}>
                        <View style={s.timelineDotWrap}>
                            <LinearGradient colors={i === 0 ? ['#7c3aed', '#4f46e5'] : ['#06b6d4', '#3b82f6']} style={s.timelineDot} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <ExperienceCard exp={exp} index={i} theme={theme} />
                        </View>
                    </View>
                ))}
            </View>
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
    timelineLine: {
        position: 'absolute', left: 14, top: 14, bottom: 14,
        width: 2, backgroundColor: theme.cardBorder,
    },
    timelineItem: { flexDirection: 'row', marginBottom: 24, alignItems: 'flex-start' },
    timelineDotWrap: { width: 30, paddingTop: 16, alignItems: 'center', zIndex: 1 },
    timelineDot: { width: 16, height: 16, borderRadius: 8 },
    card: {
        flex: 1, backgroundColor: theme.card, borderRadius: 20,
        borderWidth: 1, borderColor: theme.cardBorder, overflow: 'hidden', marginLeft: 12,
        shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 16, elevation: 4,
    },
    cardBar: { height: 4 },
    cardBody: { padding: 18 },
    cardHeaderRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
    iconBg: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    role: { fontSize: 15, fontWeight: '800', color: theme.text },
    company: { fontSize: 13, color: theme.textSecondary, marginTop: 2, fontWeight: '600' },
    durationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
    duration: { fontSize: 11, color: theme.textMuted },
    techChip: {
        borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4,
        backgroundColor: 'transparent', borderWidth: 1,
    },
    techText: { fontSize: 11, fontWeight: '700' },
    toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
    toggleText: { fontSize: 13, fontWeight: '700' },
    responsList: { marginTop: 8 },
    responsRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
    bullet: { width: 6, height: 6, borderRadius: 3, marginTop: 7, marginRight: 10 },
    responsText: { fontSize: 13, color: theme.textSecondary, lineHeight: 20, flex: 1 },
});
