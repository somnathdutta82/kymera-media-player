// Video Player Controller
class VideoPlayerController {
    constructor() {
        
        try {
            // Critical video elements - check these first
            this.videoPlayer = document.getElementById('videoPlayer');
            this.video = this.videoPlayer; // Add reference for easier access
            this.dropZone = document.getElementById('dropZone');
            this.videoContainer = document.getElementById('videoContainer');
            this.videoInfo = document.getElementById('videoInfo');
            
            if (!this.videoPlayer) throw new Error('videoPlayer element not found');
            if (!this.dropZone) throw new Error('dropZone element not found');
            if (!this.videoContainer) throw new Error('videoContainer element not found');
            
            // Control elements
            this.playPauseBtn = document.getElementById('playPauseBtn');
            this.stopBtn = document.getElementById('stopBtn');
            this.prevBtn = document.getElementById('prevBtn');
            this.nextBtn = document.getElementById('nextBtn');
            this.fullscreenBtn = document.getElementById('fullscreenBtn');
            this.floatingCloseBtn = document.getElementById('floatingCloseBtn');
            this.recordBtn = document.getElementById('recordBtn');
            this.trimBtn = document.getElementById('trimBtn');
            this.muteBtn = document.getElementById('muteBtn');
            this.volumeSlider = document.getElementById('volumeSlider');
            this.progressSlider = document.getElementById('progressSlider');
            
            if (!this.playPauseBtn) throw new Error('playPauseBtn element not found');
            if (!this.progressSlider) throw new Error('progressSlider element not found');
            
            // Playlist elements
            this.playlistPanel = document.getElementById('playlistPanel');
            this.togglePlaylistBtn = document.getElementById('togglePlaylistBtn');
            this.mainTogglePlaylistBtn = document.getElementById('mainTogglePlaylistBtn');
            this.settingsBtn = document.getElementById('settingsBtn');
            this.youtubeSearchBtn = document.getElementById('youtubeSearchBtn');
            this.instagramSearchBtn = document.getElementById('instagramSearchBtn');
            this.playlistDropZone = document.getElementById('playlistDropZone');
            this.playlistItems = document.getElementById('playlistItems');
            this.clearPlaylistBtn = document.getElementById('clearPlaylistBtn');
            
            // Display elements
            this.playIcon = document.getElementById('playIcon');
            this.pauseIcon = document.getElementById('pauseIcon');
            this.volumeIcon = document.getElementById('volumeIcon');
            this.currentTime = document.getElementById('currentTime');
            this.totalTime = document.getElementById('totalTime');
            this.statusText = document.getElementById('statusText');
            this.loadingSpinner = document.getElementById('loadingSpinner');
        
        // YouTube modal elements
        this.youtubeModal = document.getElementById('youtubeModal');
        this.closeYoutubeModal = document.getElementById('closeYoutubeModal');
        this.youtubeSearchInput = document.getElementById('youtubeSearchInput');
        this.searchButton = document.getElementById('searchButton');
        this.searchResults = document.getElementById('searchResults');
        
        // Instagram modal elements
    this.instagramModal = document.getElementById('instagramModal');
    // Rename to avoid clashing with the closeInstagramModal() method
    this.closeInstagramModalBtn = document.getElementById('closeInstagramModal');
        this.instagramUrlInput = document.getElementById('instagramUrlInput');
        this.instagramDownloadButton = document.getElementById('instagramDownloadButton');
        this.instagramResults = document.getElementById('instagramResults');
        
        // Trim modal elements
        this.trimModal = document.getElementById('trimModal');
        this.closeTrimModal = document.getElementById('closeTrimModal');
        this.trimStartTime = document.getElementById('trimStartTime');
        this.trimEndTime = document.getElementById('trimEndTime');
        this.setCurrentStartBtn = document.getElementById('setStartTimeBtn');
        this.setCurrentEndBtn = document.getElementById('setEndTimeBtn');
        this.trimVideoRadio = document.querySelector('input[name="trimType"][value="video"]');
        this.trimAudioRadio = document.querySelector('input[name="trimType"][value="audio"]');
        this.previewTrimBtn = document.getElementById('previewTrimBtn');
        this.executeTrimBtn = document.getElementById('executeTrimBtn');
        this.cancelTrimBtn = document.getElementById('cancelTrimBtn');
        
        // Equalizer elements
        this.equalizerBtn = document.getElementById('equalizerBtn');
        this.videoInfoToggleBtn = document.getElementById('videoInfoToggleBtn');
        this.equalizerModal = document.getElementById('equalizerModal');
        this.closeEqualizerModal = document.getElementById('closeEqualizerModal');
        this.masterGain = document.getElementById('masterGain');
        this.masterGainValue = document.getElementById('masterGainValue');
        this.resetEqualizer = document.getElementById('resetEqualizer');
        this.saveEqualizerPreset = document.getElementById('saveEqualizerPreset');
        this.toggleEqualizer = document.getElementById('toggleEqualizer');
        this.bassBoost = document.getElementById('bassBoost');
        
        if (!this.equalizerModal) console.error('CRITICAL: equalizerModal element not found during initialization!');
        this.trebleBoost = document.getElementById('trebleBoost');
        this.compressor = document.getElementById('compressor');
        this.reverb = document.getElementById('reverb');
        
        // Bluetooth elements
        this.bluetoothIcon = document.getElementById('bluetoothIcon');
        this.bluetoothOffIcon = document.getElementById('bluetoothOffIcon');
        this.bluetoothStatusIndicator = document.getElementById('bluetoothStatus');
        
        // Settings modal elements
        this.settingsBtn = document.getElementById('settingsBtn');
        this.bluetoothBtn = document.getElementById('bluetoothBtn');
        this.settingsModal = document.getElementById('settingsModal');
        this.closeSettingsBtn = document.getElementById('closeSettingsModal');
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        
        // Video settings elements
        this.defaultVideoQuality = document.getElementById('defaultVideoQuality');
        this.enableHardwareDecoding = document.getElementById('enableHardwareDecoding');
        this.enableHDRProcessing = document.getElementById('enableHDRProcessing');
        this.videoScalingMode = document.getElementById('videoScalingMode');
        this.videoBackgroundColor = document.getElementById('videoBackgroundColor');
        this.enableVideoInfo = document.getElementById('enableVideoInfo');
        this.enableSubtitles = document.getElementById('enableSubtitles');
        this.videoBrightness = document.getElementById('videoBrightness');
        this.videoContrast = document.getElementById('videoContrast');
        this.videoSaturation = document.getElementById('videoSaturation');
        this.videoHue = document.getElementById('videoHue');
        this.resetVideoFilters = document.getElementById('resetVideoFilters');
        this.enableSmartRemux = document.getElementById('enableSmartRemux');
        this.remuxAudioCodec = document.getElementById('remuxAudioCodec');
        this.remuxAudioBitrate = document.getElementById('remuxAudioBitrate');
        this.remuxContainer = document.getElementById('remuxContainer');
        this.enableSmartAudioConvert = document.getElementById('enableSmartAudioConvert');
        this.audioOutExt = document.getElementById('audioOutExt');
        this.audioOutBitrate = document.getElementById('audioOutBitrate');
        
        // Audio settings elements
        this.masterVolume = document.getElementById('masterVolume');
        this.enableVolumeBoost = document.getElementById('enableVolumeBoost');
        this.enableNormalization = document.getElementById('enableNormalization');
        this.audioOutputSelect = document.getElementById('audioOutputSelect');
        this.refreshAudioDevicesBtn = document.getElementById('refreshAudioDevicesBtn');
        this.testAudioOutputBtn = document.getElementById('testAudioOutputBtn');
        this.audioDelayMs = document.getElementById('audioDelayMs');
        this.bassBoostSlider = document.getElementById('bassBoostSlider');
        this.trebleBoostSlider = document.getElementById('trebleBoostSlider');
        this.enableSpatialAudio = document.getElementById('enableSpatialAudio');
        
        // Bluetooth settings elements
        this.bluetoothStatusIcon = document.getElementById('bluetoothStatusIcon');
        this.bluetoothStatusText = document.getElementById('bluetoothStatusText');
        this.bluetoothAudioOutputSelect = document.getElementById('bluetoothAudioOutputSelect');
        this.bluetoothAudioOutputSelect2 = document.getElementById('bluetoothAudioOutputSelect2');
        this.refreshBluetoothDevicesBtn = document.getElementById('refreshBluetoothDevicesBtn');
        this.refreshBluetoothDevicesBtn2 = document.getElementById('refreshBluetoothDevicesBtn2');
        this.testBluetoothOutputBtn = document.getElementById('testBluetoothOutputBtn');
        this.testBluetoothOutputBtn2 = document.getElementById('testBluetoothOutputBtn2');
        this.pairBluetoothDeviceBtn = document.getElementById('pairBluetoothDeviceBtn');
        this.bluetoothAudioDelayMs = document.getElementById('bluetoothAudioDelayMs');
        this.bluetoothAudioDelayMs2 = document.getElementById('bluetoothAudioDelayMs2');
        this.dualOutputEnabled = document.getElementById('dualOutputEnabled');
        this.secondaryOutputRow = document.getElementById('secondaryOutputRow');
        this.secondaryDelaySection = document.getElementById('secondaryDelaySection');
        this.bluetoothKeepAlive = document.getElementById('bluetoothKeepAlive');
        this.autoReconnectBluetooth = document.getElementById('autoReconnectBluetooth');
        this.openBluetoothSystemBtn = document.getElementById('openBluetoothSystemBtn');
        this.openSoundSystemBtn = document.getElementById('openSoundSystemBtn');
        
        // Settings action buttons
        this.resetAllSettings = document.getElementById('resetAllSettings');
        this.exportSettings = document.getElementById('exportSettings');
        this.importSettings = document.getElementById('importSettings');
        this.saveSettings = document.getElementById('saveSettings');
        this.closeSettings = document.getElementById('closeSettings');        // Video info elements
        this.videoDuration = document.getElementById('videoDuration');
        this.videoResolution = document.getElementById('videoResolution');
        this.videoFormat = document.getElementById('videoFormat');
        this.videoSize = document.getElementById('videoSize');
        
        // State
        this.currentVideoPath = null;
        this.isDragging = false;
        this.isUserSeeking = false;
        this.currentYouTubeEmbed = null;
        this.currentYouTubeVideoId = null;
        this.isYouTubePlayerActive = false;
        this.youTubePlayer = null;
        this.youTubeAPIReady = false;
        this.bluetoothEnabled = false;
        this.bluetoothConnected = false;
        
        // Equalizer state
        this.audioContext = null;
        this.sourceNode = null;
        this.gainNode = null;
    this.delayNode = null;
    this.keepAliveOsc = null;
    this.keepAliveGain = null;
    this.keepAliveDest = null;
    this.keepAliveAudioEl = null;
        this.equalizerFilters = [];
        this.isEqualizerEnabled = true; // Enable equalizer by default
        this.currentPreset = null;
        this.pendingEqualizerSettings = null;
        this.equalizerPresets = {
            // Professional equalizer presets based on audio engineering standards
            flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            
            // Rock: Enhanced punch and presence
            rock: [4, 3, 1, -1, 0, 1, 3, 4, 3, 2],
            
            // Pop: Balanced with slight bass and treble boost
            pop: [2, 1, 0, 1, 1, 0, 1, 2, 3, 2],
            
            // Jazz: Enhanced midrange for instruments, smooth highs
            jazz: [1, 2, 1, 2, 2, 1, 0, 1, 2, 1],
            
            // Classical: Natural response with extended range
            classical: [2, 1, 0, 0, -1, -1, 0, 1, 2, 3],
            
            // Bass Boost: Strong low-end emphasis
            'bass-boost': [8, 6, 4, 2, 0, -1, -1, 0, 1, 2],
            
            // Vocal Boost: Enhanced presence and clarity for vocals
            'vocal-boost': [0, -1, -2, 1, 3, 4, 3, 2, 1, 0],
            
            // Electronic: Modern EDM/electronic music curve
            electronic: [5, 3, 0, -2, -1, 0, 2, 4, 5, 4],
            
            // Acoustic: Natural acoustic instrument enhancement
            acoustic: [3, 2, 1, 0, 0, 0, 1, 2, 2, 1],
            
            // Hip-Hop: Strong bass with crisp highs
            'hip-hop': [6, 4, 2, 0, -1, 0, 1, 2, 3, 3],
            
            // Podcast/Speech: Optimized for voice clarity
            speech: [0, 0, 1, 3, 4, 3, 2, 1, 0, -1]
        };
        this.equalizerFrequencies = [32, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
        
        // Recording state
        this.mediaRecorder = null;
        this.recordedChunks = [];
        this.isRecording = false;
        this.isSaving = false;
        this.recordIcon = document.getElementById('recordIcon');
        this.recordingIcon = document.getElementById('recordingIcon');
        
        // Settings state
        this.settingsEventListenersInitialized = false;
        
        // Video info state
        this.videoInfoVisible = false; // Start hidden by default
        
        // Playlist state
        this.playlist = [];
        this.currentPlaylistIndex = -1;
        this.isPlaylistCollapsed = false;
        
        this.initializeEventListeners();
        this.initializeElectronListeners();
        this.initializeBluetoothState();

        // Apply saved audio output device at startup (if supported)
        try {
            const s = this.getUserSettings ? this.getUserSettings() : null;
            if (s && s.audioOutputDeviceId && this.videoPlayer && typeof this.videoPlayer.setSinkId === 'function') {
                this.videoPlayer.setSinkId(s.audioOutputDeviceId === 'default' ? '' : s.audioOutputDeviceId).catch(() => {});
            }
        } catch (_) { /* noop */ }
        
        } catch (error) {
            console.error('VideoPlayerController initialization failed:', error);
            alert('Failed to initialize video player: ' + error.message);
            throw error;
        }
    }

    // Convert a Windows path to a proper file:/// URL
    toFileURL(p) {
        try {
            if (typeof p !== 'string') return p;
            if (p.startsWith('file://')) return p; // already URL
            
            // Replace backslashes and ensure leading slash before drive letter
            let fp = p.replace(/\\/g, '/');
            fp = fp.replace(/^([A-Za-z]):/, '/$1:');
            
            // Split path into components and encode each part separately
            // This properly handles special characters like #, %, @, !, & etc.
            const pathParts = fp.split('/');
            const encodedParts = pathParts.map((part, index) => {
                // Don't encode the drive letter part or empty parts
                if (part === '' || (index === 1 && part.match(/^[A-Za-z]:$/))) {
                    return part;
                }
                // Encode each path component to handle special characters
                return encodeURIComponent(part);
            });
            
            const encodedPath = encodedParts.join('/');
            const url = 'file://' + (encodedPath.startsWith('/') ? '' : '/') + encodedPath;
            return url;
        } catch (error) {
            console.error('Error converting path to file URL:', error);
            return p;
        }
    }

    initializeEventListeners() {
        // Playback controls with null checks
        if (this.playPauseBtn) this.playPauseBtn.addEventListener('click', () => this.togglePlayback());
        if (this.stopBtn) this.stopBtn.addEventListener('click', () => this.stopPlayback());
        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.playPrevious());
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.playNext());
        if (this.fullscreenBtn) this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        if (this.floatingCloseBtn) this.floatingCloseBtn.addEventListener('click', () => this.exitFullscreen());
        if (this.recordBtn) this.recordBtn.addEventListener('click', () => this.toggleRecording());
        if (this.trimBtn) this.trimBtn.addEventListener('click', () => this.openTrimModal());
        if (this.bluetoothBtn) this.bluetoothBtn.addEventListener('click', () => this.toggleBluetooth());
        if (this.equalizerBtn) this.equalizerBtn.addEventListener('click', () => this.openEqualizerModal());
        if (this.videoInfoToggleBtn) this.videoInfoToggleBtn.addEventListener('click', () => this.toggleVideoInfo());
        
        // Playlist controls with null checks
        if (this.togglePlaylistBtn) this.togglePlaylistBtn.addEventListener('click', () => this.togglePlaylist());
        if (this.mainTogglePlaylistBtn) this.mainTogglePlaylistBtn.addEventListener('click', () => this.togglePlaylist());
        if (this.youtubeSearchBtn) this.youtubeSearchBtn.addEventListener('click', () => this.openYoutubeSearch());
        if (this.instagramSearchBtn) this.instagramSearchBtn.addEventListener('click', () => this.openInstagramSearch());
        if (this.settingsBtn) this.settingsBtn.addEventListener('click', () => this.openSettingsModal('video'));
        if (this.clearPlaylistBtn) this.clearPlaylistBtn.addEventListener('click', () => this.clearPlaylist());
        
