import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    Alert,
    RefreshControl,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import { useFocusEffect } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/theme';
import { getGalleryPhotos, deletePhoto } from '../services/imageService';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - spacing.md * 4) / 3; // 3 columns with spacing

export default function GalleryScreen({ navigation }) {
    const [photos, setPhotos] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    const loadPhotos = async () => {
        try {
            const galleryPhotos = await getGalleryPhotos();
            setPhotos(galleryPhotos);
        } catch (error) {
            console.error('Error loading photos:', error);
            Alert.alert('Error', 'Failed to load photos');
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadPhotos();
        }, [])
    );

    const onRefresh = async () => {
        setRefreshing(true);
        await loadPhotos();
        setRefreshing(false);
    };

    const handlePhotoPress = (photo) => {
        setSelectedPhoto(photo);
    };

    const handleShare = async (photo) => {
        try {
            const canShare = await Sharing.isAvailableAsync();
            if (canShare) {
                await Sharing.shareAsync(photo.uri);
            } else {
                Alert.alert('Sharing not available', 'Sharing is not available on this device');
            }
        } catch (error) {
            console.error('Error sharing photo:', error);
            Alert.alert('Error', 'Failed to share photo');
        }
    };

    const handleDelete = async (photo) => {
        Alert.alert(
            'Delete Photo',
            'Are you sure you want to delete this photo?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deletePhoto(photo.id);
                            await loadPhotos();
                            setSelectedPhoto(null);
                            Alert.alert('Success', 'Photo deleted successfully');
                        } catch (error) {
                            console.error('Error deleting photo:', error);
                            Alert.alert('Error', 'Failed to delete photo');
                        }
                    },
                },
            ]
        );
    };

    const renderPhoto = ({ item }) => (
        <TouchableOpacity
            style={styles.photoContainer}
            onPress={() => handlePhotoPress(item)}
        >
            <Image source={{ uri: item.uri }} style={styles.photo} />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>G7X Gallery</Text>
                    <Text style={styles.headerSubtitle}>{photos.length} photos</Text>
                </View>
                <View style={{ width: 40 }} />
            </View>

            {/* Photos Grid */}
            {photos.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="images-outline" size={64} color={colors.textSecondary} />
                    <Text style={styles.emptyTitle}>No Photos Yet</Text>
                    <Text style={styles.emptyMessage}>
                        Take your first G7X-enhanced photo to see it here
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={photos}
                    renderItem={renderPhoto}
                    keyExtractor={(item) => item.id}
                    numColumns={3}
                    contentContainerStyle={styles.grid}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            tintColor={colors.primary}
                        />
                    }
                />
            )}

            {/* Full Screen Photo Viewer */}
            {selectedPhoto && (
                <View style={styles.fullScreenContainer}>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => setSelectedPhoto(null)}
                    >
                        <Ionicons name="close" size={32} color={colors.textPrimary} />
                    </TouchableOpacity>

                    <Image source={{ uri: selectedPhoto.uri }} style={styles.fullScreenPhoto} />

                    <View style={styles.actionButtons}>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => handleShare(selectedPhoto)}
                        >
                            <Ionicons name="share-outline" size={28} color={colors.textPrimary} />
                            <Text style={styles.actionButtonText}>Share</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionButton, styles.deleteButton]}
                            onPress={() => handleDelete(selectedPhoto)}
                        >
                            <Ionicons name="trash-outline" size={28} color={colors.error} />
                            <Text style={[styles.actionButtonText, { color: colors.error }]}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: spacing.xxl,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
        backgroundColor: colors.backgroundSecondary,
        borderBottomWidth: 1,
        borderBottomColor: colors.surfaceLight,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: typography.xl,
        fontWeight: typography.bold,
        color: colors.textPrimary,
    },
    headerSubtitle: {
        fontSize: typography.sm,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    grid: {
        padding: spacing.md,
    },
    photoContainer: {
        width: ITEM_WIDTH,
        height: ITEM_WIDTH,
        margin: spacing.xs,
        borderRadius: borderRadius.md,
        overflow: 'hidden',
        backgroundColor: colors.surface,
    },
    photo: {
        width: '100%',
        height: '100%',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
    },
    emptyTitle: {
        fontSize: typography.xxl,
        fontWeight: typography.bold,
        color: colors.textPrimary,
        marginTop: spacing.lg,
    },
    emptyMessage: {
        fontSize: typography.md,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: spacing.sm,
    },
    fullScreenContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.background,
        zIndex: 100,
    },
    closeButton: {
        position: 'absolute',
        top: spacing.xxl,
        right: spacing.lg,
        zIndex: 101,
        width: 50,
        height: 50,
        borderRadius: borderRadius.full,
        backgroundColor: colors.surfaceLight,
        justifyContent: 'center',
        alignItems: 'center',
        ...shadows.medium,
    },
    fullScreenPhoto: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    actionButtons: {
        position: 'absolute',
        bottom: spacing.xxl,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: spacing.xl,
    },
    actionButton: {
        backgroundColor: colors.surfaceLight,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        minWidth: 100,
        ...shadows.medium,
    },
    deleteButton: {
        backgroundColor: colors.backgroundSecondary,
    },
    actionButtonText: {
        color: colors.textPrimary,
        fontSize: typography.sm,
        fontWeight: typography.medium,
        marginTop: spacing.xs,
    },
});
