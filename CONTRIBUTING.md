# Contributing to Kymera Media Player

Welcome to Kymera Media Player! We're excited that you're interested in contributing to our professional-grade, responsive video player. This document provides guidelines and information for contributors.

## 🌟 **Project Vision**

Kymera Media Player aims to be the premier cross-platform media player, delivering professional-quality audio processing and responsive design across all device categories from 10.1" tablets to 32" desktop monitors.

## 📋 **Table of Contents**

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Guidelines](#contributing-guidelines)
- [Code Standards](#code-standards)
- [Testing Requirements](#testing-requirements)
- [Submission Process](#submission-process)
- [Areas for Contribution](#areas-for-contribution)
- [Performance Guidelines](#performance-guidelines)
- [Documentation Standards](#documentation-standards)

## 📖 **Code of Conduct**

### Our Pledge
We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, education, socio-economic status, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards
- **Be Respectful**: Treat all contributors with respect and kindness
- **Be Collaborative**: Work together towards common goals
- **Be Inclusive**: Welcome newcomers and diverse perspectives
- **Be Professional**: Maintain professional conduct in all interactions
- **Be Constructive**: Provide helpful feedback and suggestions

### Enforcement
Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to the project maintainers. All complaints will be reviewed and investigated promptly and fairly.

## 🚀 **Getting Started**

### Prerequisites
- **Node.js**: v18 or higher
- **npm**: v8 or higher (or yarn equivalent)
- **Git**: Latest version
- **Development Environment**: VS Code recommended
- **System Requirements**: 
  - 8GB+ RAM recommended
  - Modern GPU for hardware acceleration testing
  - Multiple screen sizes for responsive testing (optional but helpful)

### Quick Start
```bash
# Fork and clone the repository
git clone https://github.com/yourusername/kymera-media-player.git
cd kymera-media-player

# Install dependencies
npm install

# Start development mode
npm run dev

# Or build and start
npm run build && npm start
```

## 🛠 **Development Setup**

### IDE Configuration

#### **VS Code (Recommended)**
Install these extensions:
```json
{
  "recommendations": [
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "ms-vscode.electron-debug"
  ]
}
```

#### **Settings**
```json
{
  "typescript.preferences.includePackageJsonAutoImports": "auto",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

### Environment Variables
Create a `.env` file for development:
```bash
NODE_ENV=development
DEBUG_ELECTRON=true
ENABLE_LOGGING=true
```

### Project Structure Understanding
```
src/
├── main/                    # Electron main process
│   ├── main.ts             # Application entry point
│   ├── preload.ts          # Secure IPC bridge
│   └── video-processor.ts  # FFmpeg integration
└── renderer/               # UI layer
    ├── index.html          # Application layout
    ├── styles.css          # Responsive styling
    └── renderer.js         # Frontend logic & audio engine
```

## 📝 **Contributing Guidelines**

### Types of Contributions

#### **🐛 Bug Reports**
- Use the bug report template
- Include steps to reproduce
- Specify system information
- Attach relevant logs or screenshots
- Test across different screen sizes if UI-related

#### **✨ Feature Requests**
- Use the feature request template
- Explain the use case and benefit
- Consider responsive design implications
- Provide mockups or examples if applicable

#### **🔧 Code Contributions**
- Fork the repository
- Create a feature branch
- Follow code standards
- Include comprehensive tests
- Update documentation
- Submit a pull request

#### **📚 Documentation Improvements**
- Fix typos and clarify content
- Add examples and tutorials
- Improve API documentation
- Update responsive design guidelines

### Branch Naming Convention
```bash
feature/audio-equalizer-presets    # New features
bugfix/vertical-video-sizing       # Bug fixes
docs/responsive-design-guide       # Documentation
perf/video-decode-optimization     # Performance improvements
refactor/audio-engine-cleanup      # Code refactoring
```

## 🎯 **Code Standards**

### **TypeScript Guidelines**

#### **Type Safety**
```typescript
// ✅ Good: Explicit types
interface VideoMetadata {
  width: number;
  height: number;
  duration: number;
  format: string;
}

function processVideo(metadata: VideoMetadata): void {
  // Implementation
}

// ❌ Avoid: Any types
function processVideo(metadata: any): any {
  // Implementation
}
```

#### **Naming Conventions**
```typescript
// Classes: PascalCase
class VideoPlayerController {}

// Methods/Functions: camelCase
function optimizeVerticalVideoSize() {}

// Constants: SCREAMING_SNAKE_CASE
const MAX_VIDEO_WIDTH = 1920;

// Interfaces: PascalCase with 'I' prefix (optional)
interface IEqualizerSettings {}
```

### **Audio Processing Code**

#### **Web Audio API Documentation**
```typescript
// ✅ Good: Document audio chains
class AudioEngine {
  private setupEqualizerChain(): void {
    // Audio flow: source → lowshelf → peaking(x9) → highshelf → gain → destination
    this.sourceNode = this.audioContext.createMediaElementSource(this.video);
    
    // Low shelf filter (32Hz)
    this.equalizerFilters[0] = this.audioContext.createBiquadFilter();
    this.equalizerFilters[0].type = 'lowshelf';
    this.equalizerFilters[0].frequency.value = 32;
    
    // ... detailed filter setup
  }
}
```

### **Responsive Design Code**

#### **Screen Size Calculations**
```typescript
// ✅ Good: Document breakpoint rationale
function calculateResponsiveLayout(): LayoutDimensions {
  const screenWidth = window.innerWidth;
  
  // Extra Small (≤768px): 10.1" tablets, compact laptops
  if (screenWidth <= 768) {
    return {
      buttonSize: 36,        // Minimum touch target
      playlistWidth: 0,      // Force to bottom
      headerHeight: 80       // Extra space for wrapped controls
    };
  }
  
  // Small (769-1024px): 11-13" standard laptops
  if (screenWidth <= 1024) {
    return {
      buttonSize: 40,
      playlistWidth: 300,
      headerHeight: 70
    };
  }
  
  // ... continue for all breakpoints
}
```

### **CSS Guidelines**

#### **Responsive Breakpoints**
```css
/* ✅ Good: Consistent breakpoint system */
@media (max-width: 768px) {
  /* Extra Small: 10.1" tablets */
}

@media (min-width: 769px) and (max-width: 1024px) {
  /* Small: 11-13" laptops */
}

@media (min-width: 1025px) and (max-width: 1366px) {
  /* Medium: 14-17" laptops */
}

@media (min-width: 1367px) and (max-width: 1920px) {
  /* Large: 19-24" monitors */
}

@media (min-width: 1921px) {
  /* Extra Large: 27-32" displays */
}
```

#### **Performance Considerations**
```css
/* ✅ Good: Hardware acceleration */
.video-container {
  transform: translateZ(0); /* Force GPU acceleration */
  will-change: transform;   /* Hint for optimization */
}

/* ✅ Good: Efficient animations */
.controls button {
  transition: background-color 0.2s ease; /* Specific property */
}

/* ❌ Avoid: Expensive animations */
.controls button {
  transition: all 0.5s ease; /* Too broad and slow */
}
```

### **Error Handling**

#### **Comprehensive Error Handling**
```typescript
// ✅ Good: Detailed error context
async function downloadInstagramContent(url: string): Promise<void> {
  try {
    const result = await this.instagramDownloader.download(url);
    this.addToPlaylist([result.filepath]);
    this.showSuccessMessage('Content downloaded successfully');
  } catch (error) {
    console.error('Instagram download failed:', error);
    
    if (error.message.includes('private account')) {
      this.showErrorMessage(
        'Cannot download from private account. Please check your browser cookies.',
        'Try logging into Instagram in your browser first, then retry.'
      );
    } else if (error.message.includes('not found')) {
      this.showErrorMessage(
        'Content not found. The post may have been deleted or the URL is invalid.',
        'Please verify the Instagram URL and try again.'
      );
    } else {
      this.showErrorMessage(
        'Download failed. Please try again.',
        `Technical details: ${error.message}`
      );
    }
  }
}
```

## 🧪 **Testing Requirements**

### **Responsive Testing**

#### **Required Screen Sizes**
Test on all breakpoint categories:
- **768px and below**: Tablet/small laptop simulation
- **769px - 1024px**: Standard laptop range
- **1025px - 1366px**: Professional laptop range
- **1367px - 1920px**: Desktop monitor range
- **1921px and above**: Large display simulation

#### **Orientation Testing**
```bash
# Test both orientations
Portrait: Height > Width (vertical monitors, rotated displays)
Landscape: Width > Height (standard desktop setup)
```

#### **Testing Checklist**
```markdown
- [ ] Video sizing works correctly on all screen sizes
- [ ] Playlist adapts position (side/bottom) based on screen size
- [ ] Controls scale appropriately (36px-48px range)
- [ ] Typography remains readable at all sizes
- [ ] Touch targets meet minimum 44px requirement on mobile
- [ ] Vertical videos display with full frame visibility
- [ ] Horizontal videos don't overflow on small screens
```

### **Audio Testing**

#### **Equalizer Testing**
```markdown
- [ ] All 11 frequency bands respond correctly
- [ ] Professional presets apply appropriate curves
- [ ] True bypass completely disables processing
- [ ] Master gain controls independent volume
- [ ] Real-time adjustments work without latency
- [ ] Audio quality maintains professional standards
```

### **Social Media Integration Testing**

#### **Instagram Testing**
```markdown
- [ ] Post URLs (/p/) download correctly
- [ ] Reel URLs (/reel/) download correctly  
- [ ] Story URLs (/stories/) download correctly
- [ ] IGTV URLs (/tv/) download correctly
- [ ] Error handling provides helpful messages
- [ ] Downloaded content auto-adds to playlist
```

#### **YouTube Testing**
```markdown
- [ ] Search functionality works with multiple keywords
- [ ] Direct streaming plays without issues
- [ ] Download saves high-quality MP4 files
- [ ] Thumbnail previews load correctly
```

### **Cross-Platform Testing**

#### **Platform-Specific Requirements**
- **Windows**: Test on both x64 and ARM64 if available
- **macOS**: Test on Intel and Apple Silicon Macs
- **Linux**: Test on Ubuntu 18.04+ and other major distributions

## 📤 **Submission Process**

### **Pull Request Template**

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Responsive design enhancement

## Testing Checklist
- [ ] Tested on multiple screen sizes
- [ ] Verified audio functionality
- [ ] Cross-platform compatibility checked
- [ ] No console errors
- [ ] Performance impact assessed

## Screenshots/Videos
Include relevant visual evidence, especially for UI changes

## Additional Notes
Any special considerations or known limitations
```

### **Review Process**

#### **Automated Checks**
- TypeScript compilation
- Code style validation
- Basic functionality tests
- Build verification for all platforms

#### **Manual Review**
- Code quality and adherence to standards
- Responsive design verification
- Audio/video functionality testing
- Performance impact assessment
- Documentation completeness

### **Merge Requirements**
- All automated checks pass
- At least one maintainer approval
- Responsive design verified across screen sizes
- Audio functionality tested (if applicable)
- Documentation updated

## 🎯 **Areas for Contribution**

### **High Priority**

#### **🎵 Audio Enhancements**
- Custom equalizer presets saving/loading
- Advanced audio effects (reverb impulse responses)
- Audio visualization components
- Multi-channel audio support

#### **📱 Responsive Improvements**
- Better support for ultra-wide monitors (32:9)
- Tablet-specific optimizations
- High-DPI display enhancements
- Accessibility improvements

#### **🎥 Video Features**
- Subtitle support (SRT, VTT, ASS formats)
- Video filters (brightness, contrast, saturation)
- Multiple video stream support
- Hardware acceleration optimization

### **Medium Priority**

#### **🌐 Platform Integration**
- Native menu integration improvements
- System media controls support
- File association handling
- Notification system integration

#### **📊 Performance**
- Memory usage optimization
- Startup time improvements
- Video decode performance
- Audio latency reduction

### **Nice to Have**

#### **☁️ Cloud Features**
- Google Drive integration
- Dropbox sync support
- Remote playlist sharing
- Cloud-based settings sync

#### **📱 Mobile Features**
- Touch gesture support
- Mobile-optimized controls
- Swipe navigation
- Voice control integration

## ⚡ **Performance Guidelines**

### **Video Processing**
- Use hardware acceleration when available
- Implement lazy loading for large playlists
- Optimize memory usage for large video files
- Cache metadata to avoid repeated processing

### **Audio Processing**
- Minimize audio latency (<20ms target)
- Use efficient Web Audio API patterns
- Avoid blocking the main thread during processing
- Implement proper audio resource cleanup

### **Responsive Calculations**
- Debounce resize events (120ms recommended)
- Use requestAnimationFrame for smooth animations
- Minimize DOM queries in resize handlers
- Cache calculated dimensions when possible

### **Memory Management**
```typescript
// ✅ Good: Proper cleanup
class VideoPlayerController {
  destroy(): void {
    // Clean up audio context
    if (this.audioContext) {
      this.audioContext.close();
    }
    
    // Remove event listeners
    window.removeEventListener('resize', this.handleResize);
    
    // Clear timers
    if (this.recalcTimer) {
      clearTimeout(this.recalcTimer);
    }
  }
}
```

## 📚 **Documentation Standards**

### **Code Documentation**

#### **Function Documentation**
```typescript
/**
 * Optimizes vertical video sizing for responsive display
 * @param video - HTMLVideoElement to resize
 * @returns void
 * 
 * Calculates optimal dimensions based on:
 * - Current screen size and orientation
 * - UI element dimensions (header, controls, playlist)
 * - Video aspect ratio preservation
 * - Safety margins for edge visibility
 */
function optimizeVerticalVideoSize(video: HTMLVideoElement): void {
  // Implementation
}
```

#### **Class Documentation**
```typescript
/**
 * Professional audio processing engine
 * 
 * Manages Web Audio API integration including:
 * - 11-band graphic equalizer (32Hz-16kHz)
 * - Professional audio presets
 * - Real-time effects processing
 * - True bypass architecture
 * 
 * @example
 * const audioEngine = new AudioEngine(videoElement);
 * audioEngine.setPreset('rock');
 * audioEngine.setEqualizerBand(0, 3.5); // Boost 32Hz by 3.5dB
 */
class AudioEngine {
  // Implementation
}
```

### **README Updates**
When adding features, update relevant sections:
- Feature list
- Usage examples
- Configuration options
- Troubleshooting guide

### **Changelog Entries**
Follow the established format:
```markdown
### Added
- Professional audio presets with engineered frequency curves
- Responsive video sizing for vertical content (aspect ratio < 0.8)

### Changed  
- Improved equalizer UI with real-time visual feedback
- Enhanced error messages for social media downloads

### Fixed
- Vertical video sizing on ultra-wide monitors
- Audio context initialization on Safari
```

## 🤝 **Community**

### **Getting Help**
- **GitHub Issues**: Bug reports and feature requests
- **Discussions**: General questions and community support
- **Email**: [maintainer@email.com] for security issues

### **Recognition**
Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes for significant contributions
- Project README for major features

### **Mentorship**
New contributors can request mentorship for:
- Understanding the codebase
- Audio processing concepts
- Responsive design principles
- Electron development patterns

---

## 🙏 **Thank You**

Thank you for your interest in contributing to Kymera Media Player! Your contributions help make professional-quality media playback accessible to everyone across all devices and platforms.

**Together, we're building the future of cross-platform media applications.**

---

*For technical questions, see [README.md](README.md)*  
*For development setup, see [.github/copilot-instructions.md](.github/copilot-instructions.md)*
