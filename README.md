# 🎬 Kymera Media Player

A professional-grade, responsive video player built with Electron and TypeScript, featuring advanced audio processing, YouTube/Instagram integration, and comprehensive cross-platform support from 10.1" tablets to 32" desktop monitors.

![Electron](https://img.shields.io/badge/Electron-27.0.0-9FEAF9?style=for-the-badge&logo=electron&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-10.1%22%20to%2032%22-purple?style=for-the-badge)
![Cross Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey?style=for-the-badge)

## ✨ Key Features

### 🎥 **Advanced Video Player**
- **Universal Format Support**: MP4, AVI, MOV, MKV, WebM, FLV, M4V, WMV, 3GP, and more
- **Responsive Design**: Optimized for 10.1" tablets to 32" desktop monitors
- **Portrait & Landscape**: Automatic orientation detection and layout adaptation
- **Vertical Video Support**: Smart aspect ratio detection with full-frame visibility
- **Auto-play on Drop**: Intelligent drag & drop with immediate playback
- **Dynamic Video Sizing**: Responsive calculations for optimal viewing on any screen

### 🎵 **Professional Audio Engine**
- **11-Band Graphic Equalizer**: Precision frequency control (32Hz - 16kHz)
- **Professional Presets**: Rock, Pop, Jazz, Classical, Electronic, Hip-Hop, Speech, and more
- **Web Audio API**: High-quality BiquadFilter chains with true bypass
- **Audio Effects**: Bass boost, treble enhancement, dynamic compression, reverb
- **Master Gain Control**: Independent volume management
- **True Bypass**: Audiophile-grade signal routing

### � **Social Media Integration**

#### **Instagram Download Engine**
- **Professional-grade Downloads**: Powered by yt-dlp-exec with smart fallbacks
- **Universal URL Support**: Posts (`/p/`), Reels (`/reel/`), Stories (`/stories/`), IGTV (`/tv/`)
- **Browser Cookie Integration**: Chrome/Edge cookie support for authenticated content
- **Quality Optimization**: Automatic MP4 selection with highest available quality
- **Error Recovery**: Intelligent troubleshooting with specific guidance
- **Playlist Integration**: Downloaded content automatically added to video queue

#### **YouTube Search & Download**
- **Advanced Search**: Multi-keyword support with intelligent parsing
- **Direct Streaming**: Embed playback without downloading
- **Local Downloads**: High-quality MP4 extraction with metadata
- **Thumbnail Previews**: Visual search results with duration/view counts
- **Quality Selection**: Automatic best quality detection

### 🎮 **Enhanced User Experience**
- **Smart Playlists**: Dynamic management with visual feedback
- **Prominent Controls**: High-contrast remove buttons with hover animations
- **Keyboard Shortcuts**: Complete navigation (Space, F11, arrows, M, etc.)
- **Accessibility**: ARIA labels, focus management, screen reader support
- **Visual Feedback**: Loading states, progress indicators, success/error notifications

### 📱 **Responsive Architecture**

#### **Screen Size Support**
- **Extra Small (≤768px)**: 10.1" tablets, compact laptops
- **Small (769-1024px)**: 11-13" standard laptops
- **Medium (1025-1366px)**: 14-17" professional laptops
- **Large (1367-1920px)**: 19-24" desktop monitors
- **Extra Large (≥1921px)**: 27-32" professional displays

#### **Adaptive Interface**
- **Control Scaling**: Buttons resize from 36px to 48px based on screen
- **Dynamic Layouts**: Playlist positioning adapts to orientation
- **Typography Scaling**: Font sizes optimize for readability
- **Touch Optimization**: Touch-friendly targets on smaller devices

## � **Technical Architecture**

### **Core Technologies**
- **Framework**: Electron 27.0.0 (Chromium + Node.js)
- **Language**: TypeScript 5.0 with strict type checking
- **Audio Processing**: Web Audio API with professional-grade filters
- **Video Processing**: FFmpeg integration (ffmpeg-static/ffprobe-static)
- **Download Engine**: yt-dlp-exec with Chrome browser cookie support
- **Build System**: TypeScript compiler with optimized output

### **Performance Features**
- **Hardware Acceleration**: GPU-accelerated video decoding
- **Memory Management**: Efficient audio buffer handling
- **Responsive Calculations**: Debounced layout recalculation
- **Lazy Loading**: On-demand resource initialization
- **Cross-Platform**: x64 and ARM64 architecture support

## � **Quick Start**

### **Prerequisites**
- Node.js (v18 or higher)
- npm or yarn package manager
- 4GB+ RAM recommended for large video files

### **Installation & Setup**

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/kymera-media-player.git
   cd kymera-media-player
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the application**
   ```bash
   npm run build
   ```

4. **Launch Kymera**
   ```bash
   npm start
   ```

## 📁 **Project Structure**

```
kymera-media-player/
├── src/
│   ├── main/
│   │   ├── main.ts              # Main Electron process
│   │   ├── preload.ts           # Secure IPC bridge
│   │   └── video-processor.ts   # FFmpeg integration
│   └── renderer/
│       ├── index.html           # Application UI
│       ├── styles.css           # Responsive styling
│       └── renderer.js          # Frontend logic & audio engine
├── .github/
│   └── copilot-instructions.md  # Development guidelines
├── package.json                 # Dependencies & scripts
├── tsconfig.json               # TypeScript configuration
└── README.md                   # Documentation
```
## 🎮 **Usage Guide**

### **Opening & Playing Videos**

#### **Multiple Methods**
- **File Menu**: File → Open Video (`Ctrl/Cmd+O`)
- **Toolbar**: Click "Open Video" button
- **Drag & Drop**: Drag files directly into player (auto-plays)
- **Playlist Drop**: Add multiple files to queue

#### **Supported Formats**
```
Video: MP4, AVI, MOV, MKV, WebM, FLV, M4V, WMV, 3GP
Audio: MP3, WAV, AAC, FLAC, OGG, M4A
```

### **Playback Controls**

#### **Keyboard Shortcuts**
- **`Space`**: Play/Pause toggle
- **`F11`**: Fullscreen mode
- **`M`**: Mute/Unmute
- **`P`**: Toggle playlist panel
- **`←/→`**: Seek backward/forward (10s)
- **`↑/↓`**: Volume adjustment
- **`Escape`**: Exit fullscreen/close modals

#### **Mouse Controls**
- **Progress Bar**: Click/drag to seek
- **Volume Slider**: Adjust playback volume
- **Video Area**: Double-click for fullscreen

### **Audio Equalizer**

#### **Professional Presets**
```
Flat, Rock, Pop, Jazz, Classical, Bass Boost,
Vocal Boost, Electronic, Acoustic, Hip-Hop, Speech
```

#### **Custom EQ**
- **11-Band Control**: 32Hz to 16kHz frequency range
- **Real-time Processing**: Instant audio adjustments
- **True Bypass**: Audiophile-grade signal routing
- **Master Gain**: Independent volume control
- **Preset Saving**: Store custom configurations

### **Social Media Downloads**

#### **Instagram**
1. Copy Instagram post/reel/story URL
2. Click Instagram button
3. Paste URL and download
4. Content automatically added to playlist

#### **YouTube**
1. Click YouTube button
2. Search by keywords or paste URL
3. Select video from results
4. Stream directly or download locally

## 🔧 **Development**

### **Available Scripts**

```bash
npm run build          # Compile TypeScript
npm start             # Build and launch app
npm run dev           # Development mode with debugging
npm run pack          # Package for testing
npm run dist          # Build distributables
npm run clean         # Clean build artifacts
```

### **Development Setup**

1. **Enable Developer Tools**
   ```bash
   # Set environment variable for debugging
   export NODE_ENV=development
   npm start
   ```

2. **TypeScript Compilation**
   ```bash
   # Watch mode for development
   npx tsc --watch
   ```

3. **Debugging**
   - Press `Ctrl+Shift+I` to open DevTools
   - Main process debugging via VS Code
   - Renderer process debugging via Chromium DevTools

## 📱 **Responsive Design Details**

### **Screen Size Breakpoints**

| Size | Resolution Range | Device Examples | UI Adaptations |
|------|------------------|-----------------|----------------|
| **XS** | ≤768px | 10.1" tablets | Controls wrap, playlist bottom |
| **SM** | 769-1024px | 11-13" laptops | Compact layout |
| **MD** | 1025-1366px | 14-17" laptops | Standard layout |
| **LG** | 1367-1920px | 19-24" monitors | Enhanced spacing |
| **XL** | ≥1921px | 27-32" displays | Maximum quality |

### **Adaptive Features**
- **Button Scaling**: 36px → 48px based on screen size
- **Playlist Width**: 280px → 400px responsive adjustment
- **Video Sizing**: Dynamic calculations for optimal fit
- **Typography**: Scalable fonts for readability
- **Touch Targets**: Optimized for mobile interaction

## 🏗 **Building for Distribution**

### **Platform-Specific Builds**

```bash
# Windows (x64 & ARM64)
npm run dist -- --win

# macOS (Intel & Apple Silicon)
npm run dist -- --mac

# Linux (x64 & ARM64)  
npm run dist -- --linux

# All platforms
npm run dist
```

### **Output Structure**
```
release/
├── win-unpacked/           # Windows portable
├── mac/                   # macOS app bundle
├── linux-unpacked/        # Linux portable
├── Kymera-Setup-1.0.0.exe # Windows installer
├── Kymera-1.0.0.dmg       # macOS disk image
└── Kymera-1.0.0.AppImage  # Linux AppImage
```

### **Architecture Support**

| Platform | x64 | ARM64 | Notes |
|----------|-----|-------|-------|
| **Windows** | ✅ | ✅ | Full support |
| **macOS** | ✅ | ✅ | Intel + Apple Silicon |
| **Linux** | ✅ | ✅ | Ubuntu 18.04+ |

## 🔧 **Configuration**

### **Audio Settings**
- **Sample Rate**: Automatic detection (44.1kHz/48kHz)
- **Bit Depth**: 16/24-bit support
- **Buffer Size**: Optimized for low latency
- **Output Device**: Automatic selection with manual override

### **Video Settings**
- **Hardware Acceleration**: GPU-enabled when available
- **Color Space**: Automatic HDR detection
- **Scaling**: Intelligent aspect ratio preservation
- **Fullscreen**: Native system integration

## 🐛 **Troubleshooting**

### **Common Issues**

#### **Video Won't Play**
```
1. Check file format compatibility
2. Verify file isn't corrupted
3. Try different video file
4. Restart application
```

#### **Audio Issues**
```
1. Check system audio settings
2. Verify audio device selection
3. Disable/re-enable equalizer
4. Restart audio context
```

#### **Download Failures**
```
Instagram:
- Check URL format
- Verify internet connection
- Try private browsing cookies
- Check account restrictions

YouTube:
- Verify video availability
- Check region restrictions
- Try different quality settings
```

#### **Performance Issues**
```
1. Close other applications
2. Ensure 4GB+ available RAM
3. Check hard drive space
4. Update graphics drivers
```

### **System Requirements**

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **OS** | Windows 10, macOS 10.15, Ubuntu 18.04 | Latest versions |
| **RAM** | 4GB | 8GB+ |
| **Storage** | 500MB | 1GB+ |
| **Graphics** | DirectX 11 | Dedicated GPU |
| **Network** | Internet for downloads | Broadband |

## 🤝 **Contributing**

### **Development Workflow**

1. **Fork & Clone**
   ```bash
   git clone https://github.com/yourusername/kymera-media-player.git
   cd kymera-media-player
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Development**
   ```bash
   npm install
   npm run dev
   # Make your changes
   ```

4. **Testing**
   ```bash
   npm run build
   npm start
   # Test thoroughly across different screen sizes
   ```

5. **Submit**
   ```bash
   git commit -m "Add amazing feature"
   git push origin feature/amazing-feature
   # Create Pull Request
   ```

### **Code Standards**
- **TypeScript**: Strict type checking enabled
- **ESLint**: Follow provided configuration
- **Formatting**: Consistent indentation and style
- **Comments**: Document complex audio/video logic
- **Testing**: Verify on multiple screen sizes

## 📄 **License**

MIT License - See [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **Electron Team**: Cross-platform framework
- **FFmpeg Project**: Powerful media processing
- **Web Audio API**: Professional audio capabilities
- **yt-dlp**: Reliable download engine
- **TypeScript Team**: Type-safe development
- **Open Source Community**: Tools and inspiration

---

**Made with ❤️ for media enthusiasts worldwide**

*Kymera Media Player - Professional video playback, anywhere, any size.*
