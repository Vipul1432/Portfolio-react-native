import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TextInput,
    TouchableOpacity, Alert, Linking, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, MapPin, Send, Github, Linkedin, ExternalLink } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';

const EMAILJS_SERVICE_ID = 'your_service_id';
const EMAILJS_TEMPLATE_ID = 'your_template_id';
const EMAILJS_PUBLIC_KEY = 'your_public_key';

const contactItems = [
    { icon: Mail, label: 'Email', value: personalInfo.email, url: `mailto:${personalInfo.email}`, grad: ['#7c3aed', '#4f46e5'] },
    { icon: MapPin, label: 'Location', value: personalInfo.location, url: null, grad: ['#06b6d4', '#3b82f6'] },
    { icon: Github, label: 'GitHub', value: 'Vipul1432', url: 'https://github.com/Vipul1432', grad: ['#ec4899', '#8b5cf6'] },
    { icon: Linkedin, label: 'LinkedIn', value: 'vipul-kumar-194ba5171', url: 'https://www.linkedin.com/in/vipul-kumar-194ba5171', grad: ['#f59e0b', '#ef4444'] },
];

export default function ContactScreen() {
    const { theme } = useTheme();
    const s = makeStyles(theme);
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [focused, setFocused] = useState(null);

    const handleSubmit = async () => {
        if (!form.name || !form.email || !form.message) {
            Alert.alert('Required Fields', 'Please fill in name, email, and message.');
            return;
        }
        setLoading(true);
        try {
            const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    service_id: EMAILJS_SERVICE_ID,
                    template_id: EMAILJS_TEMPLATE_ID,
                    user_id: EMAILJS_PUBLIC_KEY,
                    template_params: { ...form },
                }),
            });
            if (res.ok) {
                Alert.alert('✅ Sent!', 'Your message has been delivered. I\'ll reply soon!');
                setForm({ name: '', email: '', subject: '', message: '' });
            } else throw new Error();
        } catch {
            Alert.alert('Error', 'Failed to send. Please email me directly.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
            {/* Hero */}
            <LinearGradient colors={theme.gradientPrimary} style={s.contactHero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <Text style={s.heroTag}>Let's Connect</Text>
                <Text style={s.heroTitle}>Contact Me</Text>
                <Text style={s.heroSub}>I'm always open to new opportunities and collaborations.</Text>
            </LinearGradient>

            {/* Contact Cards grid */}
            <View style={s.grid}>
                {contactItems.map((item, i) => (
                    <TouchableOpacity
                        key={i}
                        style={s.contactCard}
                        onPress={() => item.url && Linking.openURL(item.url)}
                        activeOpacity={item.url ? 0.75 : 1}
                    >
                        <LinearGradient colors={item.grad} style={s.contactIconBg}>
                            <item.icon size={18} color="#fff" />
                        </LinearGradient>
                        <Text style={s.contactLabel}>{item.label}</Text>
                        <Text style={s.contactValue} numberOfLines={1}>{item.value}</Text>
                        {item.url && <ExternalLink size={11} color={theme.textMuted} style={{ marginTop: 4 }} />}
                    </TouchableOpacity>
                ))}
            </View>

            {/* Form Card */}
            <View style={s.formCard}>
                <LinearGradient colors={theme.gradientPrimary} style={s.formHeader} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                    <Send size={18} color="#fff" />
                    <Text style={s.formHeaderText}>Send a Message</Text>
                </LinearGradient>

                <View style={{ padding: 20 }}>
                    {[
                        { key: 'name', ph: 'Full Name *' },
                        { key: 'email', ph: 'Email Address *', kbd: 'email-address' },
                        { key: 'subject', ph: 'Subject' },
                    ].map((f) => (
                        <TextInput
                            key={f.key}
                            style={[s.input, focused === f.key && s.inputFocused]}
                            placeholder={f.ph}
                            placeholderTextColor={theme.textMuted}
                            value={form[f.key]}
                            onChangeText={(v) => setForm((p) => ({ ...p, [f.key]: v }))}
                            onFocus={() => setFocused(f.key)}
                            onBlur={() => setFocused(null)}
                            keyboardType={f.kbd || 'default'}
                            autoCapitalize="none"
                        />
                    ))}

                    <TextInput
                        style={[s.input, s.textarea, focused === 'message' && s.inputFocused]}
                        placeholder="Your Message *"
                        placeholderTextColor={theme.textMuted}
                        value={form.message}
                        onChangeText={(v) => setForm((p) => ({ ...p, message: v }))}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        multiline
                        numberOfLines={5}
                        textAlignVertical="top"
                    />

                    <TouchableOpacity onPress={handleSubmit} disabled={loading} activeOpacity={0.85} style={{ marginTop: 4 }}>
                        <LinearGradient
                            colors={loading ? ['#555', '#444'] : theme.gradientPrimary}
                            style={s.submitBtn}
                            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                        >
                            {loading
                                ? <ActivityIndicator color="#fff" size="small" />
                                : (
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                                        <Send size={16} color="#fff" />
                                        <Text style={s.submitText}>Send Message</Text>
                                    </View>
                                )}
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const makeStyles = (theme) => StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    content: { paddingBottom: 48 },
    contactHero: { padding: 28, paddingTop: 32, paddingBottom: 36 },
    heroTag: { fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
    heroTitle: { fontSize: 34, fontWeight: '900', color: '#fff', letterSpacing: -0.5, marginBottom: 8 },
    heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 22 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 20, gap: 12, marginTop: -20 },
    contactCard: {
        width: '47%', backgroundColor: theme.card, borderRadius: 18,
        padding: 16, borderWidth: 1, borderColor: theme.cardBorder, alignItems: 'center',
        shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 12, elevation: 4,
    },
    contactIconBg: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
    contactLabel: { fontSize: 11, color: theme.textMuted, fontWeight: '700', letterSpacing: 0.5, marginBottom: 4 },
    contactValue: { fontSize: 12, color: theme.text, fontWeight: '600', textAlign: 'center' },
    formCard: {
        marginHorizontal: 20, backgroundColor: theme.card, borderRadius: 24,
        borderWidth: 1, borderColor: theme.cardBorder, overflow: 'hidden',
        shadowColor: theme.primary, shadowOpacity: 0.12, shadowRadius: 20, elevation: 6,
        marginBottom: 20,
    },
    formHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 18 },
    formHeaderText: { fontSize: 16, fontWeight: '800', color: '#fff' },
    input: {
        backgroundColor: theme.inputBg, borderRadius: 14, borderWidth: 1,
        borderColor: theme.inputBorder, paddingHorizontal: 16, paddingVertical: 13,
        fontSize: 14, color: theme.text, marginBottom: 14,
    },
    inputFocused: { borderColor: theme.primary, borderWidth: 1.5 },
    textarea: { height: 120, paddingTop: 13 },
    submitBtn: {
        borderRadius: 16, paddingVertical: 15, alignItems: 'center', justifyContent: 'center',
        shadowColor: theme.primary, shadowOpacity: 0.4, shadowRadius: 12, elevation: 6,
    },
    submitText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
