import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../styles/theme';

export default function LoadingOverlay({ visible, message = 'Enhancing with G7X magic...' }) {
    if (!visible) return null;

    return (
        <View style={styles.overlay}>
            <View style={styles.content}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={styles.message}>{message}</Text>
                <Text style={styles.subMessage}>Powered by Gemini AI</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    content: {
        alignItems: 'center',
        padding: spacing.xl,
    },
    message: {
        marginTop: spacing.lg,
        fontSize: typography.lg,
        fontWeight: typography.semibold,
        color: colors.textPrimary,
        textAlign: 'center',
    },
    subMessage: {
        marginTop: spacing.sm,
        fontSize: typography.sm,
        color: colors.textSecondary,
        textAlign: 'center',
    },
});
