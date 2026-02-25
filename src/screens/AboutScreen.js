import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Code2, Server, Palette, Mail, MapPin, Award, Download } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { personalInfo, coreCompetencies, stats } from '../data/portfolioData';

const compIcons = [Code2, Server, Palette];
const compGradients = [
    ['#7c3aed', '#4f46e5'],
    ['#06b6d4', '#3b82f6'],
    ['#ec4899', '#8b5cf6'],
];

function SectionHeader({ tag, title }) {
    const { theme } = useTheme();
    return (
        <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 11, color: '#7c3aed', fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>{tag}</Text>
            <Text style={{ fontSize: 30, fontWeight: '900', color: theme.text, letterSpacing: -0.5 }}>{title}</Text>
            <View style={{ width: 40, height: 3, borderRadius: 2, marginTop: 10, backgroundColor: '#7c3aed' }} />
        </View>
    );
}

export default function AboutScreen() {
    const { theme } = useTheme();
    const s = makeStyles(theme);

    return (
        <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
            <SectionHeader tag="Get To Know Me" title="About Me" />

            {/* Profile Hero Card */}
            <View style={s.profileCard}>
                <LinearGradient colors={theme.gradientPrimary} style={s.profileBanner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                    <View style={s.profileAvatarBg}>
                        <Text style={s.profileAvatarText}>VK</Text>
                    </View>
                    <View style={{ flex: 1, marginLeft: 16 }}>
                        <Text style={{ fontSize: 20, fontWeight: '900', color: '#fff' }}>{personalInfo.name}</Text>
                        <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 3 }}>Full Stack Developer</Text>
                        <View style={s.statusRow}>
                            <View style={s.statusDot} />
                            <Text style={s.statusTxt}>{personalInfo.availability}</Text>
                        </View>
                    </View>
                </LinearGradient>

                <View style={{ padding: 20 }}>
                    <Text style={s.bio}>
                        A passionate Full Stack Developer with{' '}
                        <Text style={{ color: theme.primary, fontWeight: '700' }}>3+ years</Text> of experience building robust,
                        scalable applications. I specialize in Angular and ASP.NET Core, crafting solutions
                        that blend clean architecture with intuitive user experiences.
                    </Text>
                    <Text style={s.bio}>
                        I thrive on solving complex problems, integrating cutting-edge technologies like{' '}
                        <Text style={{ color: theme.accent, fontWeight: '700' }}>AI/ML, Redis, Elasticsearch</Text>, and
                        continuously growing as an engineer.
                    </Text>

                    {/* Download CV Button */}
                    <TouchableOpacity
                        onPress={() => Linking.openURL('https://drive.google.com/file/d/1fS5UKj1jSkHyerZXmtj0J1MUnAl0q4NT/view?usp=sharing')}
                        activeOpacity={0.85}
                        style={{ marginTop: 6 }}
                    >
                        <LinearGradient
                            colors={theme.gradientPrimary}
                            style={s.downloadBtn}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Download size={16} color="#fff" />
                            <Text style={s.downloadBtnText}>Download CV</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Stats */}
            <View style={s.statsRow}>
                {stats.map((stat, i) => (
                    <View key={i} style={s.statItem}>
                        <Text style={s.statNum}>{stat.number}</Text>
                        <Text style={s.statLabel}>{stat.label}</Text>
                    </View>
                ))}
            </View>

            {/* Core Competencies */}
            <Text style={s.subTitle}>Core Competencies</Text>
            {coreCompetencies.map((comp, i) => {
                const Icon = compIcons[i];
                return (
                    <View key={i} style={s.compCard}>
                        <LinearGradient colors={compGradients[i]} style={s.compIcon}>
                            <Icon size={20} color="#fff" />
                        </LinearGradient>
                        <View style={{ flex: 1, marginLeft: 14 }}>
                            <Text style={s.compName}>{comp.name}</Text>
                            <Text style={s.compDesc}>{comp.description}</Text>
                        </View>
                    </View>
                );
            })}

            {/* Info Table */}
            <Text style={[s.subTitle, { marginTop: 24 }]}>Quick Info</Text>
            <View style={s.infoCard}>
                {[
                    { label: 'Location', value: personalInfo.location, icon: MapPin },
                    { label: 'Email', value: personalInfo.email, icon: Mail },
                    { label: 'Status', value: personalInfo.availability, icon: Award },
                ].map((item, i) => (
                    <View key={i} style={[s.infoRow, i < 2 && s.infoRowBorder]}>
                        <View style={s.infoLeft}>
                            <item.icon size={14} color={theme.primary} />
                            <Text style={s.infoLabel}>{item.label}</Text>
                        </View>
                        <Text style={s.infoValue} numberOfLines={1}>{item.value}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const makeStyles = (theme) => StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    content: { padding: 24, paddingBottom: 48 },
    profileCard: {
        backgroundColor: theme.card, borderRadius: 24,
        borderWidth: 1, borderColor: theme.cardBorder,
        overflow: 'hidden', marginBottom: 20,
        shadowColor: theme.primary, shadowOpacity: 0.12, shadowRadius: 20, elevation: 6,
    },
    profileBanner: { flexDirection: 'row', alignItems: 'center', padding: 20 },
    profileAvatarBg: {
        width: 60, height: 60, borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center', alignItems: 'center',
    },
    profileAvatarText: { fontSize: 22, fontWeight: '900', color: '#fff' },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
    statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#10b981', marginRight: 5 },
    statusTxt: { fontSize: 11, color: 'rgba(255,255,255,0.8)', fontWeight: '700' },
    bio: { fontSize: 14, color: theme.textSecondary, lineHeight: 23, marginBottom: 10 },
    statsRow: {
        flexDirection: 'row', backgroundColor: theme.card, borderRadius: 20,
        borderWidth: 1, borderColor: theme.cardBorder, overflow: 'hidden', marginBottom: 28,
    },
    statItem: {
        flex: 1, alignItems: 'center', paddingVertical: 20,
        borderRightWidth: 1, borderRightColor: theme.cardBorder,
    },
    statNum: { fontSize: 26, fontWeight: '900', color: theme.primary },
    statLabel: { fontSize: 10, color: theme.textSecondary, marginTop: 4, textAlign: 'center', letterSpacing: 0.3 },
    subTitle: { fontSize: 17, fontWeight: '800', color: theme.text, marginBottom: 14, letterSpacing: -0.3 },
    compCard: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: theme.card, borderRadius: 18, padding: 16,
        borderWidth: 1, borderColor: theme.cardBorder, marginBottom: 12,
        shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, elevation: 3,
    },
    compIcon: { width: 46, height: 46, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    compName: { fontSize: 15, fontWeight: '800', color: theme.text, marginBottom: 4 },
    compDesc: { fontSize: 12, color: theme.textSecondary, lineHeight: 18 },
    infoCard: {
        backgroundColor: theme.card, borderRadius: 20,
        borderWidth: 1, borderColor: theme.cardBorder, overflow: 'hidden',
    },
    infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 18 },
    infoRowBorder: { borderBottomWidth: 1, borderBottomColor: theme.cardBorder },
    infoLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    infoLabel: { fontSize: 13, color: theme.textMuted, fontWeight: '600' },
    infoValue: { fontSize: 13, color: theme.text, flex: 1, textAlign: 'right', marginLeft: 20 },
    downloadBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        borderRadius: 14, paddingVertical: 13, paddingHorizontal: 24,
        shadowColor: '#7c3aed', shadowOpacity: 0.35, shadowRadius: 12, elevation: 6,
    },
    downloadBtnText: { fontSize: 14, color: '#fff', fontWeight: '800' },
});
