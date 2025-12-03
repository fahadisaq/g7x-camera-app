import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    Image,
    Animated,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/theme';
import { enhanceImage, saveToGallery } from '../services/imageService';
import LoadingOverlay from '../components/LoadingOverlay';

export default function CameraScreen({ navigation }) {
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState('back');
    const [isProcessing, setIsProcessing] = useState(false);
    const [lastPhoto, setLastPhoto] = useState(null);
    const cameraRef = useRef(null);
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Pulse animation for shutter button
        const pulse = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.05,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        );
        pulse.start();
        return () => pulse.stop();
    }, []);

    if (!permission) {
        return (
            <View style={styles.container}>
                <Text style={styles.permissionText}>Requesting camera permission...</Text>
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <View style={styles.permissionContainer}>
                    <Ionicons name="camera-outline" size={64} color={colors.textSecondary} />
                    <Text style={styles.permissionTitle}>Camera Access Required</Text>
                    <Text style={styles.permissionMessage}>
                        G7X needs camera access to capture and enhance your photos
                    </Text>
                    <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
                        <Text style={styles.permissionButtonText}>Grant Permission</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    const toggleCameraFacing = () => {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const takePicture = async () => {
        if (!cameraRef.current || isProcessing) return;

        try {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setIsProcessing(true);

            // Capture photo
            const photo = await cameraRef.current.takePictureAsync({
                quality: 1,
                skipProcessing: false,
            });

            console.log('Photo captured:', photo.uri);

            // Enhance with AI
            const enhancedUri = await enhanceImage(photo.uri);

            // Save to gallery
            await saveToGallery(enhancedUri);

            setLastPhoto(enhancedUri);

            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            // Show success briefly
            setTimeout(() => {
                setIsProcessing(false);
            }, 500);

        } catch (error) {
            console.error('Error taking picture:', error);
            setIsProcessing(false);
            Alert.alert('Error', 'Failed to capture and enhance photo. Please try again.');
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={styles.camera}
                facing={facing}
                ref={cameraRef}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Text style={styles.logoText}>G7X</Text>
                        <Text style={styles.logoSubtext}>Powered by AI</Text>
                    </View>
                </View>

                {/* Bottom Controls */}
                <View style={styles.controls}>
                    {/* Gallery Preview */}
                    <TouchableOpacity
                        style={styles.galleryButton}
                        onPress={() => navigation.navigate('Gallery')}
                    >
                        {lastPhoto ? (
                            <Image source={{ uri: lastPhoto }} style={styles.galleryPreview} />
                        ) : (
                            <Ionicons name="images-outline" size={28} color={colors.textPrimary} />
                        )}
                    </TouchableOpacity>

                    {/* Shutter Button */}
                    <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                        <TouchableOpacity
                            style={styles.shutterButton}
                            onPress={takePicture}
                            disabled={isProcessing}
                        >
                            <View style={styles.shutterInner} />
                        </TouchableOpacity>
                    </Animated.View>

                    {/* Flip Camera */}
                    <TouchableOpacity
                        style={styles.flipButton}
                        onPress={toggleCameraFacing}
                    >
                        <Ionicons name="camera-reverse-outline" size={32} color={colors.textPrimary} />
                    </TouchableOpacity>
                </View>

                {/* Grid Lines (Optional - professional camera feature) */}
                <View style={styles.gridContainer}>
                    <View style={styles.gridLineVertical} />
                    <View style={[styles.gridLineVertical, { left: '66.66%' }]} />
                    <View style={styles.gridLineHorizontal} />
                    <View style={[styles.gridLineHorizontal, { top: '66.66%' }]} />
                </View>
            </CameraView>

            <LoadingOverlay visible={isProcessing} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    camera: {
        flex: 1,
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xl,
    },
    permissionText: {
        color: colors.textPrimary,
        fontSize: typography.md,
    },
    permissionTitle: {
        fontSize: typography.xxl,
        fontWeight: typography.bold,
        color: colors.textPrimary,
        marginTop: spacing.lg,
        marginBottom: spacing.sm,
    },
    permissionMessage: {
        fontSize: typography.md,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: spacing.xl,
        paddingHorizontal: spacing.lg,
    },
    permissionButton: {
        backgroundColor: colors.primary,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.lg,
        ...shadows.medium,
    },
    permissionButtonText: {
        color: colors.textPrimary,
        fontSize: typography.lg,
        fontWeight: typography.semibold,
    },
    header: {
        paddingTop: spacing.xxl,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoText: {
        fontSize: typography.xxxl,
        fontWeight: typography.bold,
        color: colors.textPrimary,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10,
    },
    logoSubtext: {
        fontSize: typography.xs,
        color: colors.textSecondary,
        marginTop: spacing.xs,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 5,
    },
    controls: {
        position: 'absolute',
        bottom: spacing.xxl,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
    },
    galleryButton: {
        width: 50,
        height: 50,
        borderRadius: borderRadius.md,
        backgroundColor: colors.surfaceLight,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.textPrimary,
        overflow: 'hidden',
    },
    galleryPreview: {
        width: '100%',
        height: '100%',
    },
    shutterButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.shutterButton,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: colors.textPrimary,
        ...shadows.large,
    },
    shutterInner: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: colors.shutterButton,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    flipButton: {
        width: 50,
        height: 50,
        borderRadius: borderRadius.md,
        backgroundColor: colors.surfaceLight,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gridContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
    },
    gridLineVertical: {
        position: 'absolute',
        left: '33.33%',
        top: 0,
        bottom: 0,
        width: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    gridLineHorizontal: {
        position: 'absolute',
        top: '33.33%',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
});
