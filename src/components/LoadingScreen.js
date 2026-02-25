import React, { useEffect, useRef, useState } from 'react';
import {
    View, Text, StyleSheet, Animated, Dimensions, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function LoadingScreen({ onDone }) {
    const [progress, setProgress] = useState(0);

    // Animations
    const scaleAnim = useRef(new Animated.Value(0.6)).current;
    const fadeLogoAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const barWidth = useRef(new Animated.Value(0)).current;
    const fadeScreenAnim = useRef(new Animated.Value(1)).current;
    const fadePercentAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Entrance animation
        Animated.parallel([
            Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 7, useNativeDriver: true }),
            Animated.timing(fadeLogoAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.timing(fadePercentAnim, { toValue: 1, duration: 800, delay: 300, useNativeDriver: true }),
        ]).start();

        // Pulse loop on VK text
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 0.5, duration: 900, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
            ])
        ).start();

        // Progress counter
        let current = 0;
        const interval = setInterval(() => {
            current += 10;
            setProgress(current);

            // Animate bar width
            Animated.timing(barWidth, {
                toValue: (current / 100) * (width - 96),
                duration: 140,
                useNativeDriver: false,
            }).start();

            if (current >= 100) {
                clearInterval(interval);
                // Fade out screen after a short pause
                setTimeout(() => {
                    Animated.timing(fadeScreenAnim, {
                        toValue: 0,
                        duration: 500,
                        useNativeDriver: true,
                    }).start(() => onDone && onDone());
                }, 400);
            }
        }, 160);

        return () => clearInterval(interval);
    }, []);

    return (
        <Animated.View style={[styles.overlay, { opacity: fadeScreenAnim }]}>
            <StatusBar barStyle="light-content" backgroundColor="#070711" />
            <LinearGradient
                colors={['#070711', '#1a0a2e', '#070d1a']}
                style={styles.container}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                {/* Decorative orbs */}
                <View style={[styles.orb, { top: '15%', left: '10%', backgroundColor: 'rgba(124,58,237,0.18)', width: 180, height: 180 }]} />
                <View style={[styles.orb, { bottom: '20%', right: '5%', backgroundColor: 'rgba(6,182,212,0.12)', width: 140, height: 140 }]} />

                {/* VK Logo */}
                <Animated.View style={[styles.logoWrap, { opacity: fadeLogoAnim, transform: [{ scale: scaleAnim }] }]}>
                    <LinearGradient colors={['#7c3aed', '#4f46e5']} style={styles.logoRing}>
                        <View style={styles.logoInner}>
                            <Animated.Text style={[styles.logoText, { opacity: pulseAnim }]}>VK</Animated.Text>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* Name */}
                <Animated.Text style={[styles.name, { opacity: fadeLogoAnim }]}>
                    Vipul Kumar
                </Animated.Text>
                <Animated.Text style={[styles.tagline, { opacity: fadePercentAnim }]}>
                    Full Stack Developer
                </Animated.Text>

                {/* Progress bar */}
                <View style={styles.barTrack}>
                    <Animated.View style={[styles.barFill, { width: barWidth }]} />
                </View>

                {/* Percentage */}
                <Animated.Text style={[styles.percent, { opacity: fadePercentAnim }]}>
                    {progress}%
                </Animated.Text>
            </LinearGradient>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 9999,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    orb: { position: 'absolute', borderRadius: 999, opacity: 0.7 },
    logoWrap: { marginBottom: 24 },
    logoRing: {
        width: 120, height: 120, borderRadius: 36,
        justifyContent: 'center', alignItems: 'center', padding: 3,
    },
    logoInner: {
        width: 114, height: 114, borderRadius: 33,
        backgroundColor: '#0a0a14', justifyContent: 'center', alignItems: 'center',
    },
    logoText: {
        fontSize: 44, fontWeight: '900', color: '#fff',
        letterSpacing: 2,
    },
    name: {
        fontSize: 26, fontWeight: '800', color: '#f8fafc',
        letterSpacing: 0.5, marginBottom: 8,
    },
    tagline: {
        fontSize: 13, color: '#7c3aed', fontWeight: '700',
        letterSpacing: 2, textTransform: 'uppercase', marginBottom: 48,
    },
    barTrack: {
        width: width - 96, height: 5, backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 4, overflow: 'hidden', marginBottom: 14,
    },
    barFill: {
        height: 5, borderRadius: 4,
        backgroundColor: '#7c3aed',
    },
    percent: {
        fontSize: 15, color: '#94a3b8', fontWeight: '700',
    },
});
