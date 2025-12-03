# G7X Camera App 📸

A premium camera app for iOS and Android that captures photos and automatically enhances them using Gemini AI to achieve **Canon G7X camera quality** - featuring warm tones, soft bokeh, enhanced dynamic range, and film-like aesthetics.

## ✨ Features

- 🎯 **One-Tap Enhancement**: Capture a photo and get an AI-enhanced G7X-style image instantly
- 🤖 **Gemini AI Integration**: Powered by Google's Gemini AI for intelligent image enhancement
- 📱 **Cross-Platform**: Single codebase for both iOS and Android using React Native + Expo
- 🎨 **Premium UI**: Dark theme with Canon G7X-inspired branding and professional camera interface
- 📸 **Professional Camera**: Grid lines, front/back camera, smooth animations
- 🖼️ **Built-in Gallery**: View, share, and manage your enhanced photos
- ⚡ **Seamless Experience**: Background processing with elegant loading states

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your phone (for testing)
- For iOS development: macOS with Xcode
- For Android development: Android Studio

### Installation

1. **Navigate to project directory**:
   ```bash
   cd "/Users/fahadbinishaq/g7x app"
   ```

2. **Dependencies are already installed**. If you need to reinstall:
   ```bash
   npm install
   ```

3. **Your Gemini API key is already configured** in `.env` file

### Running the App

#### On iOS Simulator (macOS only):
```bash
npm run ios
```

#### On Android Emulator:
```bash
npm run android
```

#### Using Expo Go (Easiest - works on any OS):
```bash
npm start
```
Then scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

## 📱 How to Use

1. **Launch the app** - You'll see the camera interface
2. **Grant permissions** - Allow camera and photo library access
3. **Take a photo** - Tap the large white shutter button
4. **Wait for magic** - The app enhances your photo with AI (5-10 seconds)
5. **View results** - Enhanced photo is automatically saved to your gallery
6. **Access gallery** - Tap the Gallery tab to view all your G7X photos

## 🎨 G7X Enhancement Features

The AI applies these Canon G7X characteristics:
- ✅ Warm, natural color grading
- ✅ Soft bokeh (background blur effect)
- ✅ Enhanced dynamic range
- ✅ Film-like quality with subtle grain
- ✅ Natural, flattering skin tones
- ✅ Balanced contrast with lifted blacks
- ✅ Vibrant but natural colors

## 📂 Project Structure

```
g7x app/
├── App.js                      # Main app with navigation
├── app.json                    # Expo configuration
├── package.json                # Dependencies
├── .env                        # API key (DO NOT COMMIT)
├── src/
│   ├── screens/
│   │   ├── CameraScreen.js     # Camera interface
│   │   └── GalleryScreen.js    # Photo gallery
│   ├── services/
│   │   ├── geminiService.js    # Gemini AI integration
│   │   └── imageService.js     # Image processing & storage
│   ├── components/
│   │   └── LoadingOverlay.js   # Loading animation
│   └── styles/
│       └── theme.js            # Design system & colors
└── assets/
    ├── icon.png                # App icon
    └── splash.png              # Splash screen
```

## 🔧 Configuration

### Gemini API Key
Your API key is already configured in `.env`:
```
GEMINI_API_KEY=AIzaSy...
```

> **⚠️ Important**: Never commit the `.env` file to version control. It's already in `.gitignore`.

### Customizing Enhancement
Edit `src/services/geminiService.js` to adjust the AI enhancement prompt and parameters.

## 🎯 Building for Production

### iOS (requires macOS + Apple Developer Account):
```bash
eas build --platform ios
```

### Android:
```bash
eas build --platform android
```

> **Note**: You'll need to set up an Expo account and EAS Build. Run `npx expo login` first.

## 🐛 Troubleshooting

### Camera not working
- Make sure you've granted camera permissions
- Check that you're testing on a physical device or simulator with camera support

### Enhancement taking too long
- Check your internet connection (Gemini API requires network)
- Verify your API key is valid and has quota remaining

### Images not saving to gallery
- Grant photo library permissions when prompted
- Check iOS/Android permission settings

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npx expo start --clear
```

## 📝 Technical Details

- **Framework**: React Native with Expo SDK 52
- **Camera**: expo-camera
- **AI**: Google Gemini 1.5 Flash (via @google/generative-ai)
- **Navigation**: React Navigation (Bottom Tabs)
- **Image Processing**: expo-image-manipulator, expo-media-library
- **Storage**: Creates dedicated "G7X" album in photo library

## 🎨 Asset Replacement

The current `icon.png` and `splash.png` are placeholders. To create proper assets:

1. **App Icon** (1024x1024px): Premium camera icon with G7X branding
2. **Splash Screen** (1242x2436px): G7X logo on black background

Replace the files in the `assets/` folder and run:
```bash
npx expo start --clear
```

## 📄 License

This project is created for personal use with Gemini AI integration.

## 🙏 Credits

- Built with React Native + Expo
- Powered by Google Gemini AI
- Inspired by Canon G7X camera aesthetics

---

**Happy shooting! 📸✨**
