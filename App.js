import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import CameraScreen from './src/screens/CameraScreen';
import GalleryScreen from './src/screens/GalleryScreen';
import { colors, typography } from './src/styles/theme';

const Tab = createBottomTabNavigator();

export default function App() {
    return (
        <>
            <StatusBar style="light" />
            <NavigationContainer>
                <Tab.Navigator
                    screenOptions={({ route }) => ({
                        tabBarIcon: ({ focused, color, size }) => {
                            let iconName;

                            if (route.name === 'Camera') {
                                iconName = focused ? 'camera' : 'camera-outline';
                            } else if (route.name === 'Gallery') {
                                iconName = focused ? 'images' : 'images-outline';
                            }

                            return <Ionicons name={iconName} size={size} color={color} />;
                        },
                        tabBarActiveTintColor: colors.primary,
                        tabBarInactiveTintColor: colors.textSecondary,
                        tabBarStyle: {
                            backgroundColor: colors.backgroundSecondary,
                            borderTopColor: colors.surfaceLight,
                            borderTopWidth: 1,
                            height: 60,
                            paddingBottom: 8,
                            paddingTop: 8,
                        },
                        tabBarLabelStyle: {
                            fontSize: typography.sm,
                            fontWeight: typography.medium,
                        },
                        headerShown: false,
                    })}
                >
                    <Tab.Screen
                        name="Camera"
                        component={CameraScreen}
                        options={{
                            tabBarLabel: 'Camera',
                        }}
                    />
                    <Tab.Screen
                        name="Gallery"
                        component={GalleryScreen}
                        options={{
                            tabBarLabel: 'Gallery',
                        }}
                    />
                </Tab.Navigator>
            </NavigationContainer>
        </>
    );
}
