import React, { useState, useRef, useEffect } from 'react';
import {
    View, Text, StyleSheet, TouchableOpacity, Modal,
    FlatList, TextInput, KeyboardAvoidingView, Platform,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { openRouterService } from '../services/openRouterService';

const API_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY || '';
openRouterService.initialize(API_KEY);

const WELCOME_MSG = {
    id: '0',
    role: 'assistant',
    text: "Hi! I'm Vipul's AI assistant. Ask me about his skills, experience, or projects! 👋",
};

export default function Chatbot() {
    const { theme } = useTheme();
    const [visible, setVisible] = useState(false);
    const [messages, setMessages] = useState([WELCOME_MSG]);
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(false);
    const flatListRef = useRef(null);
    const s = makeStyles(theme);

    useEffect(() => {
        if (visible) setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }, [messages, visible]);

    const sendMessage = async () => {
        const text = inputText.trim();
        if (!text || loading) return;
        const userMsg = { id: Date.now().toString(), role: 'user', text };
        setMessages((p) => [...p, userMsg]);
        setInputText('');
        setLoading(true);
        try {
            const resp = await openRouterService.sendMessage(text);
            setMessages((p) => [...p, { id: (Date.now() + 1).toString(), role: 'assistant', text: resp }]);
        } catch (e) {
            setMessages((p) => [...p, {
                id: (Date.now() + 1).toString(), role: 'assistant',
                text: e.message === 'RATE_LIMITED' ? '⏳ Rate limited. Please wait a moment.' : '❌ Something went wrong. Try again.'
            }]);
        } finally {
            setLoading(false);
        }
    };

    const renderMessage = ({ item }) => {
        const isUser = item.role === 'user';
        return (
            <View style={[s.msgRow, isUser && s.msgRowUser]}>
                {!isUser && (
                    <LinearGradient colors={['#7c3aed', '#4f46e5']} style={s.botAvatar}>
                        <Bot size={13} color="#fff" />
                    </LinearGradient>
                )}
                <View style={[s.bubble, isUser ? s.bubbleUser : s.bubbleBot]}>
                    <Text style={[s.bubbleTxt, isUser && s.bubbleTxtUser]}>{item.text}</Text>
                </View>
                {isUser && (
                    <LinearGradient colors={['#06b6d4', '#3b82f6']} style={[s.botAvatar, { marginLeft: 8, marginRight: 0 }]}>
                        <User size={13} color="#fff" />
                    </LinearGradient>
                )}
            </View>
        );
    };

    return (
        <>
            {/* Gradient FAB */}
            <TouchableOpacity style={s.fabWrap} onPress={() => setVisible(true)} activeOpacity={0.85}>
                <LinearGradient colors={['#7c3aed', '#4f46e5']} style={s.fab}>
                    <MessageCircle size={24} color="#fff" />
                </LinearGradient>
            </TouchableOpacity>

            <Modal visible={visible} animationType="slide" transparent onRequestClose={() => setVisible(false)}>
                <View style={s.overlay}>
                    <KeyboardAvoidingView
                        style={{ flex: 1 }}
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        keyboardVerticalOffset={Platform.OS === 'android' ? 0 : 0}
                    >
                        <SafeAreaView style={s.sheet} edges={['bottom']}>
                            {/* Header */}
                            <LinearGradient colors={['#7c3aed', '#4f46e5']} style={s.chatHeader} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                                <View style={s.chatHeaderLeft}>
                                    <View style={s.chatIconBg}>
                                        <Sparkles size={18} color="#fff" />
                                    </View>
                                    <View>
                                        <Text style={s.chatTitle}>Vipul's AI</Text>
                                        <Text style={s.chatSub}>Portfolio Assistant • Online</Text>
                                    </View>
                                </View>
                                <TouchableOpacity onPress={() => setVisible(false)} style={s.closeBtn}>
                                    <X size={18} color="#fff" />
                                </TouchableOpacity>
                            </LinearGradient>

                            {/* Messages */}
                            <FlatList
                                ref={flatListRef}
                                data={messages}
                                keyExtractor={(i) => i.id}
                                renderItem={renderMessage}
                                contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
                                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                                style={{ flex: 1 }}
                                keyboardShouldPersistTaps="handled"
                            />

                            {loading && (
                                <View style={s.typingRow}>
                                    <ActivityIndicator size="small" color={theme.primary} />
                                    <Text style={s.typingTxt}>Thinking...</Text>
                                </View>
                            )}

                            {/* Input */}
                            <View style={s.inputRow}>
                                <TextInput
                                    style={s.chatInput}
                                    placeholder="Ask about my portfolio..."
                                    placeholderTextColor={theme.textMuted}
                                    value={inputText}
                                    onChangeText={setInputText}
                                    onSubmitEditing={sendMessage}
                                    returnKeyType="send"
                                    editable={!loading}
                                />
                                <TouchableOpacity disabled={!inputText.trim() || loading} onPress={sendMessage} activeOpacity={0.8}>
                                    <LinearGradient
                                        colors={(!inputText.trim() || loading) ? ['#555', '#444'] : ['#7c3aed', '#4f46e5']}
                                        style={s.sendBtn}
                                    >
                                        <Send size={16} color="#fff" />
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </SafeAreaView>
                    </KeyboardAvoidingView>
                </View>
            </Modal>
        </>
    );
}

const makeStyles = (theme) => StyleSheet.create({
    fabWrap: {
        position: 'absolute', bottom: 90, right: 20, zIndex: 100,
        shadowColor: '#7c3aed', shadowOpacity: 0.5, shadowRadius: 16, elevation: 12,
    },
    fab: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
    overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
    sheet: {
        backgroundColor: theme.background, borderTopLeftRadius: 28, borderTopRightRadius: 28,
        height: '82%', overflow: 'hidden',
    },
    chatHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 18 },
    chatHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    chatIconBg: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    chatTitle: { fontSize: 16, fontWeight: '800', color: '#fff' },
    chatSub: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 1 },
    closeBtn: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: 8 },
    msgRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 14 },
    msgRowUser: { justifyContent: 'flex-end' },
    botAvatar: { width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
    bubble: {
        maxWidth: '75%', borderRadius: 18, padding: 12,
        backgroundColor: theme.card, borderWidth: 1, borderColor: theme.cardBorder,
    },
    bubbleUser: { backgroundColor: theme.primary, borderColor: theme.primary, borderBottomRightRadius: 4 },
    bubbleBot: { borderBottomLeftRadius: 4 },
    bubbleTxt: { fontSize: 14, color: theme.text, lineHeight: 20 },
    bubbleTxtUser: { color: '#fff' },
    typingRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingBottom: 8 },
    typingTxt: { fontSize: 13, color: theme.textMuted },
    inputRow: {
        flexDirection: 'row', alignItems: 'center', gap: 10,
        padding: 12, borderTopWidth: 1, borderTopColor: theme.cardBorder, backgroundColor: theme.card,
    },
    chatInput: {
        flex: 1, backgroundColor: theme.inputBg, borderRadius: 22,
        paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, color: theme.text,
        borderWidth: 1, borderColor: theme.inputBorder,
    },
    sendBtn: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
});
