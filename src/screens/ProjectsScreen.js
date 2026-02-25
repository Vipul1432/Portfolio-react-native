import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Github, ExternalLink, ChevronDown, ChevronUp, Zap } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { projects } from '../data/portfolioData';

const cardGradients = [
    ['#7c3aed', '#4f46e5'],
    ['#06b6d4', '#0891b2'],
    ['#ec4899', '#8b5cf6'],
];

function ProjectCard({ project, index, theme }) {
    const [expanded, setExpanded] = useState(false);
    const grad = cardGradients[index % 3];
    const s = makeStyles(theme);

    return (
        <View style={s.card}>
            {/* Gradient header */}
            <LinearGradient colors={grad} style={s.cardHeader} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <View style={s.projectNumBadge}>
                    <Text style={s.projectNum}>0{index + 1}</Text>
                </View>
                <Text style={s.projectTitle}>{project.title}</Text>
                <View style={s.linksRow}>
                    <TouchableOpacity
                        style={s.linkBtn}
                        onPress={() => Linking.openURL(project.githubUrl)}
                        activeOpacity={0.8}
                    >
                        <Github size={14} color="#fff" />
                        <Text style={s.linkText}>Code</Text>
                    </TouchableOpacity>
                    {project.liveUrl && (
                        <TouchableOpacity
                            style={[s.linkBtn, s.liveLinkBtn]}
                            onPress={() => Linking.openURL(project.liveUrl)}
                            activeOpacity={0.8}
                        >
                            <ExternalLink size={14} color={grad[0]} />
                            <Text style={[s.linkText, { color: grad[0] }]}>Live</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </LinearGradient>

            <View style={{ padding: 18 }}>
                {/* Description */}
                <Text style={s.desc} numberOfLines={expanded ? undefined : 3}>
                    {project.description}
                </Text>
                <TouchableOpacity onPress={() => setExpanded(!expanded)} style={s.expandRow} activeOpacity={0.7}>
                    <Text style={[s.expandText, { color: grad[0] }]}>{expanded ? 'Show less' : 'Read more'}</Text>
                    {expanded
                        ? <ChevronUp size={14} color={grad[0]} />
                        : <ChevronDown size={14} color={grad[0]} />}
                </TouchableOpacity>

                {/* Features */}
                {expanded && (
                    <View style={s.features}>
                        <Text style={s.featuresTitle}>Features</Text>
                        {project.features.map((f, i) => (
                            <View key={i} style={s.featureRow}>
                                <Zap size={12} color={grad[0]} />
                                <Text style={s.featureText}>{f}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Tech tags */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <View style={{ flexDirection: 'row', gap: 7, paddingTop: 2 }}>
                        {project.technologies.map((t, i) => (
                            <View key={i} style={[s.techChip, { borderColor: grad[0] + '55' }]}>
                                <Text style={[s.techText, { color: grad[0] }]}>{t}</Text>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}

export default function ProjectsScreen() {
    const { theme } = useTheme();
    const s = makeStyles(theme);

    return (
        <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
            <View style={s.sectionHeader}>
                <Text style={s.tag}>What I've Built</Text>
                <Text style={s.title}>Projects</Text>
                <View style={s.divider} />
            </View>

            {projects.map((project, i) => (
                <ProjectCard key={i} project={project} index={i} theme={theme} />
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
    cardHeader: { padding: 20, paddingBottom: 18 },
    projectNumBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10,
        paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 10,
    },
    projectNum: { fontSize: 12, color: '#fff', fontWeight: '800', letterSpacing: 1 },
    projectTitle: { fontSize: 20, fontWeight: '900', color: '#fff', marginBottom: 14, letterSpacing: -0.3 },
    linksRow: { flexDirection: 'row', gap: 10 },
    linkBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12,
        paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    },
    liveLinkBtn: { backgroundColor: '#fff' },
    linkText: { fontSize: 12, color: '#fff', fontWeight: '700' },
    desc: { fontSize: 14, color: theme.textSecondary, lineHeight: 22, marginBottom: 6 },
    expandRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 14 },
    expandText: { fontSize: 13, fontWeight: '700' },
    features: { marginBottom: 14 },
    featuresTitle: { fontSize: 13, fontWeight: '800', color: theme.text, marginBottom: 10 },
    featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 7 },
    featureText: { fontSize: 13, color: theme.textSecondary },
    techChip: {
        borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4,
        backgroundColor: 'transparent', borderWidth: 1,
    },
    techText: { fontSize: 11, fontWeight: '700' },
});
