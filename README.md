# 🎬 Kymera Media Player

A modern, feature-rich video player built with Electron and TypeScript, featuring YouTube search/download, Instagram content download, and advanced video processing capabilities.

![Electron](https://img.shields.io/badge/Electron-27.0.0-9FEAF9?style=for-the-badge&logo=electron&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

## ✨ Features

### 🎥 **Core Video Player**
- **Multi-format Support**: MP4, AVI, MOV, MKV, WebM, FLV, M4V, WMV, 3GP
- **Cross-platform**: Windows, macOS, Linux support (x64 and ARM)
- **Drag & Drop**: Easy file loading with visual feedback
- **Advanced Controls**: Custom player controls with no native browser interference
- **Vertical Video Support**: Perfect aspect ratio handling for portrait videos
- **Video Information**: Metadata display (resolution, duration, format, file size)
- **Keyboard Shortcuts**: Space (play/pause), F (fullscreen), M (mute), arrows (seek/volume)
- **Floating Fullscreen Controls**: Easy exit from fullscreen mode

### 🎵 **Playlist Management**
- **Dynamic Playlist**: Add/remove videos on the fly
- **Auto-advance**: Seamless playback between videos
- **Collapsible Panel**: Space-efficient design
- **Drag & Drop Support**: Add multiple files simultaneously
- **Navigation Controls**: Previous/Next with keyboard support

### 📹 **Recording & Processing**
- **Screen Recording**: Capture video content with MediaRecorder API
- **Video Trimming**: Precise start/end time editing with FFmpeg
- **WebM Output**: High-quality recordings
- **Save Options**: Export to local storage

### 🔍 **YouTube Integration**
- **Enhanced Search**: Multi-keyword support with smart query processing
- **Direct Playback**: Stream without downloading
- **Download Support**: Save videos locally in MP4 format with progress tracking
- **Thumbnail Preview**: Visual search results
- **Quality Selection**: Automatic best quality selection
- **Robust Error Handling**: Multiple fallback methods for reliable downloads
- **Complete Control Hiding**: No YouTube interface overlap with custom controls

### 📱 **Instagram Download**
- **Content Types**: Posts, reels, stories, IGTV
- **URL Support**: All Instagram URL formats (`/p/`, `/reel/`, `/stories/`, etc.)
- **High Quality**: MP4 downloads without watermarks
- **Browser Integration**: Chrome/Edge cookie support for authenticated content
- **Smart Error Handling**: Helpful troubleshooting tips for private accounts
- **Professional Grade**: Similar to fastvideosave.net functionality

## 🚀 **Technology Stack**

- **Framework**: Electron 27.0.0
- **Language**: TypeScript 5.0
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Video Processing**: FFmpeg integration (ffmpeg-static)
- **Downloads**: yt-dlp-exec
- **Search**: youtube-sr for YouTube search
- **Build System**: TypeScript compiler
- **Architecture**: Supports x64 and ARM

## 📦 **Installation**

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Setup

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the application:
   ```bash
   npm run build
   ```

4. Start the application:
   ```bash
   npm start
   ```

## Development

### Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Build and start the application
- `npm run dev` - Start in development mode with debugging
- `npm run pack` - Package the app for testing
- `npm run dist` - Build distributables for all platforms

### Project Structure

```
src/
├── main.ts              # Main Electron process
├── preload.ts           # Secure IPC bridge
├── video-processor.ts   # FFmpeg integration
└── renderer/
    ├── index.html       # Main UI
    ├── styles.css       # Application styles
    └── renderer.js      # Frontend logic
```

## Usage

### Opening Videos

1. **File Menu**: Use File → Open Video or Ctrl/Cmd+O
2. **Open Button**: Click the "Open Video" button in the toolbar
3. **Drag & Drop**: Drag video files directly into the player window

### Playback Controls

- **Space**: Play/Pause
- **Ctrl/Cmd+S**: Stop
- **F11**: Toggle fullscreen
- **M**: Mute/Unmute
- **Arrow Left/Right**: Skip backward/forward 10 seconds
- **Arrow Up/Down**: Adjust volume

### Mouse Controls

- **Progress Bar**: Click to seek to specific time
- **Volume Slider**: Adjust playback volume
- **Fullscreen Button**: Toggle fullscreen mode

## FFmpeg Integration

The application uses FFmpeg for:

- **Video Metadata**: Extract duration, resolution, format information
- **Thumbnail Generation**: Create preview thumbnails
- **Format Support**: Handle wide variety of video formats
- **Audio Extraction**: Export audio from videos (future feature)

## Building for Distribution

### Windows
```bash
npm run dist -- --win
```

### macOS
```bash
npm run dist -- --mac
```

### Linux
```bash
npm run dist -- --linux
```

### All Platforms
```bash
npm run dist
```

The built applications will be available in the `release/` directory.

## Architecture Support

The application is configured to build for both x64 and ARM64 architectures:

- **Windows**: x64, ARM64
- **macOS**: Intel (x64), Apple Silicon (ARM64)
- **Linux**: x64, ARM64

## Troubleshooting

### Common Issues

1. **FFmpeg not found**: The application includes static FFmpeg binaries. If issues persist, ensure the `ffmpeg-static` and `ffprobe-static` packages are properly installed.

2. **Video won't play**: Ensure the video file isn't corrupted and is in a supported format.

3. **Build errors**: Run `npm run rebuild` to rebuild native dependencies for your platform.

### Performance

- For best performance with large video files, ensure adequate system memory
- The application processes videos locally, so performance depends on your hardware

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments

- **Electron**: For providing the cross-platform framework
- **FFmpeg**: For powerful video processing capabilities
- **The open-source community**: For the tools and libraries that make this project possible
