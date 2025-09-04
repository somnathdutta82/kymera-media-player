<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Kymera Media Player - Development Guidelines

## Project Status: ✅ Production Ready

**Last Updated**: September 3, 2025

### 🎯 Project Overview
Kymera Media Player is a professional-grade, responsive video player built with Electron and TypeScript. It features advanced audio processing, social media integration, and comprehensive cross-platform support optimized for screens from 10.1" tablets to 32" desktop monitors.

---

## ✅ Completed Implementation Checklist

### Core Infrastructure ✅
- [x] **Electron-based Architecture** - TypeScript main process, secure IPC, HTML/CSS/JS renderer
- [x] **Cross-platform Support** - Windows, macOS, Linux (x64 & ARM64)
- [x] **FFmpeg Integration** - Video metadata extraction, format support, processing pipeline
- [x] **TypeScript Configuration** - Strict type checking, optimized build system
- [x] **Build System** - npm scripts for development, building, and distribution

### Video Player Engine ✅
- [x] **Multi-format Support** - MP4, AVI, MOV, MKV, WebM, FLV, M4V, WMV, 3GP
- [x] **Drag & Drop Interface** - Visual feedback, auto-play on drop, batch file handling
- [x] **Playback Controls** - Play/pause/stop, seeking, volume, fullscreen
- [x] **Keyboard Shortcuts** - Space, F11, arrows, M, P, Escape
- [x] **Video Information Display** - Resolution, duration, format, file size, aspect ratio
- [x] **Smart Playlist Management** - Dynamic add/remove, auto-advance, collapsible panel

### Responsive Design System ✅
- [x] **Comprehensive Breakpoints** - 5 screen size categories (XS: ≤768px to XL: ≥1921px)
- [x] **Adaptive UI Scaling** - Buttons (36px-48px), playlist width (280px-400px), typography
- [x] **Orientation Support** - Portrait/landscape detection, automatic layout reflow
- [x] **Vertical Video Optimization** - Smart aspect ratio detection, full-frame visibility
- [x] **Dynamic Layout Recalculation** - Debounced resize, playlist toggle, fullscreen handling

### Professional Audio Engine ✅
- [x] **11-Band Graphic Equalizer** - 32Hz-16kHz frequency control with Web Audio API
- [x] **Professional Presets** - 11 engineered presets (Rock, Pop, Jazz, Classical, etc.)
- [x] **Advanced Audio Processing** - BiquadFilter chains, compression, reverb, bass/treble boost
- [x] **True Bypass Architecture** - Audiophile-grade signal routing
- [x] **Master Gain Control** - Independent volume management
- [x] **Real-time Processing** - Instant adjustments with visual feedback

### Social Media Integration ✅
- [x] **Instagram Download Engine** - yt-dlp-exec with Chrome/Edge cookie support
- [x] **Universal URL Support** - Posts, Reels, Stories, IGTV (/p/, /reel/, /stories/, /tv/)
- [x] **Smart Error Handling** - Browser-like headers, authentication fallbacks
- [x] **YouTube Search & Download** - Multi-keyword search, direct streaming, local downloads
- [x] **Quality Optimization** - Automatic best quality selection, MP4 prioritization
- [x] **Playlist Integration** - Downloaded content auto-added to queue

### User Experience Enhancements ✅
- [x] **Smart Icon Management** - SVG-based play/pause toggle, hidden class handling
- [x] **Modal System** - Consistent open/close behavior, keyboard navigation
- [x] **Visual Feedback System** - Loading states, progress indicators, success/error notifications
- [x] **Prominent Controls** - High-contrast remove buttons with hover animations
- [x] **Accessibility Features** - ARIA labels, focus management, screen reader support

---

## 🏗 Architecture & Technical Details

### **Core Technologies**
```typescript
Framework: Electron 27.0.0 (Chromium + Node.js)
Language: TypeScript 5.0 (strict mode)
Audio: Web Audio API (BiquadFilterNode chains)
Video: FFmpeg (ffmpeg-static/ffprobe-static)
Downloads: yt-dlp-exec + youtube-sr
Build: TypeScript compiler
```

### **File Structure**
```
src/
├── main/
│   ├── main.ts              # Electron main process
│   ├── preload.ts           # Secure IPC bridge  
│   └── video-processor.ts   # FFmpeg integration
└── renderer/
    ├── index.html           # Application UI
    ├── styles.css           # Responsive CSS (2500+ lines)
    └── renderer.js          # Frontend logic (4800+ lines)
```

### **Key Classes & Components**
- **VideoPlayerController**: Main application controller
- **Audio Engine**: Equalizer, effects, Web Audio API management
- **Responsive System**: Screen size detection, layout recalculation
- **Download Managers**: Instagram/YouTube content acquisition
- **Playlist Engine**: Dynamic content management

---

## 🎨 Design System

### **Responsive Breakpoints**
```css
Extra Small (≤768px):   10.1" tablets, compact laptops
Small (769-1024px):     11-13" standard laptops  
Medium (1025-1366px):   14-17" professional laptops
Large (1367-1920px):    19-24" desktop monitors
Extra Large (≥1921px):  27-32" professional displays
```

