# Electron Video Player

A modern, cross-platform video player built with Electron, TypeScript, and FFmpeg. Supports both x64 and ARM architectures for Windows, macOS, and Linux.

## Features

- **Universal Compatibility**: Supports x64 and ARM architectures
- **Multiple Video Formats**: MP4, AVI, MOV, MKV, WEBM, FLV, M4V, WMV, 3GP
- **Modern Interface**: Clean, dark-themed UI with intuitive controls
- **Keyboard Shortcuts**: Full keyboard support for efficient navigation
- **Drag & Drop**: Simply drag video files into the player
- **Video Information**: Display metadata including resolution, duration, format, and file size
- **FFmpeg Integration**: Powered by FFmpeg for robust video processing
- **No Cloud Dependencies**: Completely local, offline video player

## Technology Stack

- **Electron**: Cross-platform desktop framework
- **TypeScript**: Type-safe JavaScript
- **FFmpeg**: Video processing and metadata extraction
- **Node.js**: Runtime environment
- **HTML/CSS/JavaScript**: Modern web technologies

## Installation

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
