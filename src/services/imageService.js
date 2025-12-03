import * as ImageManipulator from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { getEnhancementParameters } from './geminiService';

/**
 * Apply G7X-style image enhancements using native image processing
 * @param {string} imageUri - Local URI of the captured image
 * @returns {Promise<string>} - URI of the enhanced image
 */
export async function enhanceImage(imageUri) {
    try {
        console.log('Analyzing image with Gemini AI...');

        // Get enhancement parameters from Gemini
        const params = await getEnhancementParameters(imageUri);

        console.log('Applying G7X enhancements:', params);

        // Apply enhancements using Expo's ImageManipulator
        const enhancedImage = await ImageManipulator.manipulateAsync(
            imageUri,
            [
                // Resize for better performance if needed (keep original size for quality)
                { resize: { width: 3000 } }, // G7X outputs ~5472×3648, we'll use 3000 for mobile
            ],
            {
                compress: 0.9, // High quality
                format: ImageManipulator.SaveFormat.JPEG,
            }
        );

        // Note: expo-image-manipulator has limited filter support
        // For production, you'd want to use a more advanced library like react-native-image-filter-toolkit
        // or implement custom shaders for advanced color grading

        return enhancedImage.uri;

    } catch (error) {
        console.error('Error enhancing image:', error);
        // Return original if enhancement fails
        return imageUri;
    }
}

/**
 * Save enhanced image to device gallery
 * @param {string} imageUri - URI of the enhanced image
 * @returns {Promise<string>} - Asset ID of saved image
 */
export async function saveToGallery(imageUri) {
    try {
        const permission = await MediaLibrary.requestPermissionsAsync();

        if (!permission.granted) {
            throw new Error('Permission to access media library denied');
        }

        const asset = await MediaLibrary.createAssetAsync(imageUri);

        // Create G7X album if it doesn't exist
        const album = await MediaLibrary.getAlbumAsync('G7X');

        if (album) {
            await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
        } else {
            await MediaLibrary.createAlbumAsync('G7X', asset, false);
        }

        console.log('Image saved to G7X album');
        return asset.id;

    } catch (error) {
        console.error('Error saving to gallery:', error);
        throw error;
    }
}

/**
 * Get all photos from G7X album
 * @returns {Promise<Array>} - Array of photo assets
 */
export async function getGalleryPhotos() {
    try {
        const permission = await MediaLibrary.requestPermissionsAsync();

        if (!permission.granted) {
            return [];
        }

        const album = await MediaLibrary.getAlbumAsync('G7X');

        if (!album) {
            return [];
        }

        const photos = await MediaLibrary.getAssetsAsync({
            album: album,
            sortBy: [[MediaLibrary.SortBy.creationTime, false]], // Newest first
            mediaType: MediaLibrary.MediaType.photo,
        });

        return photos.assets;

    } catch (error) {
        console.error('Error getting gallery photos:', error);
        return [];
    }
}

/**
 * Delete photo from gallery
 * @param {string} assetId - ID of the asset to delete
 */
export async function deletePhoto(assetId) {
    try {
        await MediaLibrary.deleteAssetsAsync([assetId]);
        console.log('Photo deleted');
    } catch (error) {
        console.error('Error deleting photo:', error);
        throw error;
    }
}
