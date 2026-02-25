import React, { useEffect, useRef } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    Linking, Animated, Dimensions, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Github, Linkedin, Mail, MapPin, ArrowRight, Download, Sparkles } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { personalInfo, socialLinks, stats, roles } from '../data/portfolioData';

const { width, height } = Dimensions.get('window');

const iconMap = { Github, Linkedin, Mail };

function GlassCard({ children, style }) {
    const { theme } = useTheme();
    return (
        <View style={[{
            backgroundColor: theme.card,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: theme.cardBorder,
            overflow: 'hidden',
        }, style]}>
            {children}
        </View>
    );
}

export default function HomeScreen() {
    const { theme, isDarkMode } = useTheme();
    const typedText = useTypingEffect(roles, 90, 45, 2200);
    const s = makeStyles(theme);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slide1 = useRef(new Animated.Value(40)).current;
    const slide2 = useRef(new Animated.Value(40)).current;
    const slide3 = useRef(new Animated.Value(40)).current;
    const scaleAnim = useRef(new Animated.Value(0.85)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.parallel([
                Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
                Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
                Animated.timing(slide1, { toValue: 0, duration: 600, useNativeDriver: true }),
            ]),
            Animated.timing(slide2, { toValue: 0, duration: 400, useNativeDriver: true }),
            Animated.timing(slide3, { toValue: 0, duration: 400, useNativeDriver: true }),
        ]).start();
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

                {/* ── HERO ── */}
                <LinearGradient colors={theme.gradientHero} style={s.hero}>
                    {/* Decorative orbs */}
                    <View style={[s.orb, { top: -40, right: -30, backgroundColor: theme.primaryGlow, width: 200, height: 200 }]} />
                    <View style={[s.orb, { top: 80, left: -50, backgroundColor: theme.accentGlow, width: 160, height: 160 }]} />

                    {/* Avatar */}
                    <Animated.View style={[s.avatarWrap, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
                        <LinearGradient colors={theme.gradientPrimary} style={s.avatarRing}>
                            <View style={s.avatar}>
                                <Text style={s.avatarText}>VK</Text>
                            </View>
                        </LinearGradient>
                        {/* Status badge */}
                        <View style={s.statusBadge}>
                            <View style={s.statusDot} />
                            <Text style={s.statusText}>{personalInfo.availability}</Text>
                        </View>
                    </Animated.View>

                    {/* Name */}
                    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slide1 }] }}>
                        <Text style={s.greeting}>Hello, I'm</Text>
                        <Text style={s.name}>{personalInfo.name}</Text>
                    </Animated.View>

                    {/* Typing role */}
                    <Animated.View style={[s.roleRow, { opacity: fadeAnim, transform: [{ translateY: slide2 }] }]}>
                        <LinearGradient colors={['rgba(124,58,237,0.15)', 'rgba(6,182,212,0.15)']} style={s.roleTag} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                            <Sparkles size={14} color={theme.primary} style={{ marginRight: 6 }} />
                            <Text style={s.roleText}>{typedText || ' '}</Text>
                            <Text style={s.roleCursor}>|</Text>
                        </LinearGradient>
                    </Animated.View>

                    {/* Location */}
                    <Animated.View style={[s.locationRow, { opacity: fadeAnim }]}>
                        <MapPin size={13} color={theme.textMuted} />
                        <Text style={s.locationText}>{personalInfo.location}</Text>
                    </Animated.View>

                    {/* Social links */}
                    <Animated.View style={[s.socialRow, { opacity: fadeAnim, transform: [{ translateY: slide3 }] }]}>
                        {socialLinks.map((link) => {
                            const Icon = iconMap[link.icon];
                            return (
                                <TouchableOpacity
                                    key={link.label}
                                    style={s.socialBtn}
                                    onPress={() => Linking.openURL(link.url)}
                                    activeOpacity={0.7}
                                >
                                    {Icon && <Icon size={19} color={theme.primary} />}
                                </TouchableOpacity>
                            );
                        })}
                    </Animated.View>

                    {/* CTAs */}
                    <Animated.View style={[s.ctaRow, { opacity: fadeAnim }]}>
                        <TouchableOpacity onPress={() => Linking.openURL('https://github.com/Vipul1432')} activeOpacity={0.85}>
                            <LinearGradient colors={theme.gradientPrimary} style={s.primaryBtn} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                                <Text style={s.primaryBtnText}>View Projects</Text>
                                <ArrowRight size={16} color="#fff" />
                            </LinearGradient>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={s.secondaryBtn}
                            onPress={() => Linking.openURL(`mailto:${personalInfo.email}`)}
                            activeOpacity={0.8}
                        >
                            <Text style={s.secondaryBtnText}>Hire Me</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </LinearGradient>

                {/* ── STATS ── */}
                <View style={s.statsSection}>
                    {stats.map((stat, i) => (
                        <GlassCard key={i} style={s.statCard}>
                            <LinearGradient colors={['rgba(124,58,237,0.1)', 'transparent']} style={s.statGrad}>
                                <Text style={s.statNumber}>{stat.number}</Text>
                                <Text style={s.statLabel}>{stat.label}</Text>
                            </LinearGradient>
                        </GlassCard>
                    ))}
                </View>

                {/* ── QUICK ABOUT ── */}
                <View style={s.sectionPad}>
                    <Text style={s.sectionLabel}>About</Text>
                    <GlassCard>
                        <View style={{ padding: 20 }}>
                            <Text style={s.aboutText}>
                                Full Stack Developer with <Text style={{ color: theme.primary, fontWeight: '700' }}>3+ years</Text> of experience building high-performance web apps with Angular, ASP.NET Core, and modern cloud technologies.
                            </Text>
                            <TouchableOpacity style={s.learnMoreBtn} activeOpacity={0.7}>
                                <Text style={s.learnMoreText}>Read Full Bio</Text>
                                <ArrowRight size={14} color={theme.primary} />
                            </TouchableOpacity>
                        </View>
                    </GlassCard>
                </View>
            </ScrollView>
        </View>
    );
}

