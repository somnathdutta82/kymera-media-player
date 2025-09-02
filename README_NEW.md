# Enhanced Electron Video Player

A feature-rich cross-platform video player built with Electron, TypeScript, and FFmpeg. Supports local video files, playlist management, recording capabilities, and YouTube integration with advanced download functionality.

## 🚀 Features

### Core Video Player
- **Multi-format Support**: Play various video formats via FFmpeg integration
- **Cross-platform**: Runs on Windows, macOS, and Linux (x64 and ARM architectures)
- **Responsive Controls**: Play, pause, seek, volume control, fullscreen
- **Drag & Drop**: Simply drag video files into the player
- **Keyboard Shortcuts**: Space (play/pause), Arrow keys (seek), F (fullscreen)

### Advanced Features
- **Playlist Management**: Collapsible playlist panel with drag-drop support
- **Video Recording**: Capture and save video recordings with visual feedback
- **YouTube Integration**: Search, play, and download YouTube videos
- **Professional UI**: Dark theme with smooth animations
- **Video Metadata**: Display resolution, duration, file size, and format info

### YouTube Capabilities
- **Search & Play**: Search YouTube and play videos directly in the player
- **Download with Bypass**: Download videos with sign-in and age restriction bypass
- **Control Synchronization**: YouTube videos use custom controls (YouTube controls hidden)
- **Multiple Format Support**: Automatic quality selection and fallback methods
- **Smart Notifications**: Visual feedback for download progress and errors

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Git

### Clone and Setup
```bash
git clone <repository-url>
cd music-player
npm install
```

### Development
```bash
npm run dev          # Start development server with hot reload
npm run build        # Compile TypeScript to JavaScript
npm start           # Run the built application
```

### Production Build
```bash
npm run dist         # Create distribution packages for current platform
npm run dist:all     # Create packages for all platforms (Windows, macOS, Linux)
```

## 🎯 Usage Guide

### Local Video Playback
1. **Drag & Drop**: Drag video files into the player window
2. **File Menu**: Use "Open Video" button in the header
3. **Playlist**: Add multiple files to the playlist panel

### YouTube Integration
1. **Search**: Click the "YouTube Search" button in the header
2. **Play**: Click "Play" on any search result to stream directly
3. **Download**: Click "Download" to save videos locally

### Advanced YouTube Downloads
The player includes multiple download methods with bypass capabilities:

#### Download Methods (Automatic Fallback)
1. **Enhanced ytdl-core**: Primary method with custom headers for bypass
2. **External yt-dlp**: Falls back to yt-dlp if installed on system
3. **Basic ytdl-core**: Final fallback with basic options

#### Download Features
- **Sign-in Bypass**: Downloads videos without requiring authentication
- **Age Restriction Bypass**: Handles age-restricted content
- **Smart Retry**: Multiple methods tried automatically
- **Progress Feedback**: Visual notifications for success/failure
- **Auto-cleanup**: Removes partial downloads on failure

#### Download Location
- Windows: `%USERPROFILE%\Videos\`
- macOS: `~/Movies/`
- Linux: `~/Videos/`

### Recording Functionality
1. **Start Recording**: Click the record button (green when ready)
2. **Stop Recording**: Click the red pulsing button to stop
3. **Save Location**: Recordings saved to system Videos folder
4. **Visual Feedback**: Button changes color to show recording status

### Playlist Management
- **Toggle Panel**: Click the playlist toggle button
- **Add Files**: Drag files to the playlist drop zone
- **Navigation**: Click playlist items to switch videos
- **Auto-play**: Automatically plays next video when current ends

## 🛠️ Development

### Project Structure
```
src/
├── main.ts                 # Main Electron process
├── preload.ts             # Preload script for secure IPC
├── youtube-service.ts     # YouTube search and download service
└── renderer/
    ├── index.html         # Main UI structure
    ├── styles.css         # Complete styling system
    └── renderer.js        # Frontend JavaScript logic
```

### Key Technologies
- **Electron 27.0.0**: Desktop app framework
- **TypeScript**: Type-safe development
- **FFmpeg**: Video processing and metadata
- **youtube-sr**: YouTube search API
- **ytdl-core**: YouTube download library

### IPC Communication
The app uses secure IPC communication between main and renderer processes:
- File operations (open, save)
- YouTube search and download
- System integration (recordings, file paths)

## 🔧 Configuration

### YouTube Download Enhancement
The application now includes multiple download methods with automatic fallback:

1. **yt-dlp-exec** (Primary): Built-in yt-dlp binary 
2. **yt-dlp-wrap** (Secondary): Uses system yt-dlp if available
3. **System yt-dlp** (Tertiary): Command-line yt-dlp
4. **youtube-dl** (Fallback): Legacy downloader

For optimal download performance, you can optionally install yt-dlp system-wide:

#### Windows
```bash
# Using winget (Windows Package Manager)
winget install yt-dlp

# Using chocolatey
choco install yt-dlp

# Using scoop
scoop install yt-dlp

# Manual installation
# Download from https://github.com/yt-dlp/yt-dlp/releases
# Add to PATH
```

#### macOS
```bash
# Using homebrew
brew install yt-dlp

# Using pip
pip install yt-dlp
```

#### Linux
```bash
# Using package manager (Ubuntu/Debian)
sudo apt install yt-dlp

# Using pip
pip install yt-dlp

# Using snap
sudo snap install yt-dlp
```

### Enhanced Download Features
- **Automatic Cookie Support**: Uses browser cookies for authenticated content
- **Multiple Quality Options**: Automatically selects best available quality
- **Bypass Capabilities**: Advanced headers and user-agent spoofing
- **Smart Retry Logic**: 4 different download methods tried sequentially
- **File Verification**: Ensures downloaded files are complete and valid

## 🚨 Troubleshooting

### Download Issues
- **"All download methods failed"**: Video may be region-locked or private
- **Network errors**: Check internet connection and firewall settings
- **Age restrictions**: Some content may still require manual verification

### Performance Issues
- **GPU errors**: Harmless warnings, application continues normally
- **Large file downloads**: Downloads may take time depending on video quality
- **Memory usage**: Close application and restart if performance degrades

### Common Solutions
1. **Restart application** for persistent issues
2. **Check file permissions** for download directory
3. **Update Node.js** to latest LTS version
4. **Clear npm cache**: `npm cache clean --force`

## 📋 Build Requirements

### Dependencies
- **Runtime**: Electron, FFmpeg binaries
- **Development**: TypeScript, Node.js types
- **YouTube**: youtube-sr, ytdl-core
- **System**: OS-specific native modules

### Cross-platform Builds
```bash
# Windows
npm run dist:win

# macOS (requires macOS for code signing)
npm run dist:mac

# Linux
npm run dist:linux

# All platforms
npm run dist:all
```

## 🔐 Security Features

### Sandboxing
- Renderer process runs in sandbox mode
- IPC communication through secure preload script
- No direct Node.js access from renderer

### Content Security
- YouTube content played in isolated context
- Local file access restricted to selected files
- Download verification and cleanup

## 📄 License

[Add your license information here]

## 🤝 Contributing

[Add contribution guidelines here]

## 📞 Support

[Add support information here]

---

**Note**: This application is for personal use. Respect YouTube's Terms of Service and content creators' rights when downloading videos.