        // Settings modal controls
        if (this.closeSettingsBtn) {
            this.closeSettingsBtn.addEventListener('click', () => this.closeSettingsModal());
        }
        // Close on backdrop click
        if (this.settingsModal) {
            this.settingsModal.addEventListener('click', (e) => {
                if (e.target === this.settingsModal) this.closeSettingsModal();
            });
        }
        // ESC to close settings
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.settingsModal && this.settingsModal.style.display === 'flex') {
                    this.closeSettingsModal();
                }
                if (this.equalizerModal && this.equalizerModal.style.display === 'flex') {
                    this.closeEqualizerModalDialog();
                }
                if (this.youtubeModal && this.youtubeModal.style.display === 'flex') {
                    this.closeYoutubeSearch();
                }
                if (this.instagramModal && this.instagramModal.style.display === 'flex') {
                    this.closeInstagramModalDialog?.();
                }
            }
        });
        
        // Volume controls with null checks
        if (this.muteBtn) this.muteBtn.addEventListener('click', () => this.toggleMute());
        if (this.volumeSlider) this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // Progress controls with null checks
        if (this.progressSlider) {
            this.progressSlider.addEventListener('input', (e) => this.seek(e.target.value));
            this.progressSlider.addEventListener('mousedown', () => this.isUserSeeking = true);
            this.progressSlider.addEventListener('mouseup', () => this.isUserSeeking = false);
        }
        
        // Video events with null checks
        if (this.videoPlayer) {
            this.videoPlayer.addEventListener('loadedmetadata', () => this.onVideoLoaded());
            this.videoPlayer.addEventListener('timeupdate', () => this.onTimeUpdate());
            this.videoPlayer.addEventListener('ended', () => this.onVideoEnded());
            this.videoPlayer.addEventListener('play', () => this.onPlay());
            this.videoPlayer.addEventListener('pause', () => this.onPause());
            this.videoPlayer.addEventListener('error', (e) => this.onVideoError(e));
            
            // Disable native HTML5 video controls completely
            this.videoPlayer.controls = false;
            this.videoPlayer.removeAttribute('controls');
            
            // Add CSS class to ensure controls stay hidden
            this.videoPlayer.classList.add('no-native-controls');
        }
        
        // Drag and drop with null checks
        if (this.dropZone) {
            this.dropZone.addEventListener('dragover', (e) => this.onDragOver(e));
            this.dropZone.addEventListener('dragleave', (e) => this.onDragLeave(e));
            this.dropZone.addEventListener('drop', (e) => this.onDrop(e));
        }

        // Enable drag-and-drop on the video area when a video is showing
        if (this.videoContainer) {
            this.videoContainer.addEventListener('dragover', (e) => this.onVideoAreaDragOver(e));
            this.videoContainer.addEventListener('dragleave', (e) => this.onVideoAreaDragLeave(e));
            this.videoContainer.addEventListener('drop', (e) => this.onVideoAreaDrop(e));
        }

        // Electron: prevent default navigation when dropping files anywhere on window
        window.addEventListener('dragover', (e) => { e.preventDefault(); });
        window.addEventListener('drop', (e) => { e.preventDefault(); });
        
        // Playlist drag and drop with null checks
        if (this.playlistDropZone) {
            this.playlistDropZone.addEventListener('dragover', (e) => this.onPlaylistDragOver(e));
            this.playlistDropZone.addEventListener('dragleave', (e) => this.onPlaylistDragLeave(e));
            this.playlistDropZone.addEventListener('drop', (e) => this.onPlaylistDrop(e));
        }
        
        // YouTube modal event listeners with null checks
        if (this.closeYoutubeModal) this.closeYoutubeModal.addEventListener('click', () => this.closeYoutubeSearchModal());
        if (this.youtubeModal) {
            this.youtubeModal.addEventListener('click', (e) => {
                if (e.target === this.youtubeModal) this.closeYoutubeSearchModal();
            });
        }
        if (this.searchButton) this.searchButton.addEventListener('click', () => this.searchYoutube());
        if (this.youtubeSearchInput) {
            this.youtubeSearchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.searchYoutube();
            });
            
            // Support multiple keywords - removed auto-comma replacement to allow commas in search
            // Users can now search for terms like "rock, pop, indie music"
            this.youtubeSearchInput.addEventListener('input', (e) => {
                // Just normalize excessive spaces but preserve commas and other punctuation
                const value = e.target.value;
                if (value.includes('  ')) { // Only clean up multiple spaces
                    e.target.value = value.replace(/\s+/g, ' ');
                }
            });
        }
        
        // Instagram modal event listeners with null checks
        if (this.closeInstagramModalBtn) this.closeInstagramModalBtn.addEventListener('click', () => this.closeInstagramModal());
        if (this.instagramModal) {
            this.instagramModal.addEventListener('click', (e) => {
                if (e.target === this.instagramModal) this.closeInstagramModal();
            });
        }
        if (this.instagramDownloadButton) this.instagramDownloadButton.addEventListener('click', () => this.downloadInstagramContent());
        if (this.instagramUrlInput) {
            this.instagramUrlInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.downloadInstagramContent();
            });
        }
        
        // Trim modal event listeners with null checks
        if (this.closeTrimModal) this.closeTrimModal.addEventListener('click', () => this.closeTrimModalDialog());
        if (this.trimModal) {
            this.trimModal.addEventListener('click', (e) => {
                if (e.target === this.trimModal) this.closeTrimModalDialog();
            });
        }
        if (this.setCurrentStartBtn) this.setCurrentStartBtn.addEventListener('click', () => this.setCurrentTimeAsStart());
        if (this.setCurrentEndBtn) this.setCurrentEndBtn.addEventListener('click', () => this.setCurrentTimeAsEnd());
        if (this.previewTrimBtn) this.previewTrimBtn.addEventListener('click', () => this.previewTrim());
        if (this.executeTrimBtn) this.executeTrimBtn.addEventListener('click', () => this.executeTrim());
        if (this.cancelTrimBtn) this.cancelTrimBtn.addEventListener('click', () => this.closeTrimModalDialog());
        
        // Equalizer modal event listeners (all EQ controls will be set up when modal opens)
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.onKeyDown(e));
        
        // Fullscreen change
        document.addEventListener('fullscreenchange', () => this.onFullscreenChange());

        // Re-apply audio output device when devices change (e.g., Bluetooth connect/disconnect)
        if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
            navigator.mediaDevices.addEventListener('devicechange', () => {
                this.onDeviceChange();
                // Also check Bluetooth connections when devices change
                if (this.bluetoothEnabled) {
                    this.checkBluetoothConnections().then(() => this.updateBluetoothUI());
                }
            });
        }
        
        // Cleanup on page unload
        window.addEventListener('beforeunload', () => this.cleanupYouTubeEmbeds());
        window.addEventListener('unload', () => this.cleanupYouTubeEmbeds());

        // Safety: ensure Equalizer is hidden on startup to prevent accidental auto-open
        try {
            if (this.equalizerModal) this.equalizerModal.style.display = 'none';
        } catch {}
    }

    initializeElectronListeners() {
        if (window.electronAPI) {
            // Listen for video file selection from menu
            window.electronAPI.onVideoFileSelected((filePath) => {
                // Use Smart Import pipeline so remux/convert settings apply
                this.handleSmartImport([filePath], { autoplayFirst: true });
            });
            
            // Listen for playback toggle from menu
            window.electronAPI.onTogglePlayback(() => {
                this.togglePlayback();
            });
            
            // Listen for stop playback from menu
            window.electronAPI.onStopPlayback(() => {
                this.stopPlayback();
            });
        }
    }

    openSettingsModal(tab = 'video') {
        this.settingsModal.classList.remove('hidden');
        this.switchTab(tab);
        this.populateSettings();
        // Only set up event listeners once
        if (!this.settingsEventListenersInitialized) {
            this.setupSettingsEventListeners();
            this.settingsEventListenersInitialized = true;
        }
    }

    closeSettingsModal() {
        this.settingsModal.classList.add('hidden');
    }

    openBluetoothPanel() {
        // TODO: Implement separate Bluetooth panel functionality
        // For now, show a notification that this will be implemented later
        this.showNotification('Bluetooth panel will be implemented separately', 'info');
    }

    async toggleBluetooth() {
        try {
            if (this.bluetoothEnabled) {
                // Turn off Bluetooth
                await this.disableBluetooth();
            } else {
                // Turn on Bluetooth
                await this.enableBluetooth();
            }
        } catch (error) {
            console.error('Failed to toggle Bluetooth:', error);
            this.showNotification('Failed to toggle Bluetooth', 'error');
        }
    }

    async enableBluetooth() {
        try {
            // Check if Web Bluetooth is available
            if (!navigator.bluetooth) {
                this.showNotification('Bluetooth not supported in this environment', 'error');
                return;
            }

            // Check if Bluetooth is available
            const available = await navigator.bluetooth.getAvailability();
            if (!available) {
                this.showNotification('Bluetooth not available on this device', 'error');
                return;
            }

            this.bluetoothEnabled = true;
            await this.checkBluetoothConnections();
            this.updateBluetoothUI();
            this.showNotification('Bluetooth enabled', 'success');
        } catch (error) {
            console.error('Failed to enable Bluetooth:', error);
            this.showNotification('Failed to enable Bluetooth', 'error');
        }
    }

    async disableBluetooth() {
        try {
            this.bluetoothEnabled = false;
            this.bluetoothConnected = false;
            this.updateBluetoothUI();
            this.showNotification('Bluetooth disabled', 'info');
        } catch (error) {
            console.error('Failed to disable Bluetooth:', error);
            this.showNotification('Failed to disable Bluetooth', 'error');
        }
    }

    async checkBluetoothConnections() {
        if (!this.bluetoothEnabled) {
            this.bluetoothConnected = false;
            return;
        }

        try {
            // Check for connected Bluetooth audio devices
            const devices = await navigator.mediaDevices.enumerateDevices();
            const bluetoothDevices = devices.filter(device => 
                device.kind === 'audiooutput' && 
                device.label.toLowerCase().includes('bluetooth')
            );
            
            this.bluetoothConnected = bluetoothDevices.length > 0;
        } catch (error) {
            console.warn('Failed to check Bluetooth connections:', error);
            this.bluetoothConnected = false;
        }
    }

    async initializeBluetoothState() {
        try {
            // Check if Bluetooth is available
            if (navigator.bluetooth) {
                const available = await navigator.bluetooth.getAvailability();
                this.bluetoothEnabled = available;
                
                if (available) {
                    await this.checkBluetoothConnections();
                }
                
                // Listen for availability changes
                navigator.bluetooth.addEventListener('availabilitychanged', (e) => {
                    this.bluetoothEnabled = e.value;
                    if (!e.value) {
                        this.bluetoothConnected = false;
                    }
                    this.updateBluetoothUI();
                });
            } else {
                this.bluetoothEnabled = false;
                this.bluetoothConnected = false;
            }
            
            this.updateBluetoothUI();
        } catch (error) {
            console.warn('Failed to initialize Bluetooth state:', error);
            this.bluetoothEnabled = false;
            this.bluetoothConnected = false;
            this.updateBluetoothUI();
        }
    }

    updateBluetoothUI() {
        if (!this.bluetoothBtn || !this.bluetoothStatusIndicator) return;

        // Update button classes
        this.bluetoothBtn.classList.toggle('active', this.bluetoothEnabled);
        this.bluetoothBtn.classList.toggle('connected', this.bluetoothConnected);
        this.bluetoothBtn.classList.remove('disabled'); // Don't use disabled class to avoid CSS conflicts

        // Update icons - manage both CSS classes and inline styles like play/pause icons
        if (this.bluetoothIcon && this.bluetoothOffIcon) {
            if (this.bluetoothEnabled) {
                // Show Bluetooth enabled icon
                this.bluetoothIcon.classList.remove('hidden');
                this.bluetoothIcon.style.display = 'block';
                this.bluetoothOffIcon.classList.add('hidden');
                this.bluetoothOffIcon.style.display = 'none';
            } else {
                // Show Bluetooth disabled icon
                this.bluetoothIcon.classList.add('hidden');
                this.bluetoothIcon.style.display = 'none';
                this.bluetoothOffIcon.classList.remove('hidden');
                this.bluetoothOffIcon.style.display = 'block';
            }
        }

        // Update status indicator
        this.bluetoothStatusIndicator.className = 'bluetooth-status';
        if (!this.bluetoothEnabled) {
            this.bluetoothStatusIndicator.classList.add('disabled');
            this.bluetoothBtn.title = 'Enable Bluetooth';
        } else if (this.bluetoothConnected) {
            this.bluetoothStatusIndicator.classList.add('connected');
            this.bluetoothBtn.title = 'Bluetooth Connected - Click to disable';
        } else {
            this.bluetoothStatusIndicator.classList.add('disconnected');
            this.bluetoothBtn.title = 'Bluetooth Enabled - No devices connected';
        }
    }

    switchTab(tabName) {
        // Update tab buttons
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
            btn.setAttribute('aria-selected', btn.dataset.tab === tabName ? 'true' : 'false');
            btn.tabIndex = btn.dataset.tab === tabName ? 0 : -1;
        });

        // Update tab content
        const allTabs = document.querySelectorAll('.tab-content');
        allTabs.forEach(tab => {
            const isActive = tab.id === `${tabName}Tab`;
            tab.classList.toggle('active', isActive);
            tab.hidden = !isActive;
        });
    }

    populateSettings() {
        const settings = this.getUserSettings();
        
        // Video Settings
        if (this.defaultVideoQuality) this.defaultVideoQuality.value = settings.defaultVideoQuality || 'auto';
        if (this.enableHardwareDecoding) this.enableHardwareDecoding.checked = settings.enableHardwareDecoding || false;
        if (this.enableHDRProcessing) this.enableHDRProcessing.checked = settings.enableHDRProcessing !== false;
        if (this.videoScalingMode) this.videoScalingMode.value = settings.videoScalingMode || 'contain';
        if (this.videoBackgroundColor) this.videoBackgroundColor.value = settings.videoBackgroundColor || '#000000';
        if (this.enableVideoInfo) this.enableVideoInfo.checked = settings.enableVideoInfo || false;
        if (this.enableSubtitles) this.enableSubtitles.checked = settings.enableSubtitles || false;
        if (this.videoBrightness) this.videoBrightness.value = settings.videoBrightness || 0;
        if (this.videoContrast) this.videoContrast.value = settings.videoContrast || 0;
        if (this.videoSaturation) this.videoSaturation.value = settings.videoSaturation || 0;
        if (this.videoHue) this.videoHue.value = settings.videoHue || 0;
        if (this.enableSmartRemux) this.enableSmartRemux.checked = settings.enableSmartRemux !== false;
        if (this.remuxAudioCodec) this.remuxAudioCodec.value = settings.remuxAudioCodec || 'aac';
        if (this.remuxAudioBitrate) this.remuxAudioBitrate.value = settings.remuxAudioBitrate || '192k';
        if (this.remuxContainer) this.remuxContainer.value = settings.remuxContainer || '.mp4';
        if (this.enableSmartAudioConvert) this.enableSmartAudioConvert.checked = settings.enableSmartAudioConvert !== false;
        if (this.audioOutExt) this.audioOutExt.value = settings.audioOutExt || 'mp3';
        if (this.audioOutBitrate) this.audioOutBitrate.value = settings.audioOutBitrate || '192k';
        
        // Audio Settings
        if (this.masterVolume) this.masterVolume.value = settings.masterVolume || 100;
        if (this.enableVolumeBoost) this.enableVolumeBoost.checked = settings.enableVolumeBoost || false;
        if (this.enableNormalization) this.enableNormalization.checked = settings.enableNormalization || false;
        if (this.audioDelayMs) this.audioDelayMs.value = settings.audioDelayMs || 0;
        if (this.bassBoostSlider) this.bassBoostSlider.value = settings.bassBoost || 0;
        if (this.trebleBoostSlider) this.trebleBoostSlider.value = settings.trebleBoost || 0;
        if (this.enableSpatialAudio) this.enableSpatialAudio.checked = settings.enableSpatialAudio || false;
        
        // Bluetooth Settings
        if (this.bluetoothAudioDelayMs) this.bluetoothAudioDelayMs.value = settings.audioDelayMs || 0;
        if (this.bluetoothAudioDelayMs2) this.bluetoothAudioDelayMs2.value = settings.audioDelayMs2 || 0;
        if (this.bluetoothKeepAlive) this.bluetoothKeepAlive.checked = settings.keepBluetoothAlive || false;
        if (this.autoReconnectBluetooth) this.autoReconnectBluetooth.checked = settings.autoReconnectBluetooth || false;
        if (this.dualOutputEnabled) {
            this.dualOutputEnabled.checked = !!settings.dualOutputEnabled;
            if (this.secondaryOutputRow) this.secondaryOutputRow.style.display = settings.dualOutputEnabled ? 'flex' : 'none';
            if (this.secondaryDelaySection) this.secondaryDelaySection.style.display = settings.dualOutputEnabled ? 'block' : 'none';
        }
        
        // Populate device lists
        this.populateAudioDevices();
        this.updateBluetoothStatus();
        
        // Update range value displays
        this.updateRangeDisplays();
    }

    async populateAudioDevices() {
        const settings = this.getUserSettings();
        const selects = [this.audioOutputSelect, this.bluetoothAudioOutputSelect, this.bluetoothAudioOutputSelect2].filter(Boolean);
        
        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
                selects.forEach(select => {
                    select.innerHTML = '<option>Audio device listing not supported</option>';
                });
                return;
            }
            
            const devices = await navigator.mediaDevices.enumerateDevices();
            const outputs = devices.filter(d => d.kind === 'audiooutput');
            const isBluetoothName = (label = '') => {
                const s = label.toLowerCase();
                return (
                    s.includes('bluetooth') ||
                    s.startsWith('le-') ||
                    s.includes('airpods') ||
                    s.includes('linkbuds') ||
                    s.includes('galaxy buds') ||
                    s.includes('jabra') ||
                    s.includes('bose') ||
                    s.includes('soundcore') ||
                    s.includes('beats') ||
                    s.match(/\bwh-\d+/) ||
                    s.match(/\bwf-\d+/)
                );
            };
            
            if (outputs.length === 0) {
                selects.forEach(select => {
                    const isBt = select.id === 'bluetoothAudioOutputSelect' || select.id === 'bluetoothAudioOutputSelect2';
                    select.innerHTML = isBt ? '<option>No Bluetooth audio devices found</option>' : '<option>No audio outputs found</option>';
                });
            } else {
                selects.forEach((select, index) => {
                    select.innerHTML = '';
                    
                    // Add default option
                    const defaultOption = document.createElement('option');
                    defaultOption.value = index === 2 ? 'none' : 'default';
                    defaultOption.textContent = index === 2 ? 'No secondary device' : 'System Default';
                    select.appendChild(defaultOption);
                    
                    // Decide which list to use for this select
                    const isBt = select.id === 'bluetoothAudioOutputSelect' || select.id === 'bluetoothAudioOutputSelect2';
                    const deviceList = isBt ? outputs.filter(d => isBluetoothName(d.label)) : outputs;

                    // Add device options (filtered for BT selects)
                    deviceList.forEach(device => {
                        const option = document.createElement('option');
                        option.value = device.deviceId;
                        option.textContent = device.label || `Device ${device.deviceId.substring(0,6)}`;
                        select.appendChild(option);
                    });

                    // If BT select has no devices beyond default, show placeholder
                    if (isBt && select.options.length === 1) {
                        const empty = document.createElement('option');
                        empty.disabled = true;
                        empty.textContent = 'No Bluetooth audio devices found';
                        select.appendChild(empty);
                    }
                    
                    // Set current selection
                    if (index === 0) {
                        select.value = settings.audioOutputDeviceId || 'default';
                        if (!Array.from(select.options).some(o => o.value === select.value)) select.value = 'default';
                    } else if (index === 1) {
                        // Primary Bluetooth select
                        const desired = settings.audioOutputDeviceId || 'default';
                        select.value = Array.from(select.options).some(o => o.value === desired) ? desired : 'default';
                    } else if (index === 2) {
                        // Secondary Bluetooth select
                        const desired2 = settings.audioOutputDeviceId2 || 'none';
                        select.value = Array.from(select.options).some(o => o.value === desired2) ? desired2 : 'none';
                    }
                });
            }
        } catch (error) {
            console.warn('Failed to list audio devices:', error);
            selects.forEach(select => {
                select.innerHTML = '<option>Error loading devices</option>';
            });
        }
    }

    // Backward-compatible wrapper used by Bluetooth status logic
    async populateBluetoothAudioDevices() {
        return this.populateAudioDevices();
    }

    updateRangeDisplays() {
        // Update all range input value displays
        const ranges = [
            { input: this.videoBrightness, suffix: '%' },
            { input: this.videoContrast, suffix: '%' },
            { input: this.videoSaturation, suffix: '%' },
            { input: this.videoHue, suffix: '°' },
            { input: this.masterVolume, suffix: '%' },
            { input: this.bassBoostSlider, suffix: '' },
            { input: this.trebleBoostSlider, suffix: '' }
        ];
        
        ranges.forEach(({ input, suffix }) => {
            if (input) {
                const valueSpan = input.parentElement.querySelector('.range-value');
                if (valueSpan) {
                    valueSpan.textContent = input.value + suffix;
                }
            }
        });
    }

    updateBluetoothStatus() {
        // Check if we have any Bluetooth devices connected
        this.populateBluetoothAudioDevices().then(() => {
            const select = this.bluetoothAudioOutputSelect;
            const statusIcon = this.bluetoothStatusIcon;
            const statusText = this.bluetoothStatusText;
            
            if (!select || !statusIcon || !statusText) return;
            
            const hasBluetoothDevices = Array.from(select.options).some(option => 
                option.textContent.toLowerCase().includes('bluetooth') ||
                option.textContent.toLowerCase().includes('airpods') ||
                option.textContent.toLowerCase().includes('headphones')
            );
            
            if (hasBluetoothDevices) {
                statusIcon.className = 'status-icon connected';
                statusText.textContent = 'Bluetooth audio devices detected';
            } else {
                statusIcon.className = 'status-icon disconnected';
                statusText.textContent = 'No Bluetooth audio devices found';
            }
        });
    }

    setupBluetoothEventListeners() {
        // Close modal listeners
        if (this.closeBluetoothModal) {
            this.closeBluetoothModal.addEventListener('click', () => {
                this.bluetoothModal.style.display = 'none';
            });
        }
        
        if (this.closeBluetoothSettings) {
            this.closeBluetoothSettings.addEventListener('click', () => {
                this.bluetoothModal.style.display = 'none';
            });
        }
        
        // Click outside to close
        if (this.bluetoothModal) {
            this.bluetoothModal.addEventListener('click', (e) => {
                if (e.target === this.bluetoothModal) {
                    this.bluetoothModal.style.display = 'none';
                }
            });
        }
        
        // Refresh devices button
        if (this.refreshBluetoothDevicesBtn) {
            this.refreshBluetoothDevicesBtn.addEventListener('click', () => {
                this.populateBluetoothAudioDevices();
                this.updateBluetoothStatus();
            });
        }
        if (this.refreshBluetoothDevicesBtn2) {
            this.refreshBluetoothDevicesBtn2.addEventListener('click', () => {
                this.populateBluetoothAudioDevices();
                this.updateBluetoothStatus();
            });
        }
        
        // Test audio output button
        if (this.testBluetoothOutputBtn) {
            this.testBluetoothOutputBtn.addEventListener('click', async () => {
                try {
                    // Play a short beep via oscillator through the video element path
                    this.initializeAudioContext();
                    const ctx = this.audioContext;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    gain.gain.value = 0.05;
                    osc.type = 'sine';
                    osc.frequency.value = 880;
                    osc.connect(gain).connect(ctx.destination);
                    osc.start();
                    setTimeout(() => osc.stop(), 300);
                } catch (e) {
                    console.error('Test output failed:', e);
                    this.showNotification('Test audio failed', 'error');
                }
            });
        }
        if (this.testBluetoothOutputBtn2) {
            this.testBluetoothOutputBtn2.addEventListener('click', async () => {
                try {
                    this.initializeAudioContext();
                    const ctx = this.audioContext;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    gain.gain.value = 0.05;
                    osc.type = 'sine';
                    osc.frequency.value = 660;
                    osc.connect(gain).connect(ctx.destination);
                    osc.start();
                    setTimeout(() => osc.stop(), 300);
                } catch (e) {
                    console.error('Test output failed:', e);
                    this.showNotification('Test audio failed', 'error');
                }
            });
        }
        
        // Audio output device selection change
        if (this.bluetoothAudioOutputSelect) {
            this.bluetoothAudioOutputSelect.addEventListener('change', async (e) => {
                const deviceId = e.target.value;
                await this.setAudioOutputDevice(deviceId);
                
                // Save the setting
                const settings = this.getUserSettings();
                settings.audioOutputDeviceId = deviceId;
                this.saveUserSettings(settings);
                
                this.showNotification('Audio output device updated', 'success');
            });
        }
        if (this.bluetoothAudioOutputSelect2) {
            this.bluetoothAudioOutputSelect2.addEventListener('change', async (e) => {
                const deviceId2 = e.target.value;
                const settings = this.getUserSettings();
                settings.audioOutputDeviceId2 = deviceId2;
                this.saveUserSettings(settings);
                await this.applyDualOutputRouting();
            });
        }

        // Pair button (opens system Bluetooth page)
        if (this.pairBluetoothDeviceBtn) {
            this.pairBluetoothDeviceBtn.addEventListener('click', () => {
                window.electronAPI.openSystemSettings('bluetooth');
            });
        }
        
        // System settings buttons
        if (this.openBluetoothSystemBtn) {
            this.openBluetoothSystemBtn.addEventListener('click', () => {
                window.electronAPI.openSystemSettings('bluetooth');
            });
        }
        
        if (this.openSoundSystemBtn) {
            this.openSoundSystemBtn.addEventListener('click', () => {
                window.electronAPI.openSystemSettings('sound');
            });
        }
        
        // Dual output toggle visibility and apply
        if (this.dualOutputEnabled) {
            this.dualOutputEnabled.addEventListener('change', async () => {
                const checked = this.dualOutputEnabled.checked;
                if (this.secondaryOutputRow) this.secondaryOutputRow.style.display = checked ? 'flex' : 'none';
                if (this.secondaryDelaySection) this.secondaryDelaySection.style.display = checked ? 'block' : 'none';
                const s = this.getUserSettings();
                s.dualOutputEnabled = checked;
                this.saveUserSettings(s);
                await this.applyDualOutputRouting();
            });
        }
        
        // Save settings button
        if (this.saveBluetoothSettings) {
            this.saveBluetoothSettings.addEventListener('click', () => {
                this.saveBluetoothModalSettings();
            });
        }
        
        // Escape key to close
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && this.bluetoothModal.style.display === 'flex') {
                this.bluetoothModal.style.display = 'none';
                document.removeEventListener('keydown', handleKeyDown);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
    }

    saveBluetoothModalSettings() {
        try {
            const settings = this.getUserSettings();
            
            // Update settings from modal inputs
            if (this.bluetoothAudioOutputSelect) {
                settings.audioOutputDeviceId = this.bluetoothAudioOutputSelect.value;
            }
            
            if (this.bluetoothAudioDelayMs) {
                const delayValue = parseInt(this.bluetoothAudioDelayMs.value, 10) || 0;
                settings.audioDelayMs = Math.max(0, Math.min(5000, delayValue));
            }
            if (this.bluetoothAudioDelayMs2) {
                const delayValue2 = parseInt(this.bluetoothAudioDelayMs2.value, 10) || 0;
                settings.audioDelayMs2 = Math.max(0, Math.min(5000, delayValue2));
            }
            
            if (this.bluetoothKeepAlive) {
                settings.keepBluetoothAlive = this.bluetoothKeepAlive.checked;
            }

            if (this.dualOutputEnabled) {
                settings.dualOutputEnabled = !!this.dualOutputEnabled.checked;
                settings.audioOutputDeviceId2 = (this.bluetoothAudioOutputSelect2 && this.bluetoothAudioOutputSelect2.value) || 'none';
            }
            
            // Save settings
            this.saveUserSettings(settings);
            
            // Apply settings immediately
            if (settings.audioOutputDeviceId) {
                this.setAudioOutputDevice(settings.audioOutputDeviceId);
            }
            
            this.updateAudioDelay(settings.audioDelayMs);

            // Apply dual output routing
            this.applyDualOutputRouting();
            
            // Handle keep-alive state if paused
            if (this.videoPlayer.paused) {
                if (settings.keepBluetoothAlive) {
                    this.startKeepAliveTone();
                } else {
                    this.stopKeepAliveTone();
                }
            }
            
            this.showNotification('Bluetooth settings saved', 'success');
            this.bluetoothModal.style.display = 'none';
            
        } catch (error) {
            console.error('Error saving Bluetooth settings:', error);
            this.showNotification('Failed to save settings', 'error');
        }
    }

    async applyDualOutputRouting() {
        try {
            const s = this.getUserSettings();
            const enabled = !!s.dualOutputEnabled && s.audioOutputDeviceId2 && s.audioOutputDeviceId2 !== 'none';
            if (!enabled) {
                // Stop secondary output if any
                if (this.secondaryAudioEl) {
                    try { this.secondaryAudioEl.pause(); } catch {}
                    try { this.secondaryAudioEl.srcObject = null; } catch {}
                    try { this.secondaryAudioEl.remove(); } catch {}
                }
                this.secondaryAudioEl = null;
                this.secondaryDest = null;
                return;
            }

            this.initializeAudioContext();
            if (!this.audioContext) return;

            // Create a MediaStream from the main graph using a splitter
            if (!this.splitterNode) this.splitterNode = this.audioContext.createChannelSplitter(2);
            if (!this.mergerNode) this.mergerNode = this.audioContext.createChannelMerger(2);

            // Ensure graph: gain/delay -> destination AND -> secondary dest
            // We'll tap right before destination
            // Disconnect to rebuild safely
            this.rebuildAudioGraph();

            // Create secondary destination
            const dest2 = this.audioContext.createMediaStreamDestination();
            this.secondaryDest = dest2;

            // Create hidden audio element to own secondary sink
            if (!this.secondaryAudioEl) {
                const a2 = document.createElement('audio');
                a2.style.display = 'none';
                document.body.appendChild(a2);
                this.secondaryAudioEl = a2;
            }
            this.secondaryAudioEl.srcObject = dest2.stream;

            // Route graph to both: main destination already connected by rebuildAudioGraph()
            // Add a tee from the last node (delayNode if exists, otherwise gainNode)
            const tapNode = this.delayNode || this.gainNode;
            if (tapNode) {
                try { tapNode.connect(dest2); } catch {}
            }

            // Apply sinkId to secondary element
            if (typeof this.secondaryAudioEl.setSinkId === 'function') {
                await this.secondaryAudioEl.setSinkId(s.audioOutputDeviceId2 === 'default' ? '' : s.audioOutputDeviceId2).catch(() => {});
            }
            // Apply optional secondary delay by scheduling playback offset using tiny ScriptProcessor fallback
            // Simpler approach: adjust main delay to average and secondary via element playbackRate is not adequate.
            // We'll approximate by adding an extra DelayNode in the tap path when needed.
            if (this.secondaryDelayNode) { try { this.secondaryDelayNode.disconnect(); } catch {} }
            if ((s.audioDelayMs2 || 0) > 0 && this.audioContext) {
                const d2 = this.audioContext.createDelay(5.0);
                d2.delayTime.value = Math.max(0, Math.min(5, (s.audioDelayMs2||0)/1000));
                // tapNode -> d2 -> dest2
                if (tapNode) { try { tapNode.disconnect(dest2); } catch {} }
                try { tapNode.connect(d2).connect(dest2); } catch {}
                this.secondaryDelayNode = d2;
            } else {
                this.secondaryDelayNode = null;
            }

            try { await this.secondaryAudioEl.play(); } catch {}
            this.showNotification('Dual output routing applied', 'success');
        } catch (e) {
            console.warn('Dual output routing failed:', e);
            this.showNotification('Dual output failed to apply', 'error');
        }
    }

    getUserSettings() {
        try {
            const raw = localStorage.getItem('kymera_settings');
            const parsed = raw ? JSON.parse(raw) : {};
            return {
                // Smart Import Settings
                enableSmartRemux: parsed.enableSmartRemux ?? true,
                remuxAudioCodec: parsed.remuxAudioCodec || 'aac',
                remuxAudioBitrate: parsed.remuxAudioBitrate || '192k',
                remuxContainer: parsed.remuxContainer || '.mp4',
                enableSmartAudioConvert: parsed.enableSmartAudioConvert ?? true,
                audioOutExt: parsed.audioOutExt || 'mp3',
                audioOutBitrate: parsed.audioOutBitrate || '192k',
                
                // Audio Settings
                audioOutputDeviceId: parsed.audioOutputDeviceId || 'default',
                audioOutputDeviceId2: parsed.audioOutputDeviceId2 || 'none',
                audioDelayMs: Number.isFinite(parsed.audioDelayMs) ? parsed.audioDelayMs : 0,
                audioDelayMs2: Number.isFinite(parsed.audioDelayMs2) ? parsed.audioDelayMs2 : 0,
                dualOutputEnabled: !!parsed.dualOutputEnabled,
                keepBluetoothAlive: !!parsed.keepBluetoothAlive,
                autoReconnectBluetooth: !!parsed.autoReconnectBluetooth,
                masterVolume: Number.isFinite(parsed.masterVolume) ? parsed.masterVolume : 100,
                enableVolumeBoost: !!parsed.enableVolumeBoost,
                enableNormalization: !!parsed.enableNormalization,
                bassBoost: Number.isFinite(parsed.bassBoost) ? parsed.bassBoost : 0,
                trebleBoost: Number.isFinite(parsed.trebleBoost) ? parsed.trebleBoost : 0,
                enableSpatialAudio: !!parsed.enableSpatialAudio,
                
                // Video Settings
                defaultVideoQuality: parsed.defaultVideoQuality || 'auto',
                enableHardwareDecoding: !!parsed.enableHardwareDecoding,
                enableHDRProcessing: parsed.enableHDRProcessing !== false,
                videoScalingMode: parsed.videoScalingMode || 'contain',
                videoBackgroundColor: parsed.videoBackgroundColor || '#000000',
                enableVideoInfo: !!parsed.enableVideoInfo,
                enableSubtitles: !!parsed.enableSubtitles,
                videoBrightness: Number.isFinite(parsed.videoBrightness) ? parsed.videoBrightness : 0,
                videoContrast: Number.isFinite(parsed.videoContrast) ? parsed.videoContrast : 0,
                videoSaturation: Number.isFinite(parsed.videoSaturation) ? parsed.videoSaturation : 0,
                videoHue: Number.isFinite(parsed.videoHue) ? parsed.videoHue : 0
            };
        } catch {
            return {
                // Smart Import Settings
                enableSmartRemux: true,
                remuxAudioCodec: 'aac',
                remuxAudioBitrate: '192k',
                remuxContainer: '.mp4',
                enableSmartAudioConvert: true,
                audioOutExt: 'mp3',
                audioOutBitrate: '192k',
                
                // Audio Settings
                audioOutputDeviceId: 'default',
                audioOutputDeviceId2: 'none',
                audioDelayMs: 0,
                audioDelayMs2: 0,
                dualOutputEnabled: false,
                keepBluetoothAlive: false,
                autoReconnectBluetooth: false,
                masterVolume: 100,
                enableVolumeBoost: false,
                enableNormalization: false,
                bassBoost: 0,
                trebleBoost: 0,
                enableSpatialAudio: false,
                
                // Video Settings
                defaultVideoQuality: 'auto',
                enableHardwareDecoding: false,
                enableHDRProcessing: true,
                videoScalingMode: 'contain',
                videoBackgroundColor: '#000000',
                enableVideoInfo: false,
                enableSubtitles: false,
                videoBrightness: 0,
                videoContrast: 0,
                videoSaturation: 0,
                videoHue: 0
            };
        }
    }

    saveUserSettings(settings) {
        try {
            // Merge with existing settings
            const current = this.getUserSettings();
            const merged = { ...current, ...settings };
            localStorage.setItem('kymera_settings', JSON.stringify(merged));
            
            // Apply settings immediately if relevant
            if (settings.hasOwnProperty('audioOutputDeviceId') || 
                settings.hasOwnProperty('audioOutputDeviceId2') ||
                settings.hasOwnProperty('dualOutputEnabled')) {
                this.applyAudioDeviceSettings();
            }
            
            if (settings.hasOwnProperty('audioDelayMs') || settings.hasOwnProperty('audioDelayMs2')) {
                this.applyAudioDelaySettings();
            }
            
            if (settings.hasOwnProperty('masterVolume')) {
                this.applyVolumeSettings();
            }
            
            if (settings.hasOwnProperty('videoBrightness') || 
                settings.hasOwnProperty('videoContrast') ||
                settings.hasOwnProperty('videoSaturation') ||
                settings.hasOwnProperty('videoHue')) {
                this.applyVideoFilters();
            }
            
        } catch (e) {
            console.warn('Failed to save settings:', e);
        }
    }

    applyVolumeSettings() {
        const settings = this.getUserSettings();
        const volume = settings.masterVolume / 100;
        
        if (this.videoPlayer) {
            this.videoPlayer.volume = volume;
        }
        
        // Update volume display if it exists
    const volumeSlider = document.getElementById('volumeSlider');
        if (volumeSlider) {
            volumeSlider.value = settings.masterVolume;
        }
    }

    applyVideoFilters() {
        const settings = this.getUserSettings();
        const video = this.videoPlayer;
        
        if (!video) return;
        
        const brightness = 100 + settings.videoBrightness;
        const contrast = 100 + settings.videoContrast;
        const saturation = 100 + settings.videoSaturation;
        const hue = settings.videoHue;
        
        const filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) hue-rotate(${hue}deg)`;
        video.style.filter = filter;
    }

    // Attempt to route audio to a specific output
    async setAudioOutputDevice(deviceId) {
        try {
            const el = this.videoPlayer;
            if (!el || typeof el.setSinkId !== 'function') {
                this.showNotification('Audio output selection not supported on this platform', 'error');
                return false;
            }
            await el.setSinkId(deviceId === 'default' ? '' : deviceId);
            // Apply to keep-alive element too, if present
            if (this.keepAliveAudioEl && typeof this.keepAliveAudioEl.setSinkId === 'function') {
                try { await this.keepAliveAudioEl.setSinkId(deviceId === 'default' ? '' : deviceId); } catch {}
            }
            this.showNotification('Audio output changed', 'success');
            return true;
        } catch (e) {
            console.error('setSinkId failed:', e);
            this.showNotification('Failed to change audio output. Use Windows Sound settings.', 'error');
            return false;
        }
    }

    async onDeviceChange() {
        try {
            const s = this.getUserSettings();
            if (s && s.audioOutputDeviceId) {
                await this.setAudioOutputDevice(s.audioOutputDeviceId);
                this.setStatus('Audio devices changed: re-applied output selection');
            }
        } catch (e) {
            console.warn('onDeviceChange failed:', e);
        }
    }

    // YouTube Search Methods
    openYoutubeSearch() {
        this.youtubeModal.style.display = 'flex';
        this.youtubeModal.classList.remove('hidden');
        this.youtubeSearchInput.focus();
    }

    closeYoutubeSearchModal() {
        this.youtubeModal.style.display = 'none';
        this.youtubeModal.classList.add('hidden');
        this.youtubeSearchInput.value = '';
        this.searchResults.innerHTML = '<div class="no-results">Enter keywords or paste a YouTube URL</div>';
    }

    async searchYoutube() {
        const query = this.youtubeSearchInput.value.trim();
        if (!query) {
            this.setStatus('Please enter search keywords or YouTube URL');
            this.searchResults.innerHTML = '<div class="no-results">💡 Try searching with multiple keywords like "music video artist" for better results</div>';
            return;
        }

        // Validate minimum query length for better results
        if (query.length < 2) {
            this.setStatus('Please enter at least 2 characters');
            this.searchResults.innerHTML = '<div class="no-results">Search query too short</div>';
            return;
        }

        this.searchButton.disabled = true;
        this.searchButton.textContent = 'Searching...';
        
        // Show helpful loading message based on query type
        const isMultipleKeywords = query.split(' ').length > 1;
        const loadingMessage = isMultipleKeywords 
            ? `<div class="loading-spinner"><div class="spinner"></div>Searching for: "${query}"...</div>`
            : '<div class="loading-spinner"><div class="spinner"></div>Processing...</div>';
        this.searchResults.innerHTML = loadingMessage;

        try {
            // Check if input is a YouTube URL
            if (this.isYouTubeURL(query)) {
                console.log('Detected YouTube URL, processing directly');
                await this.handleYouTubeURL(query);
            } else {
                // Handle as search keywords (enhanced support for multiple keywords)
                console.log(`Searching YouTube with keywords: "${query}"`);
                this.setStatus(`Searching for: ${query}`);
                
                const searchResults = await window.electronAPI.searchYoutube(query);
                
                if (searchResults && searchResults.length > 0) {
                    console.log(`Found ${searchResults.length} results for "${query}"`);
                    this.displaySearchResults(searchResults);
                    this.setStatus(`Found ${searchResults.length} videos for "${query}"`);
                } else {
                    console.log(`No results found for "${query}"`);
                    this.searchResults.innerHTML = `
                        <div class="no-results">
                            No videos found for "${query}"<br>
                            <small>💡 Try different keywords or check spelling</small>
                        </div>`;
                    this.setStatus('No videos found - try different keywords');
                }
            }
        } catch (error) {
            console.error('YouTube search/URL error:', error);
            
            // Enhanced error handling with helpful tips
            let errorMessage = 'Search failed. Please try again.';
            const errorStr = error.message || error.toString();
            
            if (errorStr.includes('network') || errorStr.includes('connection')) {
                errorMessage = 'Network error - check your internet connection';
            } else if (errorStr.includes('timeout')) {
                errorMessage = 'Search timed out - please try again';
            } else if (errorStr.includes('rate limit')) {
                errorMessage = 'Too many requests - please wait a moment';
            } else if (errorStr.includes('blocked')) {
                errorMessage = 'Search temporarily blocked - try again later';
            }
            
            this.searchResults.innerHTML = `
                <div class="no-results">
                    ${errorMessage}<br>
                    <small>💡 Multiple keywords like "artist song name" often work better</small>
                </div>`;
            this.setStatus('YouTube search failed');
        } finally {
            this.searchButton.disabled = false;
            this.searchButton.textContent = 'Search';
        }
    }

    isYouTubeURL(input) {
        // Support various YouTube URL formats
        const youtubePatterns = [
            /^https?:\/\/(www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/,
            /^https?:\/\/(www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]+)/,
            /^https?:\/\/youtu\.be\/([a-zA-Z0-9_-]+)/,
            /^https?:\/\/(www\.)?youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/,
            /^([a-zA-Z0-9_-]{11})$/ // Just video ID
        ];
        
        return youtubePatterns.some(pattern => pattern.test(input.trim()));
    }

    extractVideoId(url) {
        const patterns = [
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
            /^([a-zA-Z0-9_-]{11})$/ // Just video ID
        ];
        
        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match) return match[1];
        }
        return null;
    }

    async handleYouTubeURL(url) {
        const videoId = this.extractVideoId(url);
        if (!videoId) {
            this.searchResults.innerHTML = '<div class="no-results">Invalid YouTube URL format</div>';
            return;
        }

        try {
            // Get video info from the backend
            const videoInfo = await window.electronAPI.getYoutubeVideoInfo(videoId);
            
            if (videoInfo) {
                // Display single video result with same Play/Download buttons
                this.displaySearchResults([{
                    id: videoId,
                    title: videoInfo.title || 'YouTube Video',
                    channel: videoInfo.channel || 'Unknown Channel',
                    duration: videoInfo.duration || '--:--',
                    thumbnail: videoInfo.thumbnail || `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                    url: url
                }]);
            } else {
                // Fallback: create basic video info if backend doesn't support getYoutubeVideoInfo
                this.displaySearchResults([{
                    id: videoId,
                    title: 'YouTube Video',
                    channel: 'Unknown Channel',
                    duration: '--:--',
                    thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                    url: url
                }]);
            }
        } catch (error) {
            console.error('Error getting video info:', error);
            // Still show the video even if we can't get info
            this.displaySearchResults([{
                id: videoId,
                title: 'YouTube Video',
                channel: 'Unknown Channel',
                duration: '--:--',
                thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                url: url
            }]);
        }
    }

    displaySearchResults(results) {
        if (!results || results.length === 0) {
            this.searchResults.innerHTML = '<div class="no-results">No videos found</div>';
            return;
        }

        const resultsHTML = results.map(video => `
            <div class="video-item" data-video-id="${video.id}">
                <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail" />
                <div class="video-info-content">
                    <div class="video-title">${video.title}</div>
                    <div class="video-channel">${video.channel}</div>
                    <div class="video-duration">${video.duration}</div>
                </div>
                <div class="video-actions">
                    <button class="action-btn play-btn" onclick="videoPlayer.playYoutubeVideo('${video.id}', '${video.url}')">Play</button>
                    <button class="action-btn download-btn" onclick="videoPlayer.downloadYoutubeVideo('${video.id}', '${video.title}')">Download</button>
                </div>
            </div>
        `).join('');

        this.searchResults.innerHTML = resultsHTML;
    }

    async playYoutubeVideo(videoId, videoUrl) {
        try {
            this.setStatus('Loading YouTube video...');
            this.closeYoutubeSearchModal();
            
            console.log('Attempting to play YouTube video:', videoId);
            
            // First try to get streamable URL from backend
            const streamUrl = await window.electronAPI.getYoutubeStreamUrl(videoId);
            
            if (streamUrl) {
                // Direct stream URL found - use native video player
                console.log('Using direct stream URL for playback');
                await this.loadVideo(streamUrl);
                this.setStatus('YouTube video loaded successfully');
            } else {
                // No direct stream URL available - provide user options
                console.log('No direct stream URL available');
                this.setStatus('Direct streaming not available for this video');
                
                // Show user-friendly options modal
                const choice = await this.showYouTubeOptionsModal(videoId, videoUrl);
                
                if (choice === 'download') {
                    this.downloadYoutubeVideo(videoId, 'YouTube Video');
                } else if (choice === 'external') {
                    window.open(videoUrl, '_blank');
                } else {
                    // User cancelled or chose to try embed anyway
                    await this.loadYouTubeEmbed(videoId);
                }
            }
        } catch (error) {
            console.error('Error playing YouTube video:', error);
            this.setStatus(`Failed to play YouTube video: ${error.message}`);
            
            // Enhanced error messaging with helpful tips
            let userMessage = `Could not play video: ${error.message}`;
            let tips = [];
            
            const errorLower = error.message.toLowerCase();
            
            if (errorLower.includes('unavailable') || errorLower.includes('not found')) {
                tips.push('• Video may be private, deleted, or region-restricted');
                tips.push('• Try searching for a different video');
            } else if (errorLower.includes('age-restricted') || errorLower.includes('sign in')) {
                tips.push('• Video is age-restricted and requires sign-in');
                tips.push('• Try downloading the video instead');
            } else if (errorLower.includes('embed') || errorLower.includes('blocked')) {
                tips.push('• Video owner has disabled embedding');
                tips.push('• Try downloading the video or watch on YouTube directly');
            } else if (errorLower.includes('network') || errorLower.includes('timeout')) {
                tips.push('• Check your internet connection');
                tips.push('• Try again in a few moments');
            } else {
                tips.push('• Try downloading the video instead of streaming');
                tips.push('• Some videos may require viewing on YouTube directly');
            }
            
            if (tips.length > 0) {
                userMessage += '\n\nTroubleshooting:\n' + tips.join('\n');
            }
            
            this.showNotification(userMessage, 'error');
        }
    }

    async showYouTubeOptionsModal(videoId, videoUrl) {
        return new Promise((resolve) => {
            // Create and show options modal
            const modal = document.createElement('div');
            modal.className = 'modal youtube-options-modal';
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
            `;
            
            modal.innerHTML = `
                <div class="modal-content" style="background: #2a2a2a; padding: 30px; border-radius: 12px; max-width: 500px; text-align: center;">
                    <h3 style="color: #fff; margin-bottom: 20px;">Video Playback Options</h3>
                    <p style="color: #ccc; margin-bottom: 30px;">This video cannot be streamed directly. Choose an option:</p>
                    <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                        <button id="download-option" class="btn btn-primary" style="padding: 12px 24px; background: #007bff; color: white; border: none; border-radius: 8px; cursor: pointer;">
                            📥 Download Video
                        </button>
                        <button id="external-option" class="btn btn-secondary" style="padding: 12px 24px; background: #6c757d; color: white; border: none; border-radius: 8px; cursor: pointer;">
                            🌐 Open in Browser
                        </button>
                        <button id="embed-option" class="btn btn-warning" style="padding: 12px 24px; background: #ffc107; color: #000; border: none; border-radius: 8px; cursor: pointer;">
                            📺 Try Embed (May Fail)
                        </button>
                        <button id="cancel-option" class="btn btn-outline" style="padding: 12px 24px; background: transparent; color: #ccc; border: 1px solid #ccc; border-radius: 8px; cursor: pointer;">
                            ✖️ Cancel
                        </button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Add event listeners
            modal.querySelector('#download-option').onclick = () => {
                document.body.removeChild(modal);
                resolve('download');
            };
            
            modal.querySelector('#external-option').onclick = () => {
                document.body.removeChild(modal);
                resolve('external');
            };
            
            modal.querySelector('#embed-option').onclick = () => {
                document.body.removeChild(modal);
                resolve('embed');
            };
            
            modal.querySelector('#cancel-option').onclick = () => {
                document.body.removeChild(modal);
                resolve('cancel');
            };
            
            // Close on backdrop click
            modal.onclick = (e) => {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                    resolve('cancel');
                }
            };
            
            // Close on escape
            const escapeHandler = (e) => {
                if (e.key === 'Escape') {
                    document.removeEventListener('keydown', escapeHandler);
                    if (document.body.contains(modal)) {
                        document.body.removeChild(modal);
                        resolve('cancel');
                    }
                }
            };
            document.addEventListener('keydown', escapeHandler);
        });
    }

    showVideoPlayer() {
        // Hide drop zone and show video UI elements
        if (this.dropZone) this.dropZone.style.display = 'none';
        // Only show video info if videoInfoVisible is true
        if (this.videoInfo) {
            this.videoInfo.style.display = this.videoInfoVisible ? 'block' : 'none';
        }
        if (this.video) this.video.style.display = 'block';
    }

    toggleVideoInfo() {
        this.videoInfoVisible = !this.videoInfoVisible;
        
        // Update the video info display
        if (this.videoInfo) {
            this.videoInfo.style.display = this.videoInfoVisible ? 'block' : 'none';
        }
        
        // Update button appearance to show active state
        if (this.videoInfoToggleBtn) {
            this.videoInfoToggleBtn.classList.toggle('active', this.videoInfoVisible);
        }
    }

    showDropZone() {
        // Show drop zone and hide video UI elements
        if (this.dropZone) this.dropZone.style.display = 'flex';
        if (this.videoInfo) this.videoInfo.style.display = 'none';
        if (this.video) this.video.style.display = 'none';
        
        // Clean up any YouTube embed
        this.cleanupYouTubeEmbeds();
    }

    cleanupYouTubeEmbeds() {
        // Stop progress updates
        this.stopYouTubeProgressUpdates();
        
        // Clean up YouTube player reference
        this.youTubePlayer = null;
        this.isYouTubePlayerActive = false;
        this.currentYouTubeVideoId = null;
        
        // Remove all iframe elements from video container
        const videoContainer = this.video.parentElement;
        const iframes = videoContainer.querySelectorAll('iframe');
        
        // Stop each iframe by setting src to about:blank first (stops playback)
        iframes.forEach(iframe => {
            iframe.src = 'about:blank';
            setTimeout(() => iframe.remove(), 100); // Small delay to ensure stopping
        });
        
        // Remove YouTube control blocker overlay
        const overlay = videoContainer.querySelector('#youtube-control-blocker');
        if (overlay) {
            overlay.remove();
        }
        const bottomMask = videoContainer.querySelector('#youtube-bottom-mask');
        if (bottomMask) {
            bottomMask.remove();
        }
        const topMask = videoContainer.querySelector('#youtube-top-mask');
        if (topMask) {
            topMask.remove();
        }
        
        // Reset references
    this.currentYouTubeEmbed = null;
    this.currentYouTubeOverlay = null;
    this.currentYouTubeBottomMask = null;
    this.currentYouTubeTopMask = null;
        
        // Show the original video element but keep controls disabled
        this.video.style.display = 'block';
        // Keep controls disabled - we use custom controls only
        this.video.controls = false; 
        this.video.removeAttribute('controls'); // Ensure no controls attribute
        
        // Remove YouTube active class from container
        if (videoContainer) {
            videoContainer.classList.remove('youtube-active');
        }
    }

    initializeYouTubeAPI() {
        // Load YouTube IFrame API if not already loaded
        if (!window.YT) {
            const script = document.createElement('script');
            script.src = 'https://www.youtube.com/iframe_api';
            document.head.appendChild(script);
            
            // Set up global callback
            window.onYouTubeIframeAPIReady = () => {
                this.youTubeAPIReady = true;
                this.createYouTubePlayer();
            };
        } else if (window.YT && window.YT.Player) {
            this.youTubeAPIReady = true;
            this.createYouTubePlayer();
        }
    }

    createYouTubePlayer() {
        if (!this.youTubeAPIReady || !this.currentYouTubeVideoId) return;
        
        try {
            this.youTubePlayer = new YT.Player('youtube-player', {
                videoId: this.currentYouTubeVideoId,
                playerVars: {
                    autoplay: 1,
                    controls: 0,        // Disable all controls
                    rel: 0,            // Don't show related videos
                    modestbranding: 1, // Remove YouTube logo
                    enablejsapi: 1,    // Enable JavaScript API
                    disablekb: 1,      // Disable keyboard controls
                    fs: 0,             // Disable fullscreen button
                    iv_load_policy: 3, // Hide video annotations
                    showinfo: 0,       // Hide video info
                    playsinline: 1     // Play inline on mobile
                },
                events: {
                    onReady: (event) => this.onYouTubePlayerReady(event),
                    onStateChange: (event) => this.onYouTubePlayerStateChange(event)
                }
            });
        } catch (error) {
            console.error('YouTube Player creation failed:', error);
        }
    }

    onYouTubePlayerReady(event) {
        // Start updating progress
        this.startYouTubeProgressUpdates();
    }

    onYouTubePlayerStateChange(event) {
        switch (event.data) {
            case YT.PlayerState.PLAYING:
                this.isPlaying = true;
                this.updatePlayPauseButton(true);
                this.setStatus('Playing YouTube video');
                break;
            case YT.PlayerState.PAUSED:
                this.isPlaying = false;
                this.updatePlayPauseButton(false);
                this.setStatus('Paused');
                break;
            case YT.PlayerState.ENDED:
                this.isPlaying = false;
                this.updatePlayPauseButton(false);
                this.onVideoEnded();
                break;
            case YT.PlayerState.BUFFERING:
                this.setStatus('Buffering...');
                break;
        }
    }

    startYouTubeProgressUpdates() {
        if (this.youTubeProgressInterval) {
            clearInterval(this.youTubeProgressInterval);
        }
        
        this.youTubeProgressInterval = setInterval(() => {
            if (this.youTubePlayer && this.isYouTubePlayerActive && !this.isUserSeeking) {
                try {
                    const currentTime = this.youTubePlayer.getCurrentTime();
                    const duration = this.youTubePlayer.getDuration();
                    
                    if (duration > 0) {
                        // Update progress slider
                        this.progressSlider.value = (currentTime / duration) * 100;
                        
                        // Update time displays
                        this.currentTime.textContent = this.formatTime(currentTime);
                        this.totalTime.textContent = this.formatTime(duration);
                    }
                } catch (error) {
                    console.error('YouTube progress update error:', error);
                }
            }
        }, 1000);
    }

    stopYouTubeProgressUpdates() {
        if (this.youTubeProgressInterval) {
            clearInterval(this.youTubeProgressInterval);
            this.youTubeProgressInterval = null;
        }
    }

    async loadYouTubeEmbed(videoId) {
        try {
            // Clean up any existing YouTube embeds first
            this.cleanupYouTubeEmbeds();
            
            // Create YouTube embed URL with all controls disabled
            const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&rel=0&modestbranding=1&enablejsapi=1&disablekb=1&fs=0&iv_load_policy=3&showinfo=0&playsinline=1&cc_load_policy=0&hl=en&widget_referrer=${encodeURIComponent(window.location.origin)}&origin=${encodeURIComponent(window.location.origin)}`;
            
            // Use helper to show video player UI
            this.showVideoPlayer();
            
            // Get video container
            const videoContainer = this.video.parentElement;
            
            // Create new iframe
            const iframe = document.createElement('iframe');
            iframe.src = embedUrl;
            iframe.width = '100%';
            iframe.height = '100%';
            iframe.style.border = 'none';
            iframe.style.position = 'absolute';
            iframe.style.top = '0';
            iframe.style.left = '0';
            iframe.style.pointerEvents = 'none'; // Disable all mouse interactions
            iframe.allowFullscreen = false; // Disable fullscreen completely
            iframe.allow = 'autoplay; encrypted-media';
            iframe.id = 'youtube-player';
            
            // Add error handling for iframe loading
            iframe.onerror = () => {
                console.error('YouTube iframe failed to load');
                throw new Error('YouTube embed failed to load - video may be restricted');
            };
            
            // Add CSS to completely hide YouTube controls
            iframe.style.cssText += `
                pointer-events: none !important;
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
            `;
            
            // Hide original video and its controls completely
            this.video.style.display = 'none';
            this.video.controls = false; // Disable HTML5 video controls
            this.video.removeAttribute('controls'); // Remove controls attribute
            
            // Add YouTube active class to container for additional control hiding
            videoContainer.classList.add('youtube-active');
            
            videoContainer.appendChild(iframe);
            
            // Create an invisible overlay to completely block YouTube controls
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: transparent;
                z-index: 1000;
                pointer-events: auto;
                cursor: default;
            `;
            overlay.id = 'youtube-control-blocker';
            
            // Add click handler to overlay for our custom controls
            overlay.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                // Toggle playback with our custom controls
                this.togglePlayback();
            });
            
            // Prevent any mouse events from reaching the iframe
            overlay.addEventListener('mousedown', (e) => { e.preventDefault(); e.stopPropagation(); });
            overlay.addEventListener('mouseup', (e) => { e.preventDefault(); e.stopPropagation(); });
            overlay.addEventListener('mousemove', (e) => { e.preventDefault(); e.stopPropagation(); });
            overlay.addEventListener('dblclick', (e) => { e.preventDefault(); e.stopPropagation(); });
            overlay.addEventListener('contextmenu', (e) => { e.preventDefault(); e.stopPropagation(); });
            
            videoContainer.appendChild(overlay);

            // Add a bottom mask to visually cover YouTube's native control bar
            const bottomMask = document.createElement('div');
            bottomMask.style.cssText = `
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 70px; /* covers progress bar and buttons */
                z-index: 1001;
                pointer-events: none;
            `;
            bottomMask.id = 'youtube-bottom-mask';
            videoContainer.appendChild(bottomMask);

            // Optional: small top mask to hide any top overlays (e.g., logo/hint)
            const topMask = document.createElement('div');
            topMask.style.cssText = `
                position: absolute;
                left: 0;
                right: 0;
                top: 0;
                height: 36px;
                z-index: 1001;
                pointer-events: none;
            `;
            topMask.id = 'youtube-top-mask';
            videoContainer.appendChild(topMask);
            
            // Store reference for cleanup
            this.currentYouTubeEmbed = iframe;
            this.currentYouTubeOverlay = overlay;
            this.currentYouTubeBottomMask = bottomMask;
            this.currentYouTubeTopMask = topMask;
            this.currentYouTubeVideoId = videoId;
            this.isYouTubePlayerActive = true;
            
            // Initialize YouTube API integration
            this.initializeYouTubeAPI();
            
            // Enable controls
            this.enableControls();
            
            this.setStatus('Playing via YouTube embed');
            
            // Update UI to show we're playing
            this.isPlaying = true;
            this.updatePlayPauseButton(true);
            
        } catch (error) {
            console.error('YouTube embed failed:', error);
            throw new Error('YouTube embed playback failed');
        }
    }

    async downloadYoutubeVideo(videoId, title) {
        try {
            this.setStatus('Initializing download...');
            
            // Create and show progress modal
            const progressModal = this.createProgressModal(title);
            document.body.appendChild(progressModal);
            
            // Set up progress listener
            window.electronAPI.onYoutubeDownloadProgress((data) => {
                if (data.videoId === videoId) {
                    this.updateProgressModal(progressModal, data.progress);
                }
            });
            
            // Show initial download notification
            this.showNotification(`Starting download: ${title}`, 'info');
            
            const result = await window.electronAPI.downloadYoutubeVideo(videoId, title);
            
            // Clean up progress listener
            window.electronAPI.removeYoutubeDownloadProgressListener();
            
            // Close progress modal
            document.body.removeChild(progressModal);
            
            if (result.success) {
                this.setStatus(`Downloaded: ${result.filename}`);
                
                // Show success notification
                this.showNotification(`Successfully downloaded: ${result.filename}`, 'success');
            } else {
                this.setStatus('Download failed');
                console.error('Download failed:', result.error);
                
                // Show enhanced error notification with troubleshooting tips
                let errorMessage = `Download failed: ${result.error}`;
                if (result.error.includes('region-locked')) {
                    errorMessage += '\n\nTip: Try using a VPN or the video may not be available in your region.';
                } else if (result.error.includes('private')) {
                    errorMessage += '\n\nTip: This video is private and cannot be downloaded.';
                } else {
                    errorMessage += '\n\nTip: Try installing yt-dlp system-wide for better download reliability.';
                }
                
                this.showNotification(errorMessage, 'error');
            }
        } catch (error) {
            console.error('Error downloading YouTube video:', error);
            this.setStatus('Download failed: ' + error.message);
            
            // Clean up progress listener on error
            window.electronAPI.removeYoutubeDownloadProgressListener();
            
            // Remove progress modal if it exists
            const existingModal = document.querySelector('.download-progress-modal');
            if (existingModal) {
                document.body.removeChild(existingModal);
            }
            
            let errorMessage = `Download error: ${error.message}`;
            if (error.message.includes('network') || error.message.includes('timeout')) {
                errorMessage += '\n\nTip: Check your internet connection and try again.';
            } else {
                errorMessage += '\n\nTip: Restart the application and try again.';
            }
            
            this.showNotification(errorMessage, 'error');
        }
    }

    createProgressModal(title) {
        const modal = document.createElement('div');
        modal.className = 'modal download-progress-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div class="modal-content" style="background: #2a2a2a; padding: 30px; border-radius: 12px; max-width: 500px; min-width: 400px; text-align: center;">
                <h3 style="color: #fff; margin-bottom: 20px;">📥 Downloading Video</h3>
                <p style="color: #ccc; margin-bottom: 20px; word-break: break-word;">${title}</p>
                
                <div class="progress-container" style="margin-bottom: 20px;">
                    <div class="progress-bar-bg" style="background: #444; height: 10px; border-radius: 5px; overflow: hidden;">
                        <div class="progress-bar-fill" style="background: linear-gradient(90deg, #007bff, #0056b3); height: 100%; width: 0%; transition: width 0.3s ease; border-radius: 5px;"></div>
                    </div>
                    <div class="progress-text" style="color: #ccc; margin-top: 10px; font-size: 14px;">
                        <div class="progress-percent">Starting download...</div>
                        <div class="progress-details" style="font-size: 12px; margin-top: 5px; opacity: 0.8;"></div>
                    </div>
                </div>
                
                <button onclick="this.closest('.modal').style.display='none'" 
                        style="padding: 8px 16px; background: #666; color: white; border: none; border-radius: 6px; cursor: pointer;">
                    Hide Progress
                </button>
            </div>
        `;
        
        return modal;
    }

    updateProgressModal(modal, progress) {
        const progressFill = modal.querySelector('.progress-bar-fill');
        const progressPercent = modal.querySelector('.progress-percent');
        const progressDetails = modal.querySelector('.progress-details');
        
        if (progress.percent !== undefined) {
            progressFill.style.width = `${progress.percent}%`;
            progressPercent.textContent = `${progress.percent.toFixed(1)}% downloaded`;
        }
        
        let details = [];
        if (progress.downloaded && progress.total) {
            details.push(`${progress.downloaded} of ${progress.total}`);
        }
        if (progress.speed) {
            details.push(`Speed: ${progress.speed}`);
        }
        if (progress.eta) {
            details.push(`ETA: ${progress.eta}`);
        }
        
        progressDetails.textContent = details.join(' • ');
    }

    // Instagram Search Methods
    openInstagramSearch() {
        this.instagramModal.style.display = 'flex';
        this.instagramModal.classList.remove('hidden');
        this.instagramUrlInput.focus();
    }

    closeInstagramModal() {
        this.instagramModal.style.display = 'none';
        this.instagramModal.classList.add('hidden');
        this.instagramUrlInput.value = '';
        this.instagramResults.innerHTML = '<div class="no-results">Paste an Instagram URL to download content</div>';
    }

    async downloadInstagramContent() {
        const url = this.instagramUrlInput.value.trim();
        if (!url) {
            this.setStatus('Please enter an Instagram URL');
            this.showNotification('Please enter an Instagram URL', 'error');
            return;
        }

        // Enhanced URL validation similar to fastvideosave.net
        const instagramUrlPattern = /^https?:\/\/(www\.)?(instagram\.com|instagr\.am)\/(p|reel|reels|tv|stories)\/[A-Za-z0-9_-]+/;
        if (!instagramUrlPattern.test(url)) {
            this.setStatus('Please enter a valid Instagram URL');
            this.showNotification('Please enter a valid Instagram URL (post, reel, or story)', 'error');
            this.instagramResults.innerHTML = '<div class="no-results">Please enter a valid Instagram URL</div>';
            return;
        }

        // Show loading state
        this.instagramDownloadButton.disabled = true;
        this.instagramDownloadButton.textContent = 'Downloading...';
        this.instagramResults.innerHTML = '<div class="loading-spinner"><div class="spinner"></div>Downloading Instagram content...</div>';

        try {
            this.setStatus('Downloading Instagram content...');
            
            // Show initial download notification with progress
            this.showNotification('Starting Instagram download...', 'info');
            
            const result = await window.electronAPI.downloadInstagramContent(url);
            
            if (result.success) {
                this.setStatus(`Downloaded: ${result.filename}`);
                console.log(`Instagram download successful: ${result.filename}`);
                
                // Show success notification and update UI
                this.showNotification(`Successfully downloaded: ${result.filename}`, 'success');
                this.instagramResults.innerHTML = `
                    <div class="download-success">
                        <div class="success-icon">✅</div>
                        <div class="success-message">
                            <strong>Download Complete!</strong><br>
                            <span class="filename">${result.filename}</span>
                        </div>
                    </div>
                `;
                
                // Automatically add to playlist if file exists
                if (result.filePath) {
                    this.addToPlaylist([result.filePath]);
                    console.log(`Added to playlist: ${result.filePath}`);
                }
                
                // Auto-close modal after 2 seconds
                setTimeout(() => {
                    this.closeInstagramModal();
                }, 2000);
                
            } else {
                this.setStatus('Instagram download failed');
                console.error('Instagram download failed:', result.error);
                
                // Enhanced error messages with specific tips (like fastvideosave.net)
                let errorMessage = result.error || 'Unknown error occurred';
                let displayError = errorMessage;
                let tips = [];
                
                if (errorMessage.includes('private')) {
                    tips.push('Make sure the Instagram account is public');
                    tips.push('Try logging into Instagram in your browser first');
                } else if (errorMessage.includes('not found') || errorMessage.includes('404')) {
                    tips.push('Check if the URL is correct');
                    tips.push('The content may have been deleted');
                } else if (errorMessage.includes('age-restricted')) {
                    tips.push('This content may be age-restricted');
                    tips.push('Log into Instagram in your browser');
                } else if (errorMessage.includes('region')) {
                    tips.push('Content may not be available in your region');
                    tips.push('Try using a VPN');
                } else {
                    tips.push('Make sure the Instagram URL is correct');
                    tips.push('Ensure the content is publicly accessible');
                    tips.push('Try installing yt-dlp system-wide');
                }
                
                // Create user-friendly error display
                const tipsHtml = tips.map(tip => `<li>${tip}</li>`).join('');
                this.instagramResults.innerHTML = `
                    <div class="download-error">
                        <div class="error-icon">❌</div>
                        <div class="error-message">
                            <strong>Download Failed</strong><br>
                            <span class="error-details">${displayError.split('\n')[0]}</span>
                            ${tips.length > 0 ? `
                                <div class="error-tips">
                                    <strong>💡 Troubleshooting Tips:</strong>
                                    <ul>${tipsHtml}</ul>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `;
                
                this.showNotification(`Download failed: ${errorMessage.split('\n')[0]}`, 'error');
            }
        } catch (error) {
            console.error('Error downloading Instagram content:', error);
            this.setStatus('Instagram download failed: ' + error.message);
            
            let errorMessage = `Download error: ${error.message}`;
            if (error.message.includes('network') || error.message.includes('timeout')) {
                errorMessage += '\n\nCheck your internet connection and try again.';
            } else {
                errorMessage += '\n\nRestart the application and try again.';
            }
            
            this.instagramResults.innerHTML = `
                <div class="download-error">
                    <div class="error-icon">❌</div>
                    <div class="error-message">
                        <strong>Download Error</strong><br>
                        <span class="error-details">${error.message}</span>
                        <div class="error-tips">
                            <strong>💡 Try:</strong>
                            <ul>
                                <li>Check your internet connection</li>
                                <li>Restart the application</li>
                                <li>Verify the Instagram URL is correct</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
            
            this.showNotification(errorMessage, 'error');
        } finally {
            // Reset button state
            this.instagramDownloadButton.disabled = false;
            this.instagramDownloadButton.textContent = 'Download';
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 20px;
            border-radius: 8px;
            color: white;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 14px;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            max-width: 400px;
            word-wrap: break-word;
            animation: slideInRight 0.3s ease-out;
        `;
        
        // Set background color based on type
        if (type === 'success') {
            notification.style.background = '#28a745';
        } else if (type === 'error') {
            notification.style.background = '#dc3545';
        } else {
            notification.style.background = '#007bff';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Add close button
        const closeBtn = document.createElement('span');
        closeBtn.style.cssText = `
            position: absolute;
            top: 8px;
            right: 12px;
            cursor: pointer;
            font-weight: bold;
            font-size: 16px;
        `;
        closeBtn.textContent = '×';
        closeBtn.onclick = () => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        };
        notification.appendChild(closeBtn);
        
        // Auto-remove after delay
        const delay = type === 'error' ? 8000 : 5000;
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, delay);
    }

    async openVideoFile() {
        try {
            this.setStatus('Opening file dialog...');
            const filePath = await window.electronAPI.openVideoDialog();
            if (filePath) {
                await this.loadVideo(filePath);
            }
        } catch (error) {
            console.error('Error opening video file:', error);
            this.setStatus('Error opening file dialog');
        }
    }

    async loadVideo(src) {
        // Clean up any existing YouTube embeds
        this.cleanupYouTubeEmbeds();
        
        try {
            this.setStatus('Loading video...', true);
            
            // Check if it's a local file path or URL
            if (src.startsWith('http')) {
                // It's a URL (YouTube stream)
                this.video.src = src;
                this.video.load();
                
                // Wait for metadata to load
                return new Promise((resolve, reject) => {
                    const timeout = setTimeout(() => {
                        reject(new Error('Video load timeout'));
                    }, 30000);
                    
                    this.video.addEventListener('loadedmetadata', () => {
                        clearTimeout(timeout);
                        this.updateDuration();
                        
                        // Use helper to show video player UI
                        this.showVideoPlayer();
                        this.enableControls();
                        // Attempt autoplay for dropped/loaded videos
                        try {
                            const playPromise = this.video.play();
                            if (playPromise && typeof playPromise.then === 'function') {
                                playPromise.catch(() => {
                                    // Autoplay might be blocked; leave in Ready state
                                    this.setStatus('Ready (press Play)');
                                });
                            }
                        } catch (_) {
                            this.setStatus('Ready (press Play)');
                        }
                        
                        resolve();
                    }, { once: true });
                    
                    this.video.addEventListener('error', (e) => {
                        clearTimeout(timeout);
                        reject(new Error(`Video load error: ${e.message || 'Unknown error'}`));
                    }, { once: true });
                });
            } else {
                // It's a local file path
                this.currentVideoPath = src;
                
                // Update playlist index if this video is in the playlist
                const playlistIndex = this.playlist.findIndex(item => item.path === src);
                if (playlistIndex !== -1) {
                    this.currentPlaylistIndex = playlistIndex;
                } else {
                    // Add to playlist if not already there
                    this.addToPlaylist([src]);
                    this.currentPlaylistIndex = this.playlist.length - 1;
                }
                
                // Helper: simple extension getter
                const getExt = (p) => {
                    const m = /\.([^.\\/]+)$/.exec(p);
                    return m ? ('.' + m[1].toLowerCase()) : '';
                };

                // List of known containers that Chromium can usually play directly
                const nativeContainers = new Set(['.mp4', '.webm', '.ogg', '.ogv']);
                const conditionallyNative = new Set(['.mkv', '.mov']); // depends on codecs
                const needsConvert = new Set(['.avi', '.wmv', '.asf', '.flv', '.ts', '.m2ts', '.vob']);

                const ext = getExt(src);

                // Get metadata for codec-based decisions
                let metadata = null;
                try { metadata = await window.electronAPI.getVideoMetadata(src); } catch (_) {}

                // Decide if playable as-is
                const isCodecFriendly = () => {
                    if (!metadata) return false;
                    const v = (metadata.streams || []).find(s => s.codecType === 'video');
                    const a = (metadata.streams || []).find(s => s.codecType === 'audio');
                    const videoOk = v && ['h264', 'avc1', 'vp8', 'vp9', 'av1'].includes(String(v.codecName).toLowerCase());
                    const audioOk = !a || ['aac', 'mp4a', 'opus', 'vorbis'].includes(String(a.codecName).toLowerCase());
                    return !!videoOk && !!audioOk;
                };

                // Show detected codecs in a subtle status/notification for transparency
                if (metadata) {
                    const v = (metadata.streams || []).find(s => s.codecType === 'video');
                    const a = (metadata.streams || []).find(s => s.codecType === 'audio');
                    const vName = v && v.codecName ? String(v.codecName).toUpperCase() : 'Unknown';
                    const aName = a && a.codecName ? String(a.codecName).toUpperCase() : 'None';
                    this.setStatus(`Detected codecs — Video: ${vName}, Audio: ${aName}`);
                }

                let finalPath = src;
                const shouldConvert = (
                    needsConvert.has(ext) ||
                    (conditionallyNative.has(ext) && !isCodecFriendly())
                ) ? true : false;

                if (shouldConvert) {
                    this.showNotification('Converting to MP4 (H.264/AAC) for compatibility...', 'info');

                    // Build output path next to source
                    const outPath = src.replace(/\.[^.\\/]+$/, '') + '_converted.mp4';
                    try {
                        finalPath = await window.electronAPI.convertVideo(src, outPath, {
                            format: 'mp4',
                            videoCodec: 'libx264',
                            audioCodec: 'aac',
                            // Optional: quality/resolution knobs could be added
                        });
                        this.showNotification('Conversion complete. Playing converted file.', 'success');

                        // Update playlist entry with converted path
                        if (this.currentPlaylistIndex >= 0 && this.currentPlaylistIndex < this.playlist.length) {
                            this.playlist[this.currentPlaylistIndex].path = finalPath;
                            this.playlist[this.currentPlaylistIndex].name = finalPath.split(/[\\\/]/).pop();
                            this.renderPlaylist();
                        }
                    } catch (err) {
                        console.error('Auto-conversion failed:', err);
                        this.showNotification('Conversion failed. Attempting to play original file...', 'error');
                        finalPath = src; // fallback to original
                    }
                }

                // Detect HDR and optionally offer SDR tonemapping
                try {
                    const hdr = await window.electronAPI.detectHDR(finalPath);
                    if (hdr && hdr.isHDR10) {
                        this.showNotification('HDR10 content detected. Converting to SDR for better compatibility...', 'info');
                        const pathObj = await window.electronAPI.getPathInfo(finalPath);
                        const sdrOut = `${pathObj.dir}/${pathObj.name}_SDR.mp4`;
                        try {
                            await window.electronAPI.convertHDRToSDR(finalPath, sdrOut, { videoCodec: 'libx264', audioCodec: 'aac', quality: '20' });
                            this.showNotification('HDR → SDR conversion complete. Playing SDR version.', 'success');
                            finalPath = sdrOut;
                        } catch (convErr) {
                            console.warn('HDR→SDR conversion failed, falling back to original:', convErr);
                            this.showNotification('HDR → SDR conversion failed. Playing original.', 'error');
                        }
                    }
                } catch (e) {
                    console.warn('HDR detection failed:', e);
                }

                // Load chosen file (original or converted or SDR)
                this.video.src = this.toFileURL(finalPath);
                this.video.load();
                
                // Use helper to show video player UI
                this.showVideoPlayer();
                
                // Enable controls
                this.enableControls();
                
                // Update video info
                this.updateVideoInfo(metadata);
                
                // Update playlist item duration
                if (this.currentPlaylistIndex !== -1) {
                    this.playlist[this.currentPlaylistIndex].duration = this.formatTime(metadata.format.duration);
                    this.renderPlaylist();
                }
                
                this.setStatus('Video loaded successfully');
                // Attempt autoplay when a file is dropped/loaded
                try {
                    const playPromise = this.video.play();
                    if (playPromise && typeof playPromise.then === 'function') {
                        playPromise.catch(() => {
                            this.setStatus('Ready (press Play)');
                        });
                    }
                } catch (_) {
                    this.setStatus('Ready (press Play)');
                }
            }
        } catch (error) {
            console.error('Error loading video:', error);
            this.setStatus('Error loading video');
            throw error;
        } finally {
            this.setStatus('Ready', false);
        }
    }

    updateVideoInfo(metadata) {
        // Duration
        const duration = metadata.format.duration;
        this.videoDuration.textContent = this.formatTime(duration);
        
        // Resolution and aspect ratio detection
        const videoStream = metadata.streams.find(s => s.codecType === 'video');
        if (videoStream && videoStream.width && videoStream.height) {
            const aspectRatio = videoStream.width / videoStream.height;
            const orientation = aspectRatio < 0.8 ? ' (Vertical)' : 
                              aspectRatio > 1.4 ? ' (Wide)' : 
                              ' (Square)';
            this.videoResolution.textContent = `${videoStream.width}x${videoStream.height}${orientation}`;
            
            // Apply aspect ratio class to container for better display
            const container = this.videoContainer;
            container.classList.remove('vertical-video', 'horizontal-video', 'square-video');
            
            if (aspectRatio < 0.8) {
                container.classList.add('vertical-video');
                
                // Force a layout recalculation for metadata-detected vertical videos
                container.style.display = 'none';
                container.offsetHeight; // Trigger reflow
                container.style.display = 'flex';
            } else if (aspectRatio > 1.4) {
                container.classList.add('horizontal-video');
            } else {
                container.classList.add('square-video');
            }
        }
        
        // Format
        this.videoFormat.textContent = metadata.format.formatName.toUpperCase();
        
        // Size
        const sizeInMB = (metadata.format.size / 1024 / 1024).toFixed(1);
        this.videoSize.textContent = `${sizeInMB} MB`;
    }

    togglePlayback() {
        if (this.isYouTubePlayerActive && this.youTubePlayer) {
            // Handle YouTube player
            if (this.isPlaying) {
                this.youTubePlayer.pauseVideo();
            } else {
                this.youTubePlayer.playVideo();
            }
        } else if (this.videoPlayer.src) {
            // Handle regular video player
            if (this.videoPlayer.paused) {
                this.videoPlayer.play();
            } else {
                this.videoPlayer.pause();
            }
        }
    }

    stopPlayback() {
        // If recording, stop it first
        if (this.isRecording) {
            try { this.stopRecording(); } catch {}
        }

        // Stop regular video and remove it from player
        if (this.videoPlayer && this.videoPlayer.src) {
            try { this.videoPlayer.pause(); } catch {}
            try { this.videoPlayer.removeAttribute('src'); } catch {}
            try { this.videoPlayer.load(); } catch {}
        }

        // Reset current path/state
        this.currentVideoPath = null;

        // Clean up YouTube embeds and stop them
        this.cleanupYouTubeEmbeds();

        // Reset UI and show drop zone
        this.resetUIToNoVideo();
        this.showDropZone();
        this.stopKeepAliveTone();
        this.setStatus('Stopped');
    }

    toggleFullscreen() {
        try {
            if (!document.fullscreenElement) {
                // Enter fullscreen
                this.videoContainer.requestFullscreen().catch(err => {
                    console.error('Error attempting to enable fullscreen:', err);
                    this.showNotification('Could not enter fullscreen mode', 'error');
                });
            } else {
                // Exit fullscreen
                document.exitFullscreen().catch(err => {
                    console.error('Error attempting to exit fullscreen:', err);
                    this.showNotification('Could not exit fullscreen mode', 'error');
                });
            }
        } catch (error) {
            console.error('Fullscreen API error:', error);
            this.showNotification('Fullscreen not supported', 'error');
        }
    }

    exitFullscreen() {
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(err => {
                console.error('Error attempting to exit fullscreen:', err);
                this.showNotification('Could not exit fullscreen mode', 'error');
            });
        }
    }

    async toggleRecording() {
        if (!this.isRecording) {
            await this.startRecording();
        } else {
            await this.stopRecording();
        }
    }

    async startRecording() {
        try {
            // Get the video element's stream
            const stream = this.videoPlayer.captureStream ? 
                this.videoPlayer.captureStream() : 
                this.videoPlayer.mozCaptureStream();

            if (!stream) {
                throw new Error('Video capture not supported');
            }

            // Create MediaRecorder
            this.mediaRecorder = new MediaRecorder(stream, {
                mimeType: 'video/webm;codecs=vp9'
            });

            this.recordedChunks = [];

            this.mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.recordedChunks.push(event.data);
                }
            };

            this.mediaRecorder.onstop = async () => {
                await this.saveRecording();
            };

            this.mediaRecorder.start();
            this.isRecording = true;
            this.updateRecordingUI();
            this.setStatus('Recording started...');

        } catch (error) {
            console.error('Error starting recording:', error);
            this.isRecording = false;
            this.isSaving = false;
            this.updateRecordingUI();
            this.setStatus('Recording failed: ' + error.message);
        }
    }

    async stopRecording() {
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
            this.mediaRecorder.stop();
            this.isRecording = false;
            this.isSaving = true;
            this.updateRecordingUI();
            this.setStatus('Recording stopped, saving...');
        }
    }

    async saveRecording() {
        try {
            this.isSaving = true;
            this.updateRecordingUI();
            this.setStatus('Saving recording...');

            // Create blob from recorded chunks
            const blob = new Blob(this.recordedChunks, {
                type: 'video/webm'
            });

            // Convert blob to array buffer
            const arrayBuffer = await blob.arrayBuffer();
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const filename = `recorded-video-${timestamp}.webm`;

            // Save to Videos folder via IPC
            const savedPath = await window.electronAPI.saveRecording(arrayBuffer, filename);
            
            // Clean up
            this.recordedChunks = [];
            this.isSaving = false;
            this.updateRecordingUI();
            
            this.setStatus(`Recording saved to: ${savedPath}`);

        } catch (error) {
            console.error('Error saving recording:', error);
            this.isSaving = false;
            this.updateRecordingUI();
            this.setStatus('Error saving recording: ' + error.message);
        }
    }

    updateRecordingUI() {
        // Remove all state classes first
        this.recordBtn.classList.remove('recording', 'saving');
        
        if (this.isRecording) {
            this.recordIcon.style.display = 'none';
            this.recordingIcon.style.display = 'block';
            this.recordBtn.classList.add('recording');
            this.recordBtn.title = 'Stop Recording';
        } else if (this.isSaving) {
            this.recordIcon.style.display = 'block';
            this.recordingIcon.style.display = 'none';
            this.recordBtn.classList.add('saving');
            this.recordBtn.title = 'Saving Recording...';
            this.recordBtn.disabled = true; // Disable during saving
        } else {
            // Ready state (default)
            this.recordIcon.style.display = 'block';
            this.recordingIcon.style.display = 'none';
            this.recordBtn.title = 'Record Video';
            this.recordBtn.disabled = false;
        }
    }

    toggleMute() {
        if (this.isYouTubePlayerActive && this.youTubePlayer) {
            // Handle YouTube player mute
            try {
                if (this.youTubePlayer.isMuted()) {
                    this.youTubePlayer.unMute();
                } else {
                    this.youTubePlayer.mute();
                }
            } catch (error) {
                console.error('YouTube mute error:', error);
            }
        } else {
            // Handle regular video player mute
            this.videoPlayer.muted = !this.videoPlayer.muted;
        }
        this.updateVolumeIcon();
    }

    setVolume(value) {
        if (this.isYouTubePlayerActive && this.youTubePlayer) {
            // Handle YouTube player volume
            try {
                this.youTubePlayer.setVolume(value);
            } catch (error) {
                console.error('YouTube volume error:', error);
            }
        } else {
            // Handle regular video player volume
            this.videoPlayer.volume = value / 100;
        }
        this.updateVolumeIcon();
    }

    seek(value) {
        if (this.isYouTubePlayerActive && this.youTubePlayer) {
            // Handle YouTube player seeking
            try {
                const duration = this.youTubePlayer.getDuration();
                const seekTime = (value / 100) * duration;
                this.youTubePlayer.seekTo(seekTime, true);
            } catch (error) {
                console.error('YouTube seek error:', error);
            }
        } else if (this.videoPlayer.src) {
            // Handle regular video player seeking
            const duration = this.videoPlayer.duration;
            this.videoPlayer.currentTime = (value / 100) * duration;
        }
    }

    onVideoLoaded() {
        const duration = this.videoPlayer.duration;
        this.totalTime.textContent = this.formatTime(duration);
        this.progressSlider.value = 0;
        
        // Show video player UI and enable controls
        this.showVideoPlayer();
        this.enableControls();
        
        // Detect video aspect ratio and apply appropriate CSS class
        this.adjustVideoAspectRatio();
        
        // Initialize audio context and equalizer
        this.initializeAudioContext();
        
        // Enable equalizer button
        this.equalizerBtn.disabled = false;
    }

    adjustVideoAspectRatio() {
        const video = this.videoPlayer;
        const container = this.videoContainer;
        
        // Remove existing aspect ratio classes
        container.classList.remove('vertical-video', 'horizontal-video', 'square-video');
        
        if (video.videoWidth && video.videoHeight) {
            const aspectRatio = video.videoWidth / video.videoHeight;
            
            if (aspectRatio < 0.8) {
                // Vertical video (portrait mode - height > width)
                container.classList.add('vertical-video');
                console.log('Applied vertical-video class - CSS object-fit will handle aspect ratio');
            } else if (aspectRatio > 1.4) {
                // Wide horizontal video
                container.classList.add('horizontal-video');
                console.log('Applied horizontal-video class');
            } else {
                // Square or moderately rectangular video
                container.classList.add('square-video');
                console.log('Applied square-video class');
            }
            
            // Reset any manual video sizing - let CSS object-fit handle it
            video.style.width = '';
            video.style.height = '';
            video.style.maxWidth = '';
            video.style.maxHeight = '';
            
            // Update video info display with aspect ratio indicator
            if (this.videoResolution) {
                const orientation = aspectRatio < 0.8 ? ' (Vertical)' : 
                                  aspectRatio > 1.4 ? ' (Wide)' : 
                                  ' (Square)';
                this.videoResolution.textContent = `${video.videoWidth}x${video.videoHeight}${orientation}`;
            }
            
            console.log(`Video aspect ratio: ${aspectRatio.toFixed(2)} - Using CSS object-fit for proper display`);
        }
    }

    onTimeUpdate() {
        if (this.isUserSeeking) return;
        
        const current = this.videoPlayer.currentTime;
        const duration = this.videoPlayer.duration;
        
        this.currentTime.textContent = this.formatTime(current);
        
        if (duration > 0) {
            const progress = (current / duration) * 100;
            this.progressSlider.value = progress;
        }
    }

    onVideoEnded() {
        this.onPause();
        this.progressSlider.value = 100;
        this.setStatus('Video playback completed');
    }

    onPlay() {
        this.updatePlayPauseButton(true);
        this.setStatus('Playing');
        // Stop keep-alive when resuming playback
        this.stopKeepAliveTone();
    }

    onPause() {
        this.updatePlayPauseButton(false);
        this.setStatus('Paused');
        // Optionally keep Bluetooth link alive while paused
        const s = this.getUserSettings();
        if (s.keepBluetoothAlive) {
            this.startKeepAliveTone();
        }
    }

    updatePlayPauseButton(isPlaying) {
        console.log(`=== UPDATING PLAY/PAUSE BUTTON ===`);
        console.log('Is playing:', isPlaying);
        console.log('Play icon element:', !!this.playIcon);
        console.log('Pause icon element:', !!this.pauseIcon);
        
        if (isPlaying) {
            // Show pause icon when playing
            if (this.playIcon) {
                this.playIcon.style.display = 'none';
                this.playIcon.classList.add('hidden');
            }
            if (this.pauseIcon) {
                this.pauseIcon.style.display = 'block';
                this.pauseIcon.classList.remove('hidden');
            }
            console.log('Updated to PAUSE icon (playing state)');
        } else {
            // Show play icon when paused/stopped
            if (this.playIcon) {
                this.playIcon.style.display = 'block';
                this.playIcon.classList.remove('hidden');
            }
            if (this.pauseIcon) {
                this.pauseIcon.style.display = 'none';
                this.pauseIcon.classList.add('hidden');
            }
            console.log('Updated to PLAY icon (paused/stopped state)');
        }
        
        // Update aria-label for accessibility
        const button = this.playPauseBtn;
        if (button) {
            button.setAttribute('aria-label', isPlaying ? 'Pause video' : 'Play video');
            button.setAttribute('title', isPlaying ? 'Pause' : 'Play');
        }
        
        console.log('Play/pause button update complete');
    }

    onVideoError(event) {
        console.error('Video error:', event);
        this.setStatus('Error playing video');
    }

    onFullscreenChange() {
        // Update fullscreen button state and icon
        const isFullscreen = !!document.fullscreenElement;
        
        if (this.fullscreenBtn) {
            // Update button title and icon based on fullscreen state
            if (isFullscreen) {
                this.fullscreenBtn.title = 'Exit Fullscreen (F11 or ESC)';
                // Update icon to show exit fullscreen
                const icon = this.fullscreenBtn.querySelector('svg path');
                if (icon) {
                    icon.setAttribute('d', 'M5,16H8V19H10V14H5M16,8V10H19V8M14,19H16V16H19V14H14M5,8H8V5H10V10H5V8Z');
                }
            } else {
                this.fullscreenBtn.title = 'Fullscreen (F11)';
                // Update icon to show enter fullscreen
                const icon = this.fullscreenBtn.querySelector('svg path');
                if (icon) {
                    icon.setAttribute('d', 'M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z');
                }
            }
        }
        
        // Handle floating close button visibility
        if (this.floatingCloseBtn) {
            if (isFullscreen) {
                this.floatingCloseBtn.classList.remove('hidden');
            } else {
                this.floatingCloseBtn.classList.add('hidden');
            }
        }
        
        // Add fullscreen class to body for additional styling if needed
        if (isFullscreen) {
            document.body.classList.add('fullscreen-mode');
        } else {
            document.body.classList.remove('fullscreen-mode');
        }
    }

    onDragOver(event) {
        event.preventDefault();
        this.dropZone.classList.add('drag-over');
    }

    onDragLeave(event) {
        event.preventDefault();
        this.dropZone.classList.remove('drag-over');
    }

    onDrop(event) {
        event.preventDefault();
        this.dropZone.classList.remove('drag-over');
        
        const files = Array.from(event.dataTransfer.files);
    // Smart import: handle audio/video; convert unsupported audio to mp3
    const paths = files.map(f => f.path);
    this.handleSmartImport(paths, { autoplayFirst: true });
    }

    onVideoAreaDragOver(event) {
        event.preventDefault();
        // Visual hint (optional): reuse drag-over class if styled
        if (this.videoContainer) this.videoContainer.classList.add('drag-over');
    }

    onVideoAreaDragLeave(event) {
        event.preventDefault();
        if (this.videoContainer) this.videoContainer.classList.remove('drag-over');
    }

    onVideoAreaDrop(event) {
        event.preventDefault();
        if (this.videoContainer) this.videoContainer.classList.remove('drag-over');
        const files = Array.from(event.dataTransfer.files || []);
        if (!files.length) return;
        const paths = files.map(f => f.path);
        this.handleSmartImport(paths, { autoplayFirst: true });
    }

    onKeyDown(event) {
        // Don't handle keyboard shortcuts when user is typing in input fields
        if (event.target && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) {
            return; // Let the input handle the keypress normally
        }
        
        switch (event.code) {
            case 'Space':
                event.preventDefault();
                this.togglePlayback();
                break;
            case 'F11':
                event.preventDefault();
                this.toggleFullscreen();
                break;
            case 'Escape':
                // Only handle ESC for exiting fullscreen if we're in fullscreen mode
                if (document.fullscreenElement) {
                    event.preventDefault();
                    this.toggleFullscreen();
                }
                break;
            case 'KeyF':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.toggleFullscreen();
                }
                break;
            case 'KeyM':
                this.toggleMute();
                break;
            case 'KeyP':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.togglePlaylist();
                }
                break;
            case 'ArrowLeft':
                if (event.ctrlKey || event.metaKey) {
                    this.playPrevious();
                } else {
                    this.skipTime(-10);
                }
                break;
            case 'ArrowRight':
                if (event.ctrlKey || event.metaKey) {
                    this.playNext();
                } else {
                    this.skipTime(10);
                }
                break;
            case 'ArrowUp':
                this.adjustVolume(5);
                break;
            case 'ArrowDown':
                this.adjustVolume(-5);
                break;
        }
    }

    skipTime(seconds) {
        if (!this.videoPlayer.src) return;
        
        const newTime = this.videoPlayer.currentTime + seconds;
        const duration = this.videoPlayer.duration;
        
        this.videoPlayer.currentTime = Math.max(0, Math.min(newTime, duration));
    }

    adjustVolume(delta) {
        const currentVolume = this.videoPlayer.volume * 100;
        const newVolume = Math.max(0, Math.min(100, currentVolume + delta));
        
        this.volumeSlider.value = newVolume;
        this.setVolume(newVolume);
    }

    updateVolumeIcon() {
        // Get mute state from appropriate player
        let isMuted = false;
        if (this.isYouTubePlayerActive && this.youTubePlayer) {
            try {
                isMuted = this.youTubePlayer.isMuted();
            } catch (error) {
                console.error('YouTube mute check error:', error);
            }
        } else {
            isMuted = this.videoPlayer.muted;
        }
        
        // Update mute button appearance
        this.muteBtn.textContent = isMuted ? '🔇' : '🔊';
    }

    enableControls() {
        if (this.playPauseBtn) this.playPauseBtn.disabled = false;
        if (this.stopBtn) this.stopBtn.disabled = false;
        if (this.fullscreenBtn) this.fullscreenBtn.disabled = false;
        if (this.videoInfoToggleBtn) this.videoInfoToggleBtn.disabled = false;
        // Only enable record button if not currently saving
        if (!this.isSaving && this.recordBtn) {
            this.recordBtn.disabled = false;
        }
        // Enable trim button when video is loaded (works for all video types - local files and YouTube)
        if (this.trimBtn) this.trimBtn.disabled = false;
        this.updatePlaylistNavigation();
    }

    disableControls() {
        if (this.playPauseBtn) this.playPauseBtn.disabled = true;
        if (this.stopBtn) this.stopBtn.disabled = true;
        if (this.fullscreenBtn) this.fullscreenBtn.disabled = true;
        if (this.recordBtn) this.recordBtn.disabled = true;
        if (this.equalizerBtn) this.equalizerBtn.disabled = true;
        if (this.videoInfoToggleBtn) this.videoInfoToggleBtn.disabled = true;
        if (this.trimBtn) this.trimBtn.disabled = true;
        if (this.prevBtn) this.prevBtn.disabled = true;
        if (this.nextBtn) this.nextBtn.disabled = true;
    }

    resetUIToNoVideo() {
        // Time & progress
        this.currentTime.textContent = '00:00';
        this.totalTime.textContent = '00:00';
        this.progressSlider.value = 0;

        // Video info
        if (this.videoDuration) this.videoDuration.textContent = '00:00';
        if (this.videoResolution) this.videoResolution.textContent = '';
        if (this.videoFormat) this.videoFormat.textContent = '';
        if (this.videoSize) this.videoSize.textContent = '';

        // Reset aspect ratio classes and video sizing
        this.videoContainer.classList.remove('vertical-video', 'horizontal-video', 'square-video');
        
        // Reset any custom video styling - let CSS object-fit handle aspect ratios
        if (this.videoPlayer) {
            this.videoPlayer.style.width = '';
            this.videoPlayer.style.height = '';
            this.videoPlayer.style.maxWidth = '';
            this.videoPlayer.style.maxHeight = '';
        }

        // Icons
        this.playIcon.style.display = 'block';
        this.playIcon.classList.remove('hidden');
        this.pauseIcon.style.display = 'none';
        this.pauseIcon.classList.add('hidden');

        // Controls
        this.disableControls();
    }

    updatePlaylistNavigation() {
        this.prevBtn.disabled = this.currentPlaylistIndex <= 0 || this.playlist.length === 0;
        this.nextBtn.disabled = this.currentPlaylistIndex >= this.playlist.length - 1 || this.playlist.length === 0;
    }

    // Playlist Methods
    togglePlaylist() {
        this.isPlaylistCollapsed = !this.isPlaylistCollapsed;
        if (this.isPlaylistCollapsed) {
            this.playlistPanel.classList.add('collapsed');
            this.mainTogglePlaylistBtn.classList.add('active');
            this.mainTogglePlaylistBtn.title = 'Show Playlist';
        } else {
            this.playlistPanel.classList.remove('collapsed');
            this.mainTogglePlaylistBtn.classList.remove('active');
            this.mainTogglePlaylistBtn.title = 'Hide Playlist';
        }
    }

    clearPlaylist() {
        this.playlist = [];
        this.currentPlaylistIndex = -1;
        this.renderPlaylist();
        this.updatePlaylistNavigation();
        this.setStatus('Playlist cleared');
    }

    addToPlaylist(filePaths) {
        // Accept a single string path or an array of paths
        const paths = Array.isArray(filePaths)
            ? filePaths
            : (typeof filePaths === 'string' && filePaths.length > 0)
                ? [filePaths]
                : [];

        const newItems = paths.filter(path => {
            return !this.playlist.some(item => item.path === path);
        }).map(path => ({
            path: path,
            name: path.split(/[\\\/]/).pop(),
            duration: null,
            id: Date.now() + Math.random()
        }));

        this.playlist.push(...newItems);
        this.renderPlaylist();
        this.updatePlaylistNavigation();
        
        if (newItems.length > 0) {
            this.setStatus(`Added ${newItems.length} video(s) to playlist`);
        }
    }

    removeFromPlaylist(index) {
        if (index >= 0 && index < this.playlist.length) {
            // Adjust current index if needed
            if (index === this.currentPlaylistIndex) {
                this.currentPlaylistIndex = -1;
            } else if (index < this.currentPlaylistIndex) {
                this.currentPlaylistIndex--;
            }
            
            this.playlist.splice(index, 1);
            this.renderPlaylist();
            this.updatePlaylistNavigation();
        }
    }

    playPlaylistItem(index) {
        if (index >= 0 && index < this.playlist.length) {
            this.currentPlaylistIndex = index;
            this.loadVideo(this.playlist[index].path);
            this.renderPlaylist();
            this.updatePlaylistNavigation();
        }
    }

    playNext() {
        if (this.currentPlaylistIndex < this.playlist.length - 1) {
            this.playPlaylistItem(this.currentPlaylistIndex + 1);
        }
    }

    playPrevious() {
        if (this.currentPlaylistIndex > 0) {
            this.playPlaylistItem(this.currentPlaylistIndex - 1);
        }
    }

    renderPlaylist() {
        this.playlistItems.innerHTML = '';
        
        if (this.playlist.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.className = 'playlist-empty';
            emptyMsg.style.cssText = 'text-align: center; color: #888; padding: 20px; font-size: 12px;';
            emptyMsg.textContent = 'No videos in playlist';
            this.playlistItems.appendChild(emptyMsg);
            return;
        }

        this.playlist.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'playlist-item';
            
            if (index === this.currentPlaylistIndex) {
                itemElement.classList.add('active');
            }

            itemElement.innerHTML = `
                <div class="playlist-item-title">${item.name}</div>
                <div class="playlist-item-info">
                    <span>${item.duration || '--:--'}</span>
                    <button class="playlist-remove-btn" data-index="${index}" title="Remove from playlist" aria-label="Remove ${item.name} from playlist">×</button>
                </div>
            `;

            itemElement.addEventListener('click', (e) => {
                if (!e.target.classList.contains('playlist-remove-btn')) {
                    this.playPlaylistItem(index);
                }
            });

            const removeBtn = itemElement.querySelector('.playlist-remove-btn');
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeFromPlaylist(index);
            });

            this.playlistItems.appendChild(itemElement);
        });
    }

    // Playlist Drag and Drop Methods
    onPlaylistDragOver(event) {
        event.preventDefault();
        this.playlistDropZone.classList.add('drag-over');
    }

    onPlaylistDragLeave(event) {
        event.preventDefault();
        this.playlistDropZone.classList.remove('drag-over');
    }

    onPlaylistDrop(event) {
        event.preventDefault();
        this.playlistDropZone.classList.remove('drag-over');
        
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            const paths = Array.from(files).map(f => f.path);
            this.handleSmartImport(paths, { autoplayFirst: false });
        }
    }

    isVideoFile(filename) {
        const videoExtensions = ['.mp4', '.mkv', '.avi', '.mov', '.wmv', '.asf', '.flv', '.webm', '.ts', '.m2ts', '.vob', '.ogg', '.ogv', '.m4v', '.3gp'];
        const extension = filename.toLowerCase().substr(filename.lastIndexOf('.'));
        return videoExtensions.includes(extension);
    }

    // Smart import handler: accepts paths, ensures each is playable
    async handleSmartImport(paths, { autoplayFirst } = { autoplayFirst: false }) {
        if (!paths || paths.length === 0) {
            this.setStatus('No files to import');
            return;
        }

        this.setStatus('Processing media...', true);
        const playablePaths = [];
        const s = this.getUserSettings();
        const options = {
            enableSmartRemux: s.enableSmartRemux,
            remuxAudioCodec: s.remuxAudioCodec,
            remuxAudioBitrate: s.remuxAudioBitrate,
            remuxContainer: s.remuxContainer,
            enableSmartAudioConvert: s.enableSmartAudioConvert,
            audioOutExt: s.audioOutExt,
            audioOutBitrate: s.audioOutBitrate
        };
        for (let i = 0; i < paths.length; i++) {
            const p = paths[i];
            try {
                const result = await window.electronAPI.ensurePlayableMedia(p, options);
                if (result.error) {
                    console.warn('Smart import error:', result.error);
                }
                const playable = result.playablePath || p;
                playablePaths.push(playable);
                if (result.remuxed) {
                    this.showNotification(`Remuxed audio to ${s.remuxAudioCodec.toUpperCase()} for: ${this.prettyNameFromPath(playable)}`, 'success');
                } else if (result.converted) {
                    const fmt = (s.audioOutExt || 'mp3').toUpperCase();
                    this.showNotification(`Converted to ${fmt}: ${this.prettyNameFromPath(playable)}`, 'success');
                }
            } catch (e) {
                console.error('Smart import failed for', p, e);
                playablePaths.push(p);
            }
        }

        // Autoplay the first item
        if (autoplayFirst && playablePaths.length > 0) {
            await this.loadVideo(playablePaths[0]);
        }

        // Add remaining to playlist
        const rest = autoplayFirst ? playablePaths.slice(1) : playablePaths;
        if (rest.length > 0) {
            this.addToPlaylist(rest);
        }

        this.setStatus('Media ready');
    }

    prettyNameFromPath(p) {
        try {
            return p.split(/[\\\/]/).pop();
        } catch {
            return p;
        }
    }

    // Override the existing video ended handler to support playlist
    onVideoEnded() {
        this.onPause();
        this.progressSlider.value = 100;
        
        // Auto-play next video in playlist
        if (this.currentPlaylistIndex < this.playlist.length - 1) {
            setTimeout(() => {
                this.playNext();
            }, 1000); // 1 second delay before next video
            this.setStatus('Playing next video...');
        } else {
            this.setStatus('Playlist completed');
        }
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '00:00';
        
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        
        if (hrs > 0) {
            return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        } else {
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
    }

    setStatus(message, showSpinner = false) {
        this.statusText.textContent = message;
        this.loadingSpinner.style.display = showSpinner ? 'block' : 'none';
    }

    // Trim functionality methods
    openTrimModal() {
        // Check if we have any video loaded (local file or YouTube)
        const hasVideo = this.currentVideoPath || this.isYouTubePlayerActive;
        const videoElement = this.isYouTubePlayerActive ? null : this.videoPlayer;
        
        if (!hasVideo) {
            this.showNotification('Please load a video first', 'error');
            return;
        }
        
        // For YouTube videos, inform user of limitation
        if (this.isYouTubePlayerActive) {
            this.showNotification('Trim function only works with local video files. Download the video first to use trim.', 'error');
            return;
        }
        
        // Remove hidden class and show modal
        this.trimModal.classList.remove('hidden');
        this.trimModal.style.display = 'flex';
        
        // Reset form
        this.trimStartTime.value = '00:00:00';
        this.trimEndTime.value = this.formatTimeForInput(videoElement?.duration || 0);
        this.trimVideoRadio.checked = true;
    }

    closeTrimModalDialog() {
        // Add hidden class and hide modal
        this.trimModal.classList.add('hidden');
        this.trimModal.style.display = 'none';
    }

    setCurrentTimeAsStart() {
        if (!this.videoPlayer.currentTime) return;
        this.trimStartTime.value = this.formatTimeForInput(this.videoPlayer.currentTime);
    }

    setCurrentTimeAsEnd() {
        if (!this.videoPlayer.currentTime) return;
        this.trimEndTime.value = this.formatTimeForInput(this.videoPlayer.currentTime);
    }

    formatTimeForInput(seconds) {
        if (isNaN(seconds)) return '00:00:00';
        
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    parseTimeInput(timeStr) {
        const parts = timeStr.split(':');
        if (parts.length === 3) {
            const hours = parseInt(parts[0]) || 0;
            const minutes = parseInt(parts[1]) || 0;
            const seconds = parseInt(parts[2]) || 0;
            return hours * 3600 + minutes * 60 + seconds;
        }
        return 0;
    }

    previewTrim() {
        const startTime = this.parseTimeInput(this.trimStartTime.value);
        const endTime = this.parseTimeInput(this.trimEndTime.value);
        
        if (startTime >= endTime) {
            this.showNotification('Start time must be before end time', 'error');
            return;
        }
        
        if (endTime > this.videoPlayer.duration) {
            this.showNotification('End time cannot exceed video duration', 'error');
            return;
        }
        
        // Jump to start time for preview
        this.videoPlayer.currentTime = startTime;
        this.videoPlayer.play();
        
        this.showNotification(`Preview: Playing from ${this.trimStartTime.value} to ${this.trimEndTime.value}`, 'success');
    }

    async executeTrim() {
        const startTime = this.trimStartTime.value;
        const endTime = this.trimEndTime.value;
        const extractAudioOnly = this.trimAudioRadio.checked;
        
        if (!startTime || !endTime) {
            this.showNotification('Please set both start and end times', 'error');
            return;
        }
        
        // Validate time format (should be HH:MM:SS)
        const timePattern = /^\d{2}:\d{2}:\d{2}$/;
        if (!timePattern.test(startTime) || !timePattern.test(endTime)) {
            this.showNotification('Please use HH:MM:SS format for times', 'error');
            return;
        }
        
        const startSeconds = this.parseTimeInput(startTime);
        const endSeconds = this.parseTimeInput(endTime);
        
        if (startSeconds >= endSeconds) {
            this.showNotification('Start time must be before end time', 'error');
            return;
        }
        
        if (endSeconds > this.videoPlayer.duration) {
            this.showNotification('End time cannot exceed video duration', 'error');
            return;
        }
        
        try {
            this.setStatus('Trimming video...', true);
            this.executeTrimBtn.disabled = true;
            
            // Generate output filename
            const inputPath = this.currentVideoPath;
            const pathObj = await window.electronAPI.getPathInfo(inputPath);
            const extension = extractAudioOnly ? '.mp3' : '.mp4';
            const timestamp = new Date().toISOString().replace(/[:]/g, '-').split('.')[0];
            const outputPath = `${pathObj.dir}/${pathObj.name}_trimmed_${timestamp}${extension}`;
            
            // Call trim API
            const outputFilePath = await window.electronAPI.trimVideo(
                inputPath,
                outputPath,
                startTime,
                endTime,
                extractAudioOnly
            );
            
            this.showNotification(`${extractAudioOnly ? 'Audio' : 'Video'} trimmed successfully!`, 'success');
            this.setStatus('Trim completed');
            
            // Add to playlist if it's a video
            if (!extractAudioOnly) {
                this.addToPlaylist(outputFilePath);
            }
            
            this.closeTrimModalDialog();
            
        } catch (error) {
            console.error('Trim error:', error);
            this.showNotification(`Trim failed: ${error.message}`, 'error');
            this.setStatus('Trim failed');
        } finally {
            this.executeTrimBtn.disabled = false;
            this.setStatus('');
        }
    }

    // Equalizer functionality methods
    initializeAudioContext() {
        try {
            // Create audio context if it doesn't exist
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                console.log('Audio context created');
            }

            // Always create gain node for master volume if it doesn't exist
            if (!this.gainNode) {
                this.gainNode = this.audioContext.createGain();
                console.log('Master gain node created');
            }

            // Create delay node for A/V sync adjustments (max 5s) if it doesn't exist
            if (!this.delayNode) {
                this.delayNode = this.audioContext.createDelay(5.0);
                this.updateAudioDelay((this.getUserSettings()||{}).audioDelayMs || 0);
                console.log('Delay node created');
            }

            // Create equalizer filter nodes if they don't exist
            if (!this.equalizerFilters || this.equalizerFilters.length === 0) {
                this.createEqualizerFilters();
                console.log('Equalizer filters created');
            }

            // Create source node from video element if available and not already created
            if (!this.sourceNode && this.videoPlayer) {
                this.sourceNode = this.audioContext.createMediaElementSource(this.videoPlayer);
                console.log('Audio source node created from video element');
                
                // Connect the audio chain now that we have a source
                this.rebuildAudioGraph();
            }
            
            // Apply any pending equalizer settings
            this.applyPendingEqualizerSettings();
            
            // If there's a current preset, reapply it
            if (this.currentPreset && this.equalizerPresets[this.currentPreset]) {
                this.applyStoredPreset(this.currentPreset);
            }
                
        } catch (error) {
            console.error('Error initializing audio context:', error);
            this.showNotification('Audio context initialization failed', 'error');
        }
    }

    createEqualizerFilters() {
        console.log('Creating professional equalizer filter chain...');
        this.equalizerFilters = [];
        
        // Create a comprehensive 10-band equalizer with proper filter types
        this.equalizerFrequencies.forEach((frequency, index) => {
            const filter = this.audioContext.createBiquadFilter();
            
            // Configure filter types for optimal frequency response
            if (index === 0) {
                // First band: Low shelf for sub-bass (32Hz)
                filter.type = 'lowshelf';
                filter.frequency.value = frequency;
                filter.Q.value = 0.7; // Gentle slope
            } else if (index === this.equalizerFrequencies.length - 1) {
                // Last band: High shelf for air/presence (16kHz)
                filter.type = 'highshelf';
                filter.frequency.value = frequency;
                filter.Q.value = 0.7; // Gentle slope
            } else {
                // Middle bands: Peaking filters for precise control
                filter.type = 'peaking';
                filter.frequency.value = frequency;
                // Adjust Q factor based on frequency range for musical response
                if (frequency < 200) {
                    filter.Q.value = 0.8; // Wider for bass frequencies
                } else if (frequency < 1000) {
                    filter.Q.value = 1.0; // Standard for midrange
                } else {
                    filter.Q.value = 1.2; // Slightly narrower for treble
                }
            }
            
            filter.gain.value = 0; // Start flat
            this.equalizerFilters.push(filter);
            
            console.log(`Created ${filter.type} filter for ${frequency}Hz with Q=${filter.Q.value}`);
        });
        
        // Create additional audio effect nodes
        this.createAudioEffectNodes();
    }

    createAudioEffectNodes() {
        console.log('Creating audio effect nodes...');
        
        // Bass enhancement filter (80Hz boost)
        this.bassFilter = this.audioContext.createBiquadFilter();
        this.bassFilter.type = 'lowshelf';
        this.bassFilter.frequency.value = 80;
        this.bassFilter.Q.value = 0.7;
        this.bassFilter.gain.value = 0;
        
        // Treble enhancement filter (8kHz boost)
        this.trebleFilter = this.audioContext.createBiquadFilter();
        this.trebleFilter.type = 'highshelf';
        this.trebleFilter.frequency.value = 8000;
        this.trebleFilter.Q.value = 0.7;
        this.trebleFilter.gain.value = 0;
        
        // Dynamic range compressor
        this.compressorNode = this.audioContext.createDynamicsCompressor();
        this.compressorNode.threshold.value = -24;    // Start compressing at -24dB
        this.compressorNode.knee.value = 30;          // Soft knee
        this.compressorNode.ratio.value = 3;          // 3:1 compression ratio
        this.compressorNode.attack.value = 0.003;     // 3ms attack
        this.compressorNode.release.value = 0.25;     // 250ms release
        
        // Convolver for reverb (we'll create an impulse response)
        this.reverbNode = this.audioContext.createConvolver();
        this.createReverbImpulse();
        
        // Reverb wet/dry gain nodes
        this.reverbGain = this.audioContext.createGain();
        this.reverbGain.gain.value = 0; // Start dry
        
        this.dryGain = this.audioContext.createGain();
        this.dryGain.gain.value = 1; // Full dry signal
        
        // Output mixer for reverb
        this.reverbMixer = this.audioContext.createGain();
        
        console.log('Audio effect nodes created successfully');
    }

    createReverbImpulse() {
        // Create a simple reverb impulse response
        const length = this.audioContext.sampleRate * 2; // 2 second reverb
        const impulse = this.audioContext.createBuffer(2, length, this.audioContext.sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                // Create exponentially decaying white noise
                const decay = Math.pow(1 - i / length, 2);
                channelData[i] = (Math.random() * 2 - 1) * decay * 0.5;
            }
        }
        
        this.reverbNode.buffer = impulse;
        console.log('Reverb impulse response generated');
    }

    applyPendingEqualizerSettings() {
        if (this.pendingEqualizerSettings) {
            Object.entries(this.pendingEqualizerSettings).forEach(([frequency, gain]) => {
                this.updateEqualizerBand(frequency, gain);
            });
            this.pendingEqualizerSettings = null;
        }
    }

    applyStoredPreset(presetName) {
        if (!this.equalizerPresets[presetName]) return;
        
        const preset = this.equalizerPresets[presetName];
        this.equalizerFrequencies.forEach((frequency, index) => {
            if (preset[index] !== undefined && this.equalizerFilters[index]) {
                this.equalizerFilters[index].gain.value = preset[index];
            }
        });
    }

    connectAudioNodes() {
        // Deprecated by rebuildAudioGraph; kept for backward compatibility
        this.rebuildAudioGraph();
    }

    rebuildAudioGraph() {
        if (!this.audioContext) {
            console.warn('No audio context available for graph rebuild');
            return;
        }

        console.log('=== REBUILDING AUDIO GRAPH ===');

        // Ensure we have at least the gain node
        if (!this.gainNode) {
            this.gainNode = this.audioContext.createGain();
        }

        // Disconnect everything safely
        this.disconnectAllNodes();

        if (!this.sourceNode) {
            console.log('No source node yet, audio graph prepared for future connection');
            return;
        }

        // Build professional audio chain with proper routing
        this.buildAudioChain();
        
        console.log('Audio graph rebuilt successfully');
        console.log('Chain: Source → EQ → Effects → Gain → Output');
    }

    disconnectAllNodes() {
        // Disconnect all nodes safely
        const nodesToDisconnect = [
            this.sourceNode,
            ...this.equalizerFilters || [],
            this.bassFilter,
            this.trebleFilter,
            this.compressorNode,
            this.gainNode,
            this.delayNode,
            this.reverbNode,
            this.reverbGain,
            this.dryGain,
            this.reverbMixer
        ];

        nodesToDisconnect.forEach(node => {
            if (node) {
                try { 
                    node.disconnect(); 
                } catch (e) { 
                    // Node might already be disconnected
                }
            }
        });
    }

    buildAudioChain() {
        let currentNode = this.sourceNode;
        
        console.log('Building audio chain with equalizer state:', this.isEqualizerEnabled ? 'ENABLED' : 'DISABLED');
        
        // Step 1: Connect equalizer chain if enabled
        if (this.isEqualizerEnabled && this.equalizerFilters && this.equalizerFilters.length > 0) {
            console.log('PROCESSING MODE: Connecting equalizer chain...');
            currentNode.connect(this.equalizerFilters[0]);
            
            // Chain equalizer filters together
            for (let i = 0; i < this.equalizerFilters.length - 1; i++) {
                this.equalizerFilters[i].connect(this.equalizerFilters[i + 1]);
            }
            
            currentNode = this.equalizerFilters[this.equalizerFilters.length - 1];
            console.log(`✅ Connected ${this.equalizerFilters.length} equalizer bands`);
        } else {
            console.log('🔀 BYPASS MODE: Equalizer bypassed - direct signal path');
        }
        
        // Step 2: Connect audio effects (also respects bypass state)
        currentNode = this.connectAudioEffects(currentNode);
        
        // Step 3: Connect to master gain
        currentNode.connect(this.gainNode);
        
        // Step 4: Connect to output (with optional delay)
        if (this.delayNode) {
            this.gainNode.connect(this.delayNode);
            this.delayNode.connect(this.audioContext.destination);
            console.log('Output: Gain → Delay → Destination');
        } else {
            this.gainNode.connect(this.audioContext.destination);
            console.log('Output: Gain → Destination');
        }
        
        // Log final signal path
        const mode = this.isEqualizerEnabled ? 'PROCESSING' : 'BYPASS';
        const path = this.isEqualizerEnabled 
            ? 'Source → EQ → Effects → Gain → Output' 
            : 'Source → Gain → Output (BYPASS)';
        console.log(`🎵 Audio Chain Complete [${mode}]: ${path}`);
    }

    connectAudioEffects(inputNode) {
        let currentNode = inputNode;
        
        // If equalizer is disabled, bypass all effects processing
        if (!this.isEqualizerEnabled) {
            console.log('BYPASS MODE: Skipping all audio effects processing');
            return currentNode;
        }
        
        console.log('PROCESSING MODE: Connecting audio effects...');
        
        // Connect bass enhancement if enabled
        if (this.bassFilter && this.bassFilter.gain.value !== 0) {
            currentNode.connect(this.bassFilter);
            currentNode = this.bassFilter;
            console.log('Connected bass filter');
        }
        
        // Connect treble enhancement if enabled
        if (this.trebleFilter && this.trebleFilter.gain.value !== 0) {
            currentNode.connect(this.trebleFilter);
            currentNode = this.trebleFilter;
            console.log('Connected treble filter');
        }
        
        // Connect compressor if enabled
        if (this.compressorNode && this.compressorNode.ratio.value > 1) {
            currentNode.connect(this.compressorNode);
            currentNode = this.compressorNode;
            console.log('Connected compressor');
        }
        
        // Connect reverb if enabled (parallel processing)
        if (this.reverbNode && this.reverbGain.gain.value > 0) {
            // Split signal for parallel reverb processing
            currentNode.connect(this.dryGain);  // Dry signal
            currentNode.connect(this.reverbNode);  // Wet signal
            this.reverbNode.connect(this.reverbGain);
            
            // Mix dry and wet signals
            this.dryGain.connect(this.reverbMixer);
            this.reverbGain.connect(this.reverbMixer);
            
            currentNode = this.reverbMixer;
            console.log('Connected reverb with parallel processing');
        }
        
        return currentNode;
    }

    setupPresetEventListeners() {
        console.log('=== SETTING UP PRESET EVENT LISTENERS ===');
        
        // Equalizer presets with event delegation for better reliability
        const presetContainer = document.querySelector('.preset-buttons');
        console.log('Preset container found:', !!presetContainer);
        console.log('Preset container element:', presetContainer);
        
        if (presetContainer) {
            // Remove any existing listeners to prevent duplicates
            const newPresetContainer = presetContainer.cloneNode(true);
            presetContainer.parentNode.replaceChild(newPresetContainer, presetContainer);
            
            // Count preset buttons
            const presetButtons = newPresetContainer.querySelectorAll('.preset-btn');
            console.log(`Found ${presetButtons.length} preset buttons:`, presetButtons);
            
            presetButtons.forEach((btn, index) => {
                console.log(`Button ${index}: dataset.preset="${btn.dataset.preset}", text="${btn.textContent.trim()}"`);
            });
            
            newPresetContainer.addEventListener('click', (e) => {
                console.log('=== PRESET CLICK EVENT ===');
                console.log('Event target:', e.target);
                console.log('Event target classes:', e.target.className);
                console.log('Event target dataset:', e.target.dataset);
                
                const presetBtn = e.target.closest('.preset-btn');
                console.log('Closest preset button:', presetBtn);
                console.log('Preset button dataset:', presetBtn ? presetBtn.dataset : 'null');
                
                if (presetBtn && presetBtn.dataset.preset) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log(`Calling applyEqualizerPreset with: "${presetBtn.dataset.preset}"`);
                    this.applyEqualizerPreset(presetBtn.dataset.preset);
                } else {
                    console.warn('Preset button or dataset.preset not found!');
                }
            });
            
            // Add keyboard support for presets
            newPresetContainer.addEventListener('keydown', (e) => {
                const presetBtn = e.target.closest('.preset-btn');
                if (presetBtn && presetBtn.dataset.preset && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log(`Keyboard activation of preset: "${presetBtn.dataset.preset}"`);
                    this.applyEqualizerPreset(presetBtn.dataset.preset);
                }
            });
            
            console.log('Preset event listeners set up successfully');
        } else {
            console.error('CRITICAL: .preset-buttons container not found!');
        }
    }

    setupAudioEffectsEventListeners() {
        // Get fresh references to audio effect elements (they might be in modal)
        const bassBoost = document.getElementById('bassBoost');
        const trebleBoost = document.getElementById('trebleBoost');
        const compressor = document.getElementById('compressor');
        const reverb = document.getElementById('reverb');
        
        console.log('Audio effects elements found:');
        console.log('- Bass Boost:', !!bassBoost, bassBoost);
        console.log('- Treble Boost:', !!trebleBoost, trebleBoost);
        console.log('- Compressor:', !!compressor, compressor);
        console.log('- Reverb:', !!reverb, reverb);
        
        if (bassBoost) {
            bassBoost.addEventListener('input', (e) => {
                console.log(`Bass boost changed to: ${e.target.value}`);
                this.updateAudioEffect('bass', e.target.value);
            });
            console.log('Bass boost event listener added');
        } else {
            console.error('Bass boost element not found!');
        }
        
        if (trebleBoost) {
            trebleBoost.addEventListener('input', (e) => {
                console.log(`Treble boost changed to: ${e.target.value}`);
                this.updateAudioEffect('treble', e.target.value);
            });
            console.log('Treble boost event listener added');
        } else {
            console.error('Treble boost element not found!');
        }
        
        if (compressor) {
            compressor.addEventListener('input', (e) => {
                console.log(`Compressor changed to: ${e.target.value}`);
                this.updateAudioEffect('compressor', e.target.value);
            });
            console.log('Compressor event listener added');
        } else {
            console.error('Compressor element not found!');
        }
        
        if (reverb) {
            reverb.addEventListener('input', (e) => {
                console.log(`Reverb changed to: ${e.target.value}`);
                this.updateAudioEffect('reverb', e.target.value);
            });
            console.log('Reverb event listener added');
        } else {
            console.error('Reverb element not found!');
        }
        
        console.log('Audio effects event listeners setup complete');
    }

    setupModalEventListeners() {
        console.log('=== SETTING UP MODAL EVENT LISTENERS ===');
        
        // Get fresh reference to close button
        const closeBtn = document.getElementById('closeEqualizerModal');
        console.log('Close button found:', !!closeBtn, closeBtn);
        
        if (closeBtn) {
            // Remove any existing listeners first
            const newCloseBtn = closeBtn.cloneNode(true);
            closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
            
            newCloseBtn.addEventListener('click', (e) => {
                console.log('=== CLOSE BUTTON CLICKED ===');
                e.preventDefault();
                e.stopPropagation();
                this.closeEqualizerModalDialog();
            });
            console.log('Close button event listener added');
        } else {
            console.error('CRITICAL: Close button not found!');
        }
        
        // Setup action buttons (Reset All, Save Preset, Toggle Equalizer)
        const resetBtn = document.getElementById('resetEqualizer');
        const saveBtn = document.getElementById('saveEqualizerPreset');
        const toggleBtn = document.getElementById('toggleEqualizer');
        
        console.log('Action buttons found:');
        console.log('- Reset button:', !!resetBtn, resetBtn);
        console.log('- Save button:', !!saveBtn, saveBtn);
        console.log('- Toggle button:', !!toggleBtn, toggleBtn);
        
        if (resetBtn) {
            resetBtn.addEventListener('click', (e) => {
                console.log('=== RESET EQUALIZER CLICKED ===');
                e.preventDefault();
                e.stopPropagation();
                this.resetEqualizerSettings();
            });
            console.log('Reset button event listener added');
        } else {
            console.error('Reset equalizer button not found!');
        }
        
        if (saveBtn) {
            saveBtn.addEventListener('click', (e) => {
                console.log('=== SAVE PRESET CLICKED ===');
                e.preventDefault();
                e.stopPropagation();
                this.saveCustomEqualizerPreset();
            });
            console.log('Save preset button event listener added');
        } else {
            console.error('Save preset button not found!');
        }
        
        if (toggleBtn) {
            toggleBtn.addEventListener('click', (e) => {
                console.log('=== TOGGLE EQUALIZER CLICKED ===');
                e.preventDefault();
                e.stopPropagation();
                this.toggleEqualizerState();
            });
            console.log('Toggle equalizer button event listener added');
        } else {
            console.error('Toggle equalizer button not found!');
        }
        
        // Also set up backdrop click to close
        if (this.equalizerModal) {
            this.equalizerModal.addEventListener('click', (e) => {
                if (e.target === this.equalizerModal) {
                    console.log('=== BACKDROP CLICKED ===');
                    this.closeEqualizerModalDialog();
                }
            });
            console.log('Backdrop click listener added');
        }
        
        // Setup Master Gain slider
        const masterGain = document.getElementById('masterGain');
        console.log('Master gain slider found:', !!masterGain, masterGain);
        
        if (masterGain) {
            masterGain.addEventListener('input', (e) => {
                console.log(`=== MASTER GAIN CHANGED ===`);
                console.log('New value:', e.target.value);
                this.updateMasterGain(e.target.value);
            });
            console.log('Master gain event listener added');
        } else {
            console.error('Master gain slider not found!');
        }
        
        // Setup EQ frequency band sliders
        const eqSliders = document.querySelectorAll('.eq-slider');
        console.log(`Found ${eqSliders.length} EQ sliders:`, eqSliders);
        
        eqSliders.forEach((slider, index) => {
            const frequency = slider.dataset.frequency;
            console.log(`Setting up EQ slider ${index}: ${frequency}Hz`);
            
            slider.addEventListener('input', (e) => {
                console.log(`=== EQ BAND CHANGED ===`);
                console.log(`Frequency: ${e.target.dataset.frequency}Hz, Value: ${e.target.value}dB`);
                this.updateEqualizerBand(e.target.dataset.frequency, e.target.value);
            });
        });
        
        if (eqSliders.length > 0) {
            console.log(`EQ sliders event listeners added for ${eqSliders.length} bands`);
        } else {
            console.error('No EQ sliders found!');
        }
        
        console.log('Modal event listeners setup complete');
    }

    openEqualizerModal() {
        console.log('=== OPENING EQUALIZER MODAL ===');
        console.log('equalizerModal element:', this.equalizerModal);
        
        if (!this.equalizerModal) {
            console.error('Equalizer modal element not found!');
            alert('Equalizer modal not found. Please check the HTML structure.');
            return;
        }
        
        // Ensure no other modal overlays are open above Equalizer
        try {
            if (this.settingsModal) this.settingsModal.classList.add('hidden');
            if (this.youtubeModal) this.youtubeModal.classList.add('hidden');
            if (this.instagramModal) this.instagramModal.classList.add('hidden');
        } catch (error) {
            console.warn('Error closing other modals:', error);
        }
        
        // Prepare audio context for equalizer functionality
        try {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                console.log('Audio context created for equalizer');
            } else {
                console.log('Audio context already exists');
            }
            
            // Initialize the full audio system
            this.initializeAudioContext();
            console.log('Full audio context initialization completed');
        } catch (error) {
            console.warn('Could not create audio context:', error);
        }
        
        // Show the equalizer modal
        this.equalizerModal.classList.remove('hidden');
        this.equalizerModal.style.display = 'flex';
        console.log('Equalizer modal should now be visible');
        
        // Setup modal event listeners (close button, backdrop click)
        this.setupModalEventListeners();
        
        // Setup preset event listeners now that modal is visible
        this.setupPresetEventListeners();
        
        // Setup audio effects event listeners now that modal is visible
        this.setupAudioEffectsEventListeners();
        
        this.updateEqualizerUI();
        
        console.log('Equalizer modal opened successfully');
        console.log('Current equalizer state:');
        console.log('- Enabled:', this.isEqualizerEnabled);
        console.log('- Audio context:', !!this.audioContext);
        console.log('- Filters count:', this.equalizerFilters ? this.equalizerFilters.length : 0);
        console.log('- Current preset:', this.currentPreset);
    }

    closeEqualizerModalDialog() {
        console.log('=== CLOSING EQUALIZER MODAL ===');
        if (this.equalizerModal) {
            this.equalizerModal.classList.add('hidden');
        } else {
            console.error('CRITICAL: equalizerModal element not found!');
        }
    }

    updateEqualizerUI() {
        // Update master gain display
        this.masterGainValue.textContent = `${parseFloat(this.masterGain.value).toFixed(1)} dB`;
        
        // Update band value displays
        document.querySelectorAll('.eq-slider').forEach(slider => {
            const valueSpan = slider.parentElement.querySelector('.band-value');
            valueSpan.textContent = `${parseFloat(slider.value).toFixed(1)} dB`;
        });
        
        // Update effect value displays
        this.updateEffectDisplay('bassBoost', this.bassBoost.value);
        this.updateEffectDisplay('trebleBoost', this.trebleBoost.value);
        this.updateEffectDisplay('compressor', this.compressor.value);
        this.updateEffectDisplay('reverb', this.reverb.value);
        
        // Update toggle button text and style
        const toggleBtn = document.getElementById('toggleEqualizer');
        if (toggleBtn) {
            toggleBtn.textContent = this.isEqualizerEnabled ? 'Disable Equalizer' : 'Enable Equalizer';
            toggleBtn.className = this.isEqualizerEnabled ? 'action-btn secondary' : 'action-btn primary';
        }
        
        // Visual feedback for bypass state
        const equalizerContent = document.querySelector('.equalizer-content');
        if (equalizerContent) {
            if (this.isEqualizerEnabled) {
                equalizerContent.style.opacity = '1';
                equalizerContent.style.filter = 'none';
            } else {
                equalizerContent.style.opacity = '0.5';
                equalizerContent.style.filter = 'grayscale(50%)';
            }
        }
        
        // Update equalizer button state
        if (this.equalizerBtn) {
            this.equalizerBtn.classList.toggle('equalizer-active', this.isEqualizerEnabled);
        }
        
        console.log('UI updated for equalizer state:', this.isEqualizerEnabled ? 'ENABLED' : 'DISABLED');
    }

    updateEffectDisplay(effectId, value) {
        const effectElement = document.getElementById(effectId);
        if (effectElement) {
            const valueSpan = effectElement.parentElement.querySelector('.effect-value');
            if (valueSpan) {
                valueSpan.textContent = parseFloat(value).toFixed(1);
            }
        }
    }

    updateMasterGain(value) {
        console.log(`=== UPDATING MASTER GAIN ===`);
        console.log('Input value:', value);
        console.log('Gain node available:', !!this.gainNode);
        console.log('Master gain value element available:', !!this.masterGainValue);
        
        const numericValue = parseFloat(value);
        console.log('Numeric value:', numericValue);
        
        if (this.gainNode) {
            // Convert dB to linear gain: dB = 20 * log10(gain)
            // So gain = 10^(dB/20)
            const linearGain = Math.pow(10, numericValue / 20);
            this.gainNode.gain.value = linearGain;
            console.log(`Master gain set: ${numericValue}dB = ${linearGain.toFixed(4)} linear`);
        } else {
            console.warn('No gain node available for master gain');
        }
        
        if (this.masterGainValue) {
            this.masterGainValue.textContent = `${numericValue.toFixed(1)} dB`;
            console.log('UI updated with value:', `${numericValue.toFixed(1)} dB`);
        } else {
            console.warn('Master gain value display element not found');
        }
        
        console.log('=== MASTER GAIN UPDATE COMPLETE ===');
    }

    updateEqualizerBand(frequency, gain) {
        console.log(`Updating equalizer band: ${frequency}Hz = ${gain}dB`);
        const freqIndex = this.equalizerFrequencies.indexOf(parseInt(frequency));
        console.log(`Frequency index: ${freqIndex}`);
        
        // Update the filter if available
        if (freqIndex !== -1 && this.equalizerFilters && this.equalizerFilters[freqIndex]) {
            this.equalizerFilters[freqIndex].gain.value = parseFloat(gain);
            console.log(`Applied gain ${gain} to filter ${freqIndex} (${frequency}Hz)`);
        } else {
            // Store the setting for when the audio context is ready
            if (!this.pendingEqualizerSettings) {
                this.pendingEqualizerSettings = {};
            }
            this.pendingEqualizerSettings[frequency] = parseFloat(gain);
            console.log(`Stored pending setting: ${frequency}Hz = ${gain}dB`);
        }
        
        // Update value display immediately regardless of audio context state
        const slider = document.querySelector(`[data-frequency="${frequency}"]`);
        if (slider) {
            const valueSpan = slider.parentElement.querySelector('.band-value');
            if (valueSpan) {
                valueSpan.textContent = `${parseFloat(gain).toFixed(1)} dB`;
                console.log(`Updated UI display for ${frequency}Hz: ${parseFloat(gain).toFixed(1)} dB`);
            }
        } else {
            console.warn(`Could not find slider for frequency ${frequency}Hz`);
        }
    }

    applyEqualizerPreset(presetName) {
        console.log('=== APPLYING EQUALIZER PRESET ===');
        console.log('Preset name:', presetName);
        console.log('Audio context exists:', !!this.audioContext);
        console.log('Equalizer filters exist:', !!this.equalizerFilters);
        console.log('Equalizer filters length:', this.equalizerFilters ? this.equalizerFilters.length : 0);
        console.log('Is equalizer enabled:', this.isEqualizerEnabled);
        
        if (!this.equalizerPresets[presetName]) {
            console.warn('Unknown preset:', presetName);
            this.showNotification(`Unknown preset: ${presetName}`, 'error');
            return;
        }
        
        // Ensure audio context and equalizer are ready
        try {
            console.log('Initializing audio context...');
            this.initializeAudioContext();
            console.log('Audio context initialized successfully');
        } catch (error) {
            console.warn('Audio context not ready, preset will apply when media loads:', error);
        }
        
        const preset = this.equalizerPresets[presetName];
        console.log('Preset values:', preset);
        
        // Update sliders and filters
        document.querySelectorAll('.eq-slider').forEach((slider, index) => {
            console.log(`Updating slider ${index}: frequency=${slider.dataset.frequency}, value=${preset[index]}`);
            if (preset[index] !== undefined) {
                slider.value = preset[index];
                // Update the band even if audio context isn't ready yet
                this.updateEqualizerBand(slider.dataset.frequency, preset[index]);
                
                // Update value display immediately
                const valueSpan = slider.parentElement.querySelector('.band-value');
                if (valueSpan) {
                    valueSpan.textContent = `${parseFloat(preset[index]).toFixed(1)} dB`;
                    console.log(`Updated display for ${slider.dataset.frequency}Hz to ${preset[index]} dB`);
                }
            }
        });
        
        // Update active preset button with proper ARIA states
        document.querySelectorAll('.preset-btn').forEach(btn => {
            const isActive = btn.dataset.preset === presetName;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            
            if (isActive) {
                console.log('Activated preset button:', btn.dataset.preset);
                // Add visual feedback for the selected preset
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 150);
            }
        });
        
        // Force enable equalizer if preset is applied
        if (!this.isEqualizerEnabled) {
            console.log('Enabling equalizer because preset was applied');
            this.toggleEqualizerState();
        } else {
            // Rebuild audio graph to apply changes
            console.log('Rebuilding audio graph with new preset');
            this.rebuildAudioGraph();
        }
        
        // Update UI to reflect changes
        this.updateEqualizerUI();
        
        // Store current preset for when media loads
        this.currentPreset = presetName;
        console.log('Stored current preset:', this.currentPreset);
        
        // Provide user feedback
        this.showNotification(`Applied "${presetName}" preset`, 'success');
        console.log('Preset applied successfully');
        
        // Announce to screen readers
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.style.position = 'absolute';
        announcement.style.left = '-10000px';
        announcement.textContent = `Equalizer preset "${presetName}" applied`;
        document.body.appendChild(announcement);
        setTimeout(() => document.body.removeChild(announcement), 1000);
        
        console.log('=== PRESET APPLICATION COMPLETE ===');
    }

    resetEqualizerSettings() {
        // Reset all frequency bands to 0
        document.querySelectorAll('.eq-slider').forEach(slider => {
            slider.value = 0;
            this.updateEqualizerBand(slider.dataset.frequency, 0);
        });
        
        // Reset master gain
        this.masterGain.value = 0;
        this.updateMasterGain(0);
        
        // Reset effects
        this.bassBoost.value = 0;
        this.trebleBoost.value = 0;
        this.compressor.value = 0;
        this.reverb.value = 0;
        
        // Apply flat preset
        this.applyEqualizerPreset('flat');
        
        this.updateEqualizerUI();
        this.showNotification('Equalizer reset to flat response', 'success');
    }

    saveCustomEqualizerPreset() {
        console.log('=== SAVING CUSTOM EQUALIZER PRESET ===');
        
        // Prompt user for preset name
        const presetName = prompt('Enter a name for your custom preset:', 'My Custom Preset');
        
        if (!presetName || presetName.trim() === '') {
            console.log('Save preset cancelled or no name provided');
            return;
        }
        
        const trimmedName = presetName.trim();
        console.log(`Creating custom preset: "${trimmedName}"`);
        
        // Collect current EQ settings
        const customPreset = [];
        document.querySelectorAll('.eq-slider').forEach(slider => {
            const value = parseFloat(slider.value);
            customPreset.push(value);
            console.log(`Band ${slider.dataset.frequency}Hz: ${value}dB`);
        });
        
        // Collect current effects settings
        const effectsSettings = {
            bass: this.bassBoost ? parseFloat(this.bassBoost.value) || 0 : 0,
            treble: this.trebleBoost ? parseFloat(this.trebleBoost.value) || 0 : 0,
            compressor: this.compressor ? parseFloat(this.compressor.value) || 0 : 0,
            reverb: this.reverb ? parseFloat(this.reverb.value) || 0 : 0,
            masterGain: this.masterGain ? parseFloat(this.masterGain.value) || 0 : 0
        };
        
        // Save to equalizer presets
        this.equalizerPresets[trimmedName.toLowerCase().replace(/\s+/g, '-')] = customPreset;
        
        console.log('Custom preset saved:', {
            name: trimmedName,
            frequencies: customPreset,
            effects: effectsSettings
        });
        
        // Try to save to localStorage for persistence
        try {
            const savedPresets = JSON.parse(localStorage.getItem('kymera-custom-presets') || '{}');
            savedPresets[trimmedName] = {
                frequencies: customPreset,
                effects: effectsSettings,
                created: new Date().toISOString()
            };
            localStorage.setItem('kymera-custom-presets', JSON.stringify(savedPresets));
            console.log('Custom preset saved to localStorage');
        } catch (error) {
            console.warn('Could not save to localStorage:', error);
        }
        
        this.showNotification(`Custom preset "${trimmedName}" saved successfully!`, 'success');
        
        // Optionally add the preset as a new button (would require UI modification)
        // For now, just show success message
        console.log('=== CUSTOM PRESET SAVE COMPLETE ===');
    }

    toggleEqualizerState() {
        console.log('=== TOGGLING EQUALIZER STATE ===');
        console.log('Current state:', this.isEqualizerEnabled ? 'ENABLED' : 'DISABLED');
        
        this.isEqualizerEnabled = !this.isEqualizerEnabled;
        
        console.log('New state:', this.isEqualizerEnabled ? 'ENABLED' : 'DISABLED');
        
        // Update button text dynamically
        const toggleBtn = document.getElementById('toggleEqualizer');
        if (toggleBtn) {
            toggleBtn.textContent = this.isEqualizerEnabled ? 'Disable Equalizer' : 'Enable Equalizer';
            toggleBtn.className = this.isEqualizerEnabled ? 'action-btn secondary' : 'action-btn primary';
        }
        
        // Always ensure audio context is initialized when enabling equalizer
        if (this.isEqualizerEnabled) {
            console.log('ENABLING equalizer processing...');
            this.initializeAudioContext();
            this.showNotification('🎛️ Equalizer enabled - Full audio processing active', 'success');
        } else {
            console.log('DISABLING equalizer processing...');
            this.showNotification('🔇 Equalizer disabled - Bypass mode active', 'info');
        }
        
        // Rebuild the audio graph with new bypass state
        console.log('Rebuilding audio graph for new bypass state...');
        this.rebuildAudioGraph();
        
        // Update UI to reflect the state
        this.updateEqualizerUI();
        
        console.log('=== EQUALIZER TOGGLE COMPLETE ===');
        console.log('Audio processing mode:', this.isEqualizerEnabled ? 'FULL PROCESSING' : 'BYPASS');
    }

    updateAudioEffect(effectType, value) {
        console.log(`Updating audio effect: ${effectType} = ${value}`);
        
        // Ensure audio context and effect nodes exist
        if (!this.audioContext) {
            console.warn('Audio context not available for effects');
            return;
        }

        const numericValue = parseFloat(value);
        
        switch (effectType) {
            case 'bass':
                if (this.bassFilter) {
                    // Bass boost: 0-10 range maps to 0-12dB gain at 80Hz
                    this.bassFilter.gain.value = (numericValue / 10) * 12;
                    console.log(`Bass boost set to ${this.bassFilter.gain.value.toFixed(1)}dB`);
                } else if (this.equalizerFilters && this.equalizerFilters[0]) {
                    // Fallback to first EQ band
                    this.equalizerFilters[0].gain.value = numericValue;
                }
                break;
                
            case 'treble':
                if (this.trebleFilter) {
                    // Treble boost: 0-10 range maps to 0-8dB gain at 8kHz
                    this.trebleFilter.gain.value = (numericValue / 10) * 8;
                    console.log(`Treble boost set to ${this.trebleFilter.gain.value.toFixed(1)}dB`);
                } else if (this.equalizerFilters && this.equalizerFilters.length > 0) {
                    // Fallback to last EQ band
                    const lastFilter = this.equalizerFilters[this.equalizerFilters.length - 1];
                    lastFilter.gain.value = numericValue;
                }
                break;
                
            case 'compressor':
                if (this.compressorNode) {
                    // Compressor: 0-10 range maps to compression ratio 1:1 to 10:1
                    const ratio = 1 + (numericValue / 10) * 9; // 1 to 10
                    this.compressorNode.ratio.value = ratio;
                    
                    // Adjust threshold based on ratio for musical response
                    const threshold = -40 + (numericValue / 10) * 20; // -40dB to -20dB
                    this.compressorNode.threshold.value = threshold;
                    
                    console.log(`Compressor: ratio=${ratio.toFixed(1)}:1, threshold=${threshold.toFixed(1)}dB`);
                } else {
                    // Fallback to gain reduction simulation
                    if (this.gainNode) {
                        const compressionAmount = numericValue / 10;
                        this.gainNode.gain.value = Math.max(0.1, 1 - compressionAmount * 0.5);
                    }
                }
                break;
                
            case 'reverb':
                if (this.reverbGain && this.dryGain) {
                    // Reverb: 0-10 range maps to wet/dry mix
                    const wetAmount = numericValue / 10; // 0 to 1
                    const dryAmount = 1 - (wetAmount * 0.5); // Keep some dry signal
                    
                    this.reverbGain.gain.value = wetAmount * 0.3; // Scale down reverb level
                    this.dryGain.gain.value = dryAmount;
                    
                    console.log(`Reverb: wet=${(wetAmount * 100).toFixed(0)}%, dry=${(dryAmount * 100).toFixed(0)}%`);
                } else {
                    console.log(`Reverb effect set to: ${value} (reverb node not available)`);
                }
                break;
                
            default:
                console.warn(`Unknown effect type: ${effectType}`);
        }
        
        // Update UI display
        this.updateEffectDisplay(effectType === 'bass' ? 'bassBoost' : 
                                effectType === 'treble' ? 'trebleBoost' : effectType, value);
        
        // Rebuild audio graph to ensure all connections are proper
        if (this.sourceNode) {
            this.rebuildAudioGraph();
        }
    }

    updateAudioDelay(ms) {
        const clamped = Math.max(0, Math.min(5000, parseInt(ms, 10) || 0));
        if (this.delayNode) {
            try { this.delayNode.delayTime.value = clamped / 1000.0; } catch {}
        }
    }

    startKeepAliveTone() {
        try {
            if (!this.audioContext) return;
            if (this.keepAliveOsc) return; // already running
            const osc = this.audioContext.createOscillator();
            const g = this.audioContext.createGain();
            const dest = this.audioContext.createMediaStreamDestination();
            g.gain.value = 0.001; // ~ -60 dB, effectively inaudible
            osc.type = 'sine';
            osc.frequency.value = 18000; // very high freq
            osc.connect(g).connect(dest);

            // Create a hidden audio element to own the sink
            if (!this.keepAliveAudioEl) {
                const a = document.createElement('audio');
                a.style.display = 'none';
                document.body.appendChild(a);
                this.keepAliveAudioEl = a;
            }
            this.keepAliveAudioEl.srcObject = dest.stream;
            const s = this.getUserSettings();
            if (typeof this.keepAliveAudioEl.setSinkId === 'function' && s.audioOutputDeviceId) {
                this.keepAliveAudioEl.setSinkId(s.audioOutputDeviceId === 'default' ? '' : s.audioOutputDeviceId).catch(() => {});
            }
            this.keepAliveAudioEl.play().catch(() => {});

            osc.start();
            this.keepAliveOsc = osc;
            this.keepAliveGain = g;
            this.keepAliveDest = dest;
        } catch (e) {
            console.warn('Keep-alive start failed:', e);
        }
    }

    stopKeepAliveTone() {
        try {
            if (this.keepAliveOsc) {
                this.keepAliveOsc.stop();
                try { this.keepAliveOsc.disconnect(); } catch {}
                this.keepAliveOsc = null;
            }
            if (this.keepAliveGain) {
                try { this.keepAliveGain.disconnect(); } catch {}
                this.keepAliveGain = null;
            }
            if (this.keepAliveDest) {
                try { this.keepAliveDest.disconnect(); } catch {}
                this.keepAliveDest = null;
            }
            if (this.keepAliveAudioEl) {
                try { this.keepAliveAudioEl.pause(); } catch {}
                try { this.keepAliveAudioEl.srcObject = null; } catch {}
                // Keep element for reuse
            }
        } catch (e) {
            console.warn('Keep-alive stop failed:', e);
        }
    }

    setupSettingsEventListeners() {
        // Tab switching (single delegated handler)
        const tabsContainer = document.querySelector('.settings-tabs');
        if (tabsContainer && !this._tabsBound) {
            tabsContainer.addEventListener('click', (e) => {
                const button = e.target && e.target.closest ? e.target.closest('.tab-btn') : null;
                if (!button) return;
                e.preventDefault();
                const targetTab = button.dataset.tab;
                if (targetTab) this.switchTab(targetTab);
            });
            tabsContainer.addEventListener('keydown', (e) => {
                const button = e.target && e.target.closest ? e.target.closest('.tab-btn') : null;
                if (!button) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const targetTab = button.dataset.tab;
                    if (targetTab) this.switchTab(targetTab);
                }
            });
            this._tabsBound = true;
        }
        
        // Video Settings
    const videoQualitySelect = document.getElementById('defaultVideoQuality');
        if (videoQualitySelect) {
            videoQualitySelect.addEventListener('change', (e) => {
                this.saveUserSettings({ defaultVideoQuality: e.target.value });
            });
        }
        
    const hardwareDecodingCheckbox = document.getElementById('enableHardwareDecoding');
        if (hardwareDecodingCheckbox) {
            hardwareDecodingCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableHardwareDecoding: e.target.checked });
            });
        }
        
    const hdrProcessingCheckbox = document.getElementById('enableHDRProcessing');
        if (hdrProcessingCheckbox) {
            hdrProcessingCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableHDRProcessing: e.target.checked });
            });
        }
        
    const scalingModeSelect = document.getElementById('videoScalingMode');
        if (scalingModeSelect) {
            scalingModeSelect.addEventListener('change', (e) => {
                this.saveUserSettings({ videoScalingMode: e.target.value });
                this.applyVideoScaling(e.target.value);
            });
        }
        
    const backgroundColorInput = document.getElementById('videoBackgroundColor');
        if (backgroundColorInput) {
            backgroundColorInput.addEventListener('change', (e) => {
                this.saveUserSettings({ videoBackgroundColor: e.target.value });
                this.applyVideoBackground(e.target.value);
            });
        }
        
    const videoInfoCheckbox = document.getElementById('enableVideoInfo');
        if (videoInfoCheckbox) {
            videoInfoCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableVideoInfo: e.target.checked });
            });
        }
        
    const subtitlesCheckbox = document.getElementById('enableSubtitles');
        if (subtitlesCheckbox) {
            subtitlesCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableSubtitles: e.target.checked });
            });
        }
        
        // Video filters with live updates
    ['videoBrightness', 'videoContrast', 'videoSaturation', 'videoHue'].forEach(id => {
            const slider = document.getElementById(id);
            if (slider) {
                slider.addEventListener('input', (e) => {
            const settings = {};
            settings[id] = parseInt(e.target.value);
            this.saveUserSettings(settings);
                    this.updateRangeDisplays();
                });
            }
        });
        
        // Audio Settings
    const masterVolumeSlider = document.getElementById('masterVolume');
        if (masterVolumeSlider) {
            masterVolumeSlider.addEventListener('input', (e) => {
                this.saveUserSettings({ masterVolume: parseInt(e.target.value) });
                this.updateRangeDisplays();
            });
        }
        
    const volumeBoostCheckbox = document.getElementById('enableVolumeBoost');
        if (volumeBoostCheckbox) {
            volumeBoostCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableVolumeBoost: e.target.checked });
            });
        }
        
    const normalizationCheckbox = document.getElementById('enableNormalization');
        if (normalizationCheckbox) {
            normalizationCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableNormalization: e.target.checked });
            });
        }
        
    const bassBoostSlider = document.getElementById('bassBoostSlider');
        if (bassBoostSlider) {
            bassBoostSlider.addEventListener('input', (e) => {
                this.saveUserSettings({ bassBoost: parseInt(e.target.value) });
                this.updateRangeDisplays();
            });
        }
        
    const trebleBoostSlider = document.getElementById('trebleBoostSlider');
        if (trebleBoostSlider) {
            trebleBoostSlider.addEventListener('input', (e) => {
                this.saveUserSettings({ trebleBoost: parseInt(e.target.value) });
                this.updateRangeDisplays();
            });
        }
        
    const spatialAudioCheckbox = document.getElementById('enableSpatialAudio');
        if (spatialAudioCheckbox) {
            spatialAudioCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableSpatialAudio: e.target.checked });
            });
        }
        
        // Audio device selects
    const audioDevice1Select = document.getElementById('audioOutputSelect');
        if (audioDevice1Select) {
            audioDevice1Select.addEventListener('change', async (e) => {
                this.saveUserSettings({ audioOutputDeviceId: e.target.value });
                await this.applyAudioDeviceSettings();
            });
        }
        // Bluetooth tab selects
        const btDevice1Select = document.getElementById('bluetoothAudioOutputSelect');
        if (btDevice1Select) {
            btDevice1Select.addEventListener('change', async (e) => {
                this.saveUserSettings({ audioOutputDeviceId: e.target.value });
                await this.applyAudioDeviceSettings();
            });
        }
        const btDevice2Select = document.getElementById('bluetoothAudioOutputSelect2');
        if (btDevice2Select) {
            btDevice2Select.addEventListener('change', async (e) => {
                this.saveUserSettings({ audioOutputDeviceId2: e.target.value });
                await this.applyDualOutputRouting();
            });
        }
        
        // Audio delay sliders
    const audioDelaySlider = document.getElementById('audioDelayMs');
        if (audioDelaySlider) {
            audioDelaySlider.addEventListener('input', (e) => {
                this.saveUserSettings({ audioDelayMs: parseInt(e.target.value) });
                this.updateRangeDisplays();
                this.applyAudioDelaySettings();
            });
        }
        
    const audioDelay2Slider = document.getElementById('bluetoothAudioDelayMs2');
        if (audioDelay2Slider) {
            audioDelay2Slider.addEventListener('input', (e) => {
                this.saveUserSettings({ audioDelayMs2: parseInt(e.target.value) });
                this.updateRangeDisplays();
                this.applyDualOutputRouting();
            });
        }
        
        // Bluetooth Settings
    const dualOutputCheckbox = document.getElementById('dualOutputEnabled');
        if (dualOutputCheckbox) {
            dualOutputCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ dualOutputEnabled: e.target.checked });
                this.applyDualOutputRouting();
            });
        }
        
    const keepAliveCheckbox = document.getElementById('bluetoothKeepAlive');
        if (keepAliveCheckbox) {
            keepAliveCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ keepBluetoothAlive: e.target.checked });
            });
        }
        
    const autoReconnectCheckbox = document.getElementById('autoReconnectBluetooth');
        if (autoReconnectCheckbox) {
            autoReconnectCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ autoReconnectBluetooth: e.target.checked });
            });
        }
        
        // Smart Import Settings
    const remuxCheckbox = document.getElementById('enableSmartRemux');
        if (remuxCheckbox) {
            remuxCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableSmartRemux: e.target.checked });
            });
        }
        
    const remuxCodecSelect = document.getElementById('remuxAudioCodec');
        if (remuxCodecSelect) {
            remuxCodecSelect.addEventListener('change', (e) => {
                this.saveUserSettings({ remuxAudioCodec: e.target.value });
            });
        }
        
    const remuxBitrateSelect = document.getElementById('remuxAudioBitrate');
        if (remuxBitrateSelect) {
            remuxBitrateSelect.addEventListener('change', (e) => {
                this.saveUserSettings({ remuxAudioBitrate: e.target.value });
            });
        }
        
    const remuxContainerSelect = document.getElementById('remuxContainer');
        if (remuxContainerSelect) {
            remuxContainerSelect.addEventListener('change', (e) => {
                this.saveUserSettings({ remuxContainer: e.target.value });
            });
        }
        
    const convertCheckbox = document.getElementById('enableSmartAudioConvert');
        if (convertCheckbox) {
            convertCheckbox.addEventListener('change', (e) => {
                this.saveUserSettings({ enableSmartAudioConvert: e.target.checked });
            });
        }
        
    const audioExtSelect = document.getElementById('audioOutExt');
        if (audioExtSelect) {
            audioExtSelect.addEventListener('change', (e) => {
                this.saveUserSettings({ audioOutExt: e.target.value });
            });
        }
        
    const audioBitrateSelect = document.getElementById('audioOutBitrate');
        if (audioBitrateSelect) {
            audioBitrateSelect.addEventListener('change', (e) => {
                this.saveUserSettings({ audioOutBitrate: e.target.value });
            });
        }
        
        // Action buttons
        const exportButton = document.getElementById('exportSettings');
        if (exportButton) {
            exportButton.addEventListener('click', () => {
                this.exportSettings();
            });
        }
        
        const importButton = document.getElementById('importSettings');
        if (importButton) {
            importButton.addEventListener('click', () => {
                this.importSettings();
            });
        }
        
        const resetButton = document.getElementById('resetAllSettings');
        if (resetButton) {
            resetButton.addEventListener('click', () => {
                this.resetSettings();
            });
        }

        const saveButton = document.getElementById('saveSettings');
        if (saveButton) {
            saveButton.addEventListener('click', () => {
                // Settings are saved on change; just close
                this.closeSettingsModal();
            });
        }
        const closeButton = document.getElementById('closeSettings');
        if (closeButton) {
            closeButton.addEventListener('click', () => this.closeSettingsModal());
        }

        const refreshDevicesButton = document.getElementById('refreshAudioDevicesBtn');
        if (refreshDevicesButton) {
            refreshDevicesButton.addEventListener('click', () => this.populateAudioDevices());
        }
        const testAudioButton = document.getElementById('testAudioOutputBtn');
        if (testAudioButton) {
            testAudioButton.addEventListener('click', async () => {
                try {
                    const select = document.getElementById('audioOutputSelect');
                    const deviceId = select ? select.value : 'default';
                    await this.playTestToneForDevice(deviceId, 880);
                } catch (e) {
                    console.error('Test tone failed:', e);
                    this.showNotification('Test audio failed', 'error');
                }
            });
        }

        // Bluetooth tab: refresh, test, pair, open system
        const refreshBt1 = document.getElementById('refreshBluetoothDevicesBtn');
        if (refreshBt1) {
            refreshBt1.addEventListener('click', () => {
                this.populateAudioDevices();
                this.updateBluetoothStatus();
            });
        }
        const refreshBt2 = document.getElementById('refreshBluetoothDevicesBtn2');
        if (refreshBt2) {
            refreshBt2.addEventListener('click', () => {
                this.populateAudioDevices();
                this.updateBluetoothStatus();
            });
        }
        const testBt1 = document.getElementById('testBluetoothOutputBtn');
        if (testBt1) {
            testBt1.addEventListener('click', async () => {
                const sel = document.getElementById('bluetoothAudioOutputSelect');
                const deviceId = sel ? sel.value : 'default';
                await this.playTestToneForDevice(deviceId, 880);
            });
        }
        const testBt2 = document.getElementById('testBluetoothOutputBtn2');
        if (testBt2) {
            testBt2.addEventListener('click', async () => {
                const sel = document.getElementById('bluetoothAudioOutputSelect2');
                const deviceId = sel ? sel.value : 'default';
                await this.playTestToneForDevice(deviceId, 660);
            });
        }
        const pairBtn = document.getElementById('pairBluetoothDeviceBtn');
        if (pairBtn && window.electronAPI && window.electronAPI.openSystemSettings) {
            pairBtn.addEventListener('click', () => window.electronAPI.openSystemSettings('bluetooth'));
        }
        const openBtSystem = document.getElementById('openBluetoothSystemBtn');
        if (openBtSystem && window.electronAPI && window.electronAPI.openSystemSettings) {
            openBtSystem.addEventListener('click', () => window.electronAPI.openSystemSettings('bluetooth'));
        }
        const openSoundSystem = document.getElementById('openSoundSystemBtn');
        if (openSoundSystem && window.electronAPI && window.electronAPI.openSystemSettings) {
            openSoundSystem.addEventListener('click', () => window.electronAPI.openSystemSettings('sound'));
        }
    }
    
    async applyAudioDeviceSettings() {
        const s = this.getUserSettings();
        if (s && s.audioOutputDeviceId) {
            await this.setAudioOutputDevice(s.audioOutputDeviceId);
        }
        await this.applyDualOutputRouting();
    }

    applyAudioDelaySettings() {
        const s = this.getUserSettings();
        this.updateAudioDelay(s.audioDelayMs || 0);
        // Secondary delay handled inside applyDualOutputRouting
        this.applyDualOutputRouting();
    }

    async playTestToneForDevice(deviceId, frequency = 880) {
        try {
            this.initializeAudioContext();
            const ctx = this.audioContext;
            if (!ctx) throw new Error('AudioContext not available');
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            gain.gain.value = 0.05;
            osc.type = 'sine';
            osc.frequency.value = frequency;
            const dest = ctx.createMediaStreamDestination();
            osc.connect(gain).connect(dest);

            const a = document.createElement('audio');
            a.style.display = 'none';
            document.body.appendChild(a);
            a.srcObject = dest.stream;
            if (typeof a.setSinkId === 'function') {
                await a.setSinkId(deviceId === 'default' ? '' : deviceId).catch(() => {});
            }
            await a.play().catch(() => {});
            osc.start();
            setTimeout(() => {
                try { osc.stop(); } catch {}
                try { a.pause(); } catch {}
                try { a.srcObject = null; } catch {}
                try { a.remove(); } catch {}
            }, 400);
        } catch (e) {
            console.warn('playTestToneForDevice failed:', e);
            throw e;
        }
    }
    

    applyVideoScaling(mode) {
        const video = this.videoPlayer;
        if (!video) return;
        
        video.style.objectFit = mode;
    }

    applyVideoBackground(color) {
        const videoContainer = this.videoContainer;
        if (!videoContainer) return;
        
        videoContainer.style.backgroundColor = color;
    }

    exportSettings() {
        try {
            const settings = this.getUserSettings();
            const dataStr = JSON.stringify(settings, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = 'kymera-settings.json';
            link.click();
            
            this.showNotification('Settings exported successfully', 'success');
        } catch (error) {
            this.showNotification('Failed to export settings', 'error');
            console.error('Export error:', error);
        }
    }

    async importSettings() {
        try {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            
            input.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                
                try {
                    const text = await file.text();
                    const settings = JSON.parse(text);
                    
                    this.saveUserSettings(settings);
                    this.populateSettings();
                    this.showNotification('Settings imported successfully', 'success');
                } catch (error) {
                    this.showNotification('Failed to import settings file', 'error');
                    console.error('Import error:', error);
                }
            });
            
            input.click();
        } catch (error) {
            this.showNotification('Failed to import settings', 'error');
            console.error('Import error:', error);
        }
    }

    resetSettings() {
        if (confirm('Are you sure you want to reset all settings to defaults? This cannot be undone.')) {
            try {
                localStorage.removeItem('kymera_settings');
                this.populateSettings();
                this.showNotification('Settings reset to defaults', 'success');
            } catch (error) {
                this.showNotification('Failed to reset settings', 'error');
                console.error('Reset error:', error);
            }
        }
    }

    async requestBluetoothPairing() {
        try {
            if (!navigator.bluetooth) {
                this.showNotification('Bluetooth not supported on this device', 'error');
                return;
            }
            
            const device = await navigator.bluetooth.requestDevice({
                acceptAllDevices: true,
                optionalServices: ['battery_service']
            });
            
            if (device) {
                this.showNotification(`Paired with ${device.name || 'Unknown Device'}`, 'success');
                // Refresh device list
                setTimeout(() => this.populateAudioDevices(), 1000);
            }
        } catch (error) {
            if (error.name !== 'NotFoundError') {
                this.showNotification('Failed to pair Bluetooth device', 'error');
                console.error('Bluetooth pairing error:', error);
            }
        }
    }
}

// Initialize the video player when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.videoPlayer = new VideoPlayerController();
});