### **Adaptive Features**
- **Control Scaling**: Button sizes adapt to screen density
- **Layout Reflow**: Playlist position changes based on orientation
- **Typography**: Font sizes scale for optimal readability
- **Touch Optimization**: Target sizes for mobile interaction
- **Video Sizing**: Dynamic calculations for perfect aspect ratio fit

### **Color Palette**
```css
Primary: #007acc (Microsoft blue)
Background: Linear gradient (#1a1a1a → #0f0f0f)
Controls: #2d2d2d with #444 borders
Text: #ffffff primary, #ccc secondary, #888 tertiary
Accents: #28a745 (success), #dc3545 (error), #ffc107 (warning)
```

---

## 🔧 Development Guidelines

### **Code Standards**
- **TypeScript**: Strict type checking, explicit return types
- **Audio Code**: Document Web Audio API chains and filter parameters
- **Responsive Logic**: Comment screen size calculations and breakpoint rationale
- **Error Handling**: Comprehensive try/catch with user-friendly messages
- **Performance**: Debounced event handlers, efficient DOM manipulation

### **Testing Protocol**
1. **Screen Size Testing**: Verify on all 5 breakpoint categories
2. **Orientation Testing**: Portrait/landscape layout validation
3. **Audio Testing**: EQ presets, true bypass, master gain functionality
4. **Download Testing**: Instagram/YouTube content acquisition
5. **Cross-platform**: Windows/macOS/Linux compatibility verification

### **Key Implementation Patterns**
```typescript
// Responsive layout recalculation
scheduleRecalculateVideoLayout(reason) → performRecalculateVideoLayout()

// Audio processing chain
sourceNode → equalizerFilters → masterGain → destination

// Modal management
openModal() → add/remove hidden class + style.display

// Video sizing
optimizeVerticalVideoSize() → screen-aware calculations
```

---

## 🚀 Build & Distribution

### **Development Workflow**
```bash
npm install           # Install dependencies
npm run build        # Compile TypeScript
npm start           # Launch application
npm run dev         # Development mode with debugging
```

### **Distribution Builds**
```bash
npm run dist -- --win    # Windows (x64 & ARM64)
npm run dist -- --mac    # macOS (Intel & Apple Silicon)  
npm run dist -- --linux  # Linux (x64 & ARM64)
npm run dist            # All platforms
```

### **Architecture Support**
- **Windows**: x64, ARM64 with native installers
- **macOS**: Universal binaries (Intel + Apple Silicon)
- **Linux**: AppImage, deb, rpm packages

---

## 🎯 Future Enhancement Areas

### **Potential Improvements**
- [ ] **Subtitle Support**: SRT/VTT file integration
- [ ] **Streaming Protocols**: RTMP/HLS/DASH support
- [ ] **Advanced Effects**: Reverb impulse responses, compressor curves
- [ ] **Playlist Export**: M3U/PLS format support
- [ ] **Video Filters**: Brightness/contrast/saturation controls
- [ ] **Multi-monitor**: Extended display support
- [ ] **Cloud Integration**: Google Drive/Dropbox sync

### **Performance Optimizations**
- [ ] **Hardware Decoding**: GPU-accelerated video processing
- [ ] **Lazy Loading**: On-demand component initialization
- [ ] **Memory Management**: Video buffer optimization
- [ ] **Caching System**: Thumbnail and metadata persistence

---

## 📚 Development Notes

### **Critical Dependencies**
```json
"electron": "^27.0.0"          # Cross-platform framework
"typescript": "^5.0.0"         # Type-safe development
"ffmpeg-static": "^5.1.0"      # Video processing
"yt-dlp-exec": "^1.0.0"       # Social media downloads
"youtube-sr": "^4.3.4"        # YouTube search
```

### **Key Event Handlers**
- **Window Resize**: Debounced layout recalculation
- **Fullscreen Change**: Video sizing optimization
- **Playlist Toggle**: Layout reflow with transition delay
- **Audio Context**: Web Audio API initialization and cleanup
- **Modal Events**: Keyboard navigation and accessibility

### **Performance Considerations**
- **Audio Latency**: Optimized buffer sizes for real-time processing
- **Video Scaling**: Hardware-accelerated rendering when available
- **Memory Usage**: Efficient cleanup of audio/video resources
- **Responsive Calculations**: Debounced to prevent excessive reflows

---

## 🎯 Project Vision

Kymera Media Player represents a professional-grade media solution that bridges the gap between consumer applications and professional tools. By combining responsive design, advanced audio processing, and comprehensive format support, it delivers a premium experience across all device categories and use cases.

**Core Principles**:
- **Universal Compatibility**: Every screen size, every platform
- **Professional Quality**: Audiophile-grade audio processing
- **User-Centric Design**: Intuitive interface with powerful features
- **Performance First**: Optimized for smooth, responsive operation
- **Future-Ready**: Extensible architecture for continued evolution

---

*This document reflects the current state of Kymera Media Player as of September 3, 2025. All listed features are fully implemented and tested.*
