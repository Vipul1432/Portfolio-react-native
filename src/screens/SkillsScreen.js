import React, { useState, useEffect, useRef } from 'react';
import {
    View, Text, StyleSheet, ScrollView, Image, Animated, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { skills } from '../data/portfolioData';

const categoryColors = [
    ['#7c3aed', '#4f46e5'],
    ['#06b6d4', '#3b82f6'],
    ['#ec4899', '#8b5cf6'],
    ['#f59e0b', '#ef4444'],
];

function AnimatedBar({ proficiency, color }) {
    const anim = useRef(new Animated.Value(0)).current;
    const { theme } = useTheme();

    useEffect(() => {
        Animated.timing(anim, { toValue: proficiency, duration: 1000, delay: 150, useNativeDriver: false }).start();
    }, [proficiency]);

    return (
        <View style={{ height: 6, backgroundColor: theme.surfaceAlt ?? '#1a1a2a', borderRadius: 6, overflow: 'hidden', marginTop: 8 }}>
            <Animated.View
                style={{
                    height: 6, borderRadius: 6, backgroundColor: color,
                    width: anim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
                }}
            />
        </View>
    );
}

export default function SkillsScreen() {
    const { theme } = useTheme();
    const [active, setActive] = useState(0);
    const s = makeStyles(theme);

    return (
        <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={s.sectionHeader}>
                <Text style={s.tag}>What I Know</Text>
                <Text style={s.title}>My Skills</Text>
                <View style={s.divider} />
            </View>

            {/* Category Pills */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 24 }}>
                <View style={{ flexDirection: 'row', gap: 10, paddingBottom: 4 }}>
                    {skills.map((cat, i) => (
                        <TouchableOpacity key={i} onPress={() => setActive(i)} activeOpacity={0.8}>
                            {active === i ? (
                                <LinearGradient colors={categoryColors[i]} style={s.pillActive} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                                    <Text style={s.pillActiveText}>{cat.categoryName.split(' ')[0]}</Text>
                                </LinearGradient>
                            ) : (
                                <View style={s.pill}>
                                    <Text style={s.pillText}>{cat.categoryName.split(' ')[0]}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Skills Card */}
            <View style={s.skillCard}>
                <LinearGradient
                    colors={[...categoryColors[active], 'transparent']}
                    style={s.skillCardAccent}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                />
                <View style={s.skillCardInner}>
                    <Text style={s.catTitle}>{skills[active].categoryName}</Text>

                    {skills[active].skills.map((sk, j) => (
                        <View key={`${active}-${j}`} style={s.skillRow}>
                            <View style={s.skillLeft}>
                                <View style={s.iconWrap}>
                                    <Image source={{ uri: sk.iconUrl }} style={s.skillIcon} />
                                </View>
                                <Text style={s.skillName}>{sk.name}</Text>
                            </View>
                            <View style={s.skillRight}>
                                <Text style={[s.skillPct, { color: categoryColors[active][0] }]}>{sk.proficiency}%</Text>
                            </View>
                            <View style={{ position: 'absolute', bottom: 0, left: 52, right: 0 }}>
                                <AnimatedBar proficiency={sk.proficiency} color={categoryColors[active][0]} />
                            </View>
                        </View>
                    ))}
                </View>
            </View>

            {/* All Tech Cloud */}
            <Text style={[s.catTitle, { marginBottom: 14, marginTop: 8 }]}>All Technologies</Text>
            <View style={s.tagCloud}>
                {skills.flatMap(c => c.skills).map((sk, i) => (
                    <View key={i} style={s.techTag}>
                        <Image source={{ uri: sk.iconUrl }} style={{ width: 14, height: 14, marginRight: 6 }} />
                        <Text style={s.techTagText}>{sk.name}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const makeStyles = (theme) => StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    content: { padding: 24, paddingBottom: 48 },
    sectionHeader: { marginBottom: 24 },
    tag: { fontSize: 11, color: theme.primary, fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
    title: { fontSize: 30, fontWeight: '900', color: theme.text, letterSpacing: -0.5 },
    divider: { width: 40, height: 3, borderRadius: 2, marginTop: 10, backgroundColor: theme.primary },
    pillActive: { borderRadius: 24, paddingHorizontal: 18, paddingVertical: 9 },
    pillActiveText: { fontSize: 13, color: '#fff', fontWeight: '700' },
    pill: {
        borderRadius: 24, paddingHorizontal: 18, paddingVertical: 9,
        backgroundColor: theme.card, borderWidth: 1, borderColor: theme.cardBorder,
    },
    pillText: { fontSize: 13, color: theme.textSecondary, fontWeight: '600' },
    skillCard: {
        backgroundColor: theme.card, borderRadius: 24,
        borderWidth: 1, borderColor: theme.cardBorder, overflow: 'hidden',
        marginBottom: 28, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 16, elevation: 5,
    },
    skillCardAccent: { height: 4 },
    skillCardInner: { padding: 20 },
    catTitle: { fontSize: 16, fontWeight: '800', color: theme.text, marginBottom: 20, letterSpacing: -0.2 },
    skillRow: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 22, paddingBottom: 8,
    },
    skillLeft: { flexDirection: 'row', alignItems: 'center' },
    iconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: theme.surfaceAlt ?? '#1a1a2a', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    skillIcon: { width: 20, height: 20 },
    skillName: { fontSize: 14, color: theme.text, fontWeight: '700' },
    skillRight: {},
    skillPct: { fontSize: 14, fontWeight: '800' },
    tagCloud: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    techTag: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: theme.card, borderRadius: 20, paddingHorizontal: 13, paddingVertical: 7,
        borderWidth: 1, borderColor: theme.cardBorder,
    },
    techTagText: { fontSize: 12, color: theme.textSecondary, fontWeight: '600' },
});