const makeStyles = (theme) => StyleSheet.create({
    hero: {
        minHeight: height * 0.72,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 28,
        paddingTop: 40,
        paddingBottom: 48,
        overflow: 'hidden',
    },
    orb: { position: 'absolute', borderRadius: 999, opacity: 0.6 },
    avatarWrap: { alignItems: 'center', marginBottom: 22 },
    avatarRing: { width: 110, height: 110, borderRadius: 55, padding: 3, justifyContent: 'center', alignItems: 'center' },
    avatar: {
        width: 104, height: 104, borderRadius: 52,
        backgroundColor: theme.card, justifyContent: 'center', alignItems: 'center',
    },
    avatarText: { fontSize: 38, fontWeight: '900', color: theme.primary },
    statusBadge: {
        flexDirection: 'row', alignItems: 'center', marginTop: 10,
        backgroundColor: theme.card, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5,
        borderWidth: 1, borderColor: theme.success,
        shadowColor: theme.success, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
    },
    statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: theme.success, marginRight: 6 },
    statusText: { fontSize: 11, color: theme.success, fontWeight: '700', letterSpacing: 0.5 },
    greeting: { fontSize: 16, color: theme.textSecondary, textAlign: 'center', marginBottom: 4, letterSpacing: 1 },
    name: {
        fontSize: 40, fontWeight: '900', color: theme.text, textAlign: 'center',
        letterSpacing: -1, lineHeight: 46, marginBottom: 14,
    },
    roleRow: { flexDirection: 'row', marginBottom: 14 },
    roleTag: {
        flexDirection: 'row', alignItems: 'center',
        borderRadius: 24, paddingHorizontal: 18, paddingVertical: 9,
        borderWidth: 1, borderColor: 'rgba(124,58,237,0.25)',
    },
    roleText: { fontSize: 15, color: theme.primary, fontWeight: '700' },
    roleCursor: { fontSize: 15, color: theme.accent, fontWeight: '700' },
    locationRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 22 },
    locationText: { fontSize: 13, color: theme.textMuted, marginLeft: 4 },
    socialRow: { flexDirection: 'row', gap: 12, marginBottom: 28 },
    socialBtn: {
        width: 46, height: 46, borderRadius: 23,
        backgroundColor: theme.card, borderWidth: 1, borderColor: theme.cardBorder,
        justifyContent: 'center', alignItems: 'center',
        shadowColor: theme.primary, shadowOpacity: 0.2, shadowRadius: 10, elevation: 4,
    },
    ctaRow: { flexDirection: 'row', gap: 14 },
    primaryBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        borderRadius: 28, paddingHorizontal: 26, paddingVertical: 14,
        shadowColor: theme.primary, shadowOpacity: 0.4, shadowRadius: 14, elevation: 8,
    },
    primaryBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
    secondaryBtn: {
        borderRadius: 28, paddingHorizontal: 26, paddingVertical: 14,
        borderWidth: 1.5, borderColor: theme.primary,
    },
    secondaryBtnText: { color: theme.primary, fontWeight: '700', fontSize: 15 },
    statsSection: { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginTop: -24, marginBottom: 28 },
    statCard: { flex: 1 },
    statGrad: { alignItems: 'center', paddingVertical: 18, paddingHorizontal: 8, borderRadius: 20 },
    statNumber: { fontSize: 26, fontWeight: '900', color: theme.primary, marginBottom: 4 },
    statLabel: { fontSize: 10, color: theme.textSecondary, textAlign: 'center', letterSpacing: 0.3 },
    sectionPad: { paddingHorizontal: 20, marginBottom: 16 },
    sectionLabel: {
        fontSize: 11, color: theme.primary, fontWeight: '800', letterSpacing: 2,
        textTransform: 'uppercase', marginBottom: 12,
    },
    aboutText: { fontSize: 14, color: theme.textSecondary, lineHeight: 23, marginBottom: 14 },
    learnMoreBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    learnMoreText: { fontSize: 13, color: theme.primary, fontWeight: '700' },
});
