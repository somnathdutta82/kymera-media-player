// Video Player Controller
class VideoPlayerController {
    constructor() {
        this.videoPlayer = document.getElementById('videoPlayer');
        this.video = this.videoPlayer; // Add reference for easier access
        this.dropZone = document.getElementById('dropZone');
        this.videoContainer = document.getElementById('videoContainer');
        this.videoInfo = document.getElementById('videoInfo');
        
        // Control elements
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.fullscreenBtn = document.getElementById('fullscreenBtn');
        this.recordBtn = document.getElementById('recordBtn');
        this.trimBtn = document.getElementById('trimBtn');
        this.muteBtn = document.getElementById('muteBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.progressSlider = document.getElementById('progressSlider');
        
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
        this.setCurrentStartBtn = document.getElementById('setCurrentStartBtn');
        this.setCurrentEndBtn = document.getElementById('setCurrentEndBtn');
        this.trimVideoRadio = document.getElementById('trimVideo');
        this.trimAudioRadio = document.getElementById('trimAudio');
        this.previewTrimBtn = document.getElementById('previewTrimBtn');
        this.executeTrimBtn = document.getElementById('executeTrimBtn');
        
        // Equalizer elements
        this.equalizerBtn = document.getElementById('equalizerBtn');
        this.equalizerModal = document.getElementById('equalizerModal');
        this.closeEqualizerModal = document.getElementById('closeEqualizerModal');
        this.masterGain = document.getElementById('masterGain');
        this.masterGainValue = document.getElementById('masterGainValue');
        this.resetEqualizer = document.getElementById('resetEqualizer');
        this.saveEqualizerPreset = document.getElementById('saveEqualizerPreset');
        this.toggleEqualizer = document.getElementById('toggleEqualizer');
        this.bassBoost = document.getElementById('bassBoost');
        this.trebleBoost = document.getElementById('trebleBoost');
        this.compressor = document.getElementById('compressor');
        this.reverb = document.getElementById('reverb');
        
        // Video info elements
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
        
        // Equalizer state
        this.audioContext = null;
        this.sourceNode = null;
        this.gainNode = null;
        this.equalizerFilters = [];
        this.isEqualizerEnabled = false;
        this.equalizerPresets = {
            flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            rock: [3, 2, -1, -2, 1, 2, 3, 4, 4, 3],
            pop: [2, 1, 0, 1, 2, 2, 1, 0, 1, 2],
            jazz: [2, 1, 0, 1, 2, 1, 0, 1, 2, 3],
            classical: [3, 2, 1, 0, -1, -1, 0, 1, 2, 3],
            'bass-boost': [6, 4, 2, 0, -1, -1, 0, 1, 2, 3],
            'vocal-boost': [0, -1, -2, 0, 2, 4, 4, 3, 1, 0],
            electronic: [4, 3, 0, -2, 0, 2, 3, 4, 4, 3]
        };
        this.equalizerFrequencies = [32, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
        
        // Recording state
        this.mediaRecorder = null;
        this.recordedChunks = [];
        this.isRecording = false;
        this.isSaving = false;
        this.recordIcon = document.getElementById('recordIcon');
        this.recordingIcon = document.getElementById('recordingIcon');
        
        // Playlist state
        this.playlist = [];
        this.currentPlaylistIndex = -1;
        this.isPlaylistCollapsed = false;
        
        this.initializeEventListeners();
        this.initializeElectronListeners();
    }

    initializeEventListeners() {
        // Playback controls
        this.playPauseBtn.addEventListener('click', () => this.togglePlayback());
        this.stopBtn.addEventListener('click', () => this.stopPlayback());
        this.prevBtn.addEventListener('click', () => this.playPrevious());
        this.nextBtn.addEventListener('click', () => this.playNext());
        this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        this.recordBtn.addEventListener('click', () => this.toggleRecording());
        this.trimBtn.addEventListener('click', () => this.openTrimModal());
        this.equalizerBtn.addEventListener('click', () => this.openEqualizerModal());
        
        // Playlist controls
        this.togglePlaylistBtn.addEventListener('click', () => this.togglePlaylist());
        this.mainTogglePlaylistBtn.addEventListener('click', () => this.togglePlaylist());
        this.youtubeSearchBtn.addEventListener('click', () => this.openYoutubeSearch());
        this.instagramSearchBtn.addEventListener('click', () => this.openInstagramSearch());
        this.settingsBtn.addEventListener('click', () => this.openSettings());
        this.clearPlaylistBtn.addEventListener('click', () => this.clearPlaylist());
        
        // Volume controls
        this.muteBtn.addEventListener('click', () => this.toggleMute());
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // Progress controls
        this.progressSlider.addEventListener('input', (e) => this.seek(e.target.value));
        this.progressSlider.addEventListener('mousedown', () => this.isUserSeeking = true);
        this.progressSlider.addEventListener('mouseup', () => this.isUserSeeking = false);
        
        // Video events
        this.videoPlayer.addEventListener('loadedmetadata', () => this.onVideoLoaded());
        this.videoPlayer.addEventListener('timeupdate', () => this.onTimeUpdate());
        this.videoPlayer.addEventListener('ended', () => this.onVideoEnded());
        this.videoPlayer.addEventListener('play', () => this.onPlay());
        this.videoPlayer.addEventListener('pause', () => this.onPause());
        this.videoPlayer.addEventListener('error', (e) => this.onVideoError(e));
        
        // Drag and drop
        this.dropZone.addEventListener('dragover', (e) => this.onDragOver(e));
        this.dropZone.addEventListener('dragleave', (e) => this.onDragLeave(e));
        this.dropZone.addEventListener('drop', (e) => this.onDrop(e));
        
        // Playlist drag and drop
        this.playlistDropZone.addEventListener('dragover', (e) => this.onPlaylistDragOver(e));
        this.playlistDropZone.addEventListener('dragleave', (e) => this.onPlaylistDragLeave(e));
        this.playlistDropZone.addEventListener('drop', (e) => this.onPlaylistDrop(e));
        
        // YouTube modal event listeners
        this.closeYoutubeModal.addEventListener('click', () => this.closeYoutubeSearchModal());
        this.youtubeModal.addEventListener('click', (e) => {
            if (e.target === this.youtubeModal) this.closeYoutubeSearchModal();
        });
        this.searchButton.addEventListener('click', () => this.searchYoutube());
        this.youtubeSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchYoutube();
        });
        
        // Instagram modal event listeners
    this.closeInstagramModalBtn.addEventListener('click', () => this.closeInstagramModal());
        this.instagramModal.addEventListener('click', (e) => {
            if (e.target === this.instagramModal) this.closeInstagramModal();
        });
        this.instagramDownloadButton.addEventListener('click', () => this.downloadInstagramContent());
        this.instagramUrlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.downloadInstagramContent();
        });
        
        // Trim modal event listeners
        this.closeTrimModal.addEventListener('click', () => this.closeTrimModalDialog());
        this.trimModal.addEventListener('click', (e) => {
            if (e.target === this.trimModal) this.closeTrimModalDialog();
        });
        this.setCurrentStartBtn.addEventListener('click', () => this.setCurrentTimeAsStart());
        this.setCurrentEndBtn.addEventListener('click', () => this.setCurrentTimeAsEnd());
        this.previewTrimBtn.addEventListener('click', () => this.previewTrim());
        this.executeTrimBtn.addEventListener('click', () => this.executeTrim());
        
        // Equalizer modal event listeners
        this.closeEqualizerModal.addEventListener('click', () => this.closeEqualizerModalDialog());
        this.equalizerModal.addEventListener('click', (e) => {
            if (e.target === this.equalizerModal) this.closeEqualizerModalDialog();
        });
        this.resetEqualizer.addEventListener('click', () => this.resetEqualizerSettings());
        this.toggleEqualizer.addEventListener('click', () => this.toggleEqualizerState());
        this.masterGain.addEventListener('input', (e) => this.updateMasterGain(e.target.value));
        
        // Equalizer frequency bands
        document.querySelectorAll('.eq-slider').forEach(slider => {
            slider.addEventListener('input', (e) => this.updateEqualizerBand(e.target.dataset.frequency, e.target.value));
        });
        
        // Equalizer presets
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.applyEqualizerPreset(e.target.dataset.preset));
        });
        
        // Audio effects
        this.bassBoost.addEventListener('input', (e) => this.updateAudioEffect('bass', e.target.value));
        this.trebleBoost.addEventListener('input', (e) => this.updateAudioEffect('treble', e.target.value));
        this.compressor.addEventListener('input', (e) => this.updateAudioEffect('compressor', e.target.value));
        this.reverb.addEventListener('input', (e) => this.updateAudioEffect('reverb', e.target.value));
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.onKeyDown(e));
        
        // Fullscreen change
        document.addEventListener('fullscreenchange', () => this.onFullscreenChange());
        
        // Cleanup on page unload
        window.addEventListener('beforeunload', () => this.cleanupYouTubeEmbeds());
        window.addEventListener('unload', () => this.cleanupYouTubeEmbeds());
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

    openSettings() {
        // Create a simple settings modal
        this.showSettingsModal();
    }

    showSettingsModal() {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        `;

        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: #2d2d2d;
            border-radius: 8px;
            padding: 24px;
            min-width: 400px;
            max-width: 600px;
            color: #fff;
            border: 1px solid #444;
        `;

        const settings = this.getUserSettings ? this.getUserSettings() : {
            enableSmartRemux: true,
            remuxAudioCodec: 'aac',
            remuxAudioBitrate: '192k',
            remuxContainer: '.mp4',
            enableSmartAudioConvert: true,
            audioOutExt: 'mp3',
            audioOutBitrate: '192k'
        };

        modalContent.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2 style="margin: 0; color: #fff;">Settings</h2>
                <button id="closeSettings" style="background: none; border: none; color: #ccc; font-size: 20px; cursor: pointer;">&times;</button>
            </div>
            <div style="margin-bottom: 16px;">
                <h3 style="color: #ccc; margin-bottom: 8px;">Keyboard Shortcuts</h3>
                <div style="font-size: 12px; color: #aaa; line-height: 1.6;">
                    <div><strong>Space:</strong> Play/Pause</div>
                    <div><strong>Ctrl/Cmd + Left/Right:</strong> Previous/Next video</div>
                    <div><strong>Left/Right Arrow:</strong> Seek backward/forward (10s)</div>
                    <div><strong>Up/Down Arrow:</strong> Volume up/down</div>
                    <div><strong>M:</strong> Mute/Unmute</div>
                    <div><strong>F11:</strong> Fullscreen</div>
                    <div><strong>Ctrl/Cmd + P:</strong> Toggle playlist</div>
                    <div><strong>Record Button:</strong> Record currently playing video</div>
                    <div style="margin-left: 16px; font-size: 11px; color: #888;">
                        <div>🟢 Green: Ready to record</div>
                        <div>🔴 Red: Currently recording</div>
                        <div>🟡 Yellow: Saving recording</div>
                    </div>
                </div>
            </div>
            <div style="margin-bottom: 16px;">
                <h3 style="color: #ccc; margin-bottom: 8px;">How to Add Videos</h3>
                <div style="font-size: 12px; color: #aaa; line-height: 1.6; margin-bottom: 12px;">
                    <div>• Drag video files to the main video area</div>
                    <div>• Drag multiple videos to the playlist panel</div>
                    <div>• Use the Open Video button below</div>
                    <div>• Supported formats: MP4, AVI, MOV, MKV, WEBM, FLV, M4V, WMV, 3GP</div>
                    <div>• Recordings are saved to your Videos folder</div>
                </div>
                <button id="openVideoBtn" style="background: #28a745; border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-right: 8px;">
                    Open Video File
                </button>
            </div>
            <div style="margin-top:16px;">
                <h3 style="color: #ccc; margin-bottom: 8px;">Smart Import</h3>
                <div style="font-size: 12px; color: #aaa; line-height: 1.6;">
                    <label style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
                        <input type="checkbox" id="enableSmartRemux" ${settings.enableSmartRemux ? 'checked' : ''} />
                        Enable Smart Remux (copy video, transcode unsupported audio to AAC)
                    </label>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-left:24px;">
                        <label>Audio Codec
                            <select id="remuxAudioCodec" style="width:100%; background:#1f1f1f; color:#fff; border:1px solid #444; padding:6px; border-radius:4px;">
                                <option value="aac" ${settings.remuxAudioCodec==='aac'?'selected':''}>AAC</option>
                                <option value="mp3" ${settings.remuxAudioCodec==='mp3'?'selected':''}>MP3</option>
                            </select>
                        </label>
                        <label>Audio Bitrate
                            <input id="remuxAudioBitrate" value="${settings.remuxAudioBitrate}" placeholder="192k" style="width:100%; background:#1f1f1f; color:#fff; border:1px solid #444; padding:6px; border-radius:4px;"/>
                        </label>
                        <label>Container
                            <select id="remuxContainer" style="width:100%; background:#1f1f1f; color:#fff; border:1px solid #444; padding:6px; border-radius:4px;">
                                <option value=".mp4" ${settings.remuxContainer==='.mp4'?'selected':''}>MP4</option>
                                <option value=".webm" ${settings.remuxContainer==='.webm'?'selected':''}>WebM</option>
                            </select>
                        </label>
                    </div>
                    <label style="display:flex; align-items:center; gap:8px; margin:12px 0 8px;">
                        <input type="checkbox" id="enableSmartAudioConvert" ${settings.enableSmartAudioConvert ? 'checked' : ''} />
                        Enable Smart Audio Convert (unsupported audio → MP3/FLAC)
                    </label>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-left:24px;">
                        <label>Audio Output
                            <select id="audioOutExt" style="width:100%; background:#1f1f1f; color:#fff; border:1px solid #444; padding:6px; border-radius:4px;">
                                <option value="mp3" ${settings.audioOutExt==='mp3'?'selected':''}>MP3</option>
                                <option value="flac" ${settings.audioOutExt==='flac'?'selected':''}>FLAC</option>
                            </select>
                        </label>
                        <label>Audio Bitrate
                            <input id="audioOutBitrate" value="${settings.audioOutBitrate}" placeholder="192k" style="width:100%; background:#1f1f1f; color:#fff; border:1px solid #444; padding:6px; border-radius:4px;"/>
                        </label>
                    </div>
                </div>
            </div>
            <div style="text-align: right; margin-top: 16px;">
                <button id="saveSettingsBtn" style="background: #28a745; border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-right: 8px;">Save</button>
                <button id="closeSettingsBtn" style="background: #007acc; border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Close</button>
            </div>
        `;

        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);

        // Close modal handlers
        const closeModal = () => {
            document.body.removeChild(modalOverlay);
        };

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        document.getElementById('closeSettings').addEventListener('click', closeModal);
        document.getElementById('closeSettingsBtn').addEventListener('click', closeModal);
        const saveBtn = document.getElementById('saveSettingsBtn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                const newSettings = {
                    enableSmartRemux: document.getElementById('enableSmartRemux').checked,
                    remuxAudioCodec: document.getElementById('remuxAudioCodec').value,
                    remuxAudioBitrate: document.getElementById('remuxAudioBitrate').value || '192k',
                    remuxContainer: document.getElementById('remuxContainer').value,
                    enableSmartAudioConvert: document.getElementById('enableSmartAudioConvert').checked,
                    audioOutExt: document.getElementById('audioOutExt').value,
                    audioOutBitrate: document.getElementById('audioOutBitrate').value || '192k'
                };
                this.saveUserSettings(newSettings);
                this.showNotification('Settings saved', 'success');
            });
        }
        
        // Open video file button
    document.getElementById('openVideoBtn').addEventListener('click', async () => {
            try {
                const filePath = await window.electronAPI.openVideoDialog();
                if (filePath) {
            // Route through Smart Import for consistency
            await this.handleSmartImport([filePath], { autoplayFirst: true });
                    closeModal(); // Close settings after opening video
                }
            } catch (error) {
                console.error('Error opening video file:', error);
            }
        });

        // Close on Escape key
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleKeyDown);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
    }

    getUserSettings() {
        try {
            const raw = localStorage.getItem('kymera_settings');
            const parsed = raw ? JSON.parse(raw) : {};
            return {
                enableSmartRemux: parsed.enableSmartRemux ?? true,
                remuxAudioCodec: parsed.remuxAudioCodec || 'aac',
                remuxAudioBitrate: parsed.remuxAudioBitrate || '192k',
                remuxContainer: parsed.remuxContainer || '.mp4',
                enableSmartAudioConvert: parsed.enableSmartAudioConvert ?? true,
                audioOutExt: parsed.audioOutExt || 'mp3',
                audioOutBitrate: parsed.audioOutBitrate || '192k'
            };
        } catch {
            return {
                enableSmartRemux: true,
                remuxAudioCodec: 'aac',
                remuxAudioBitrate: '192k',
                remuxContainer: '.mp4',
                enableSmartAudioConvert: true,
                audioOutExt: 'mp3',
                audioOutBitrate: '192k'
            };
        }
    }

    saveUserSettings(settings) {
        try {
            localStorage.setItem('kymera_settings', JSON.stringify(settings));
        } catch (e) {
            console.warn('Failed to save settings:', e);
        }
    }

    // YouTube Search Methods
    openYoutubeSearch() {
        this.youtubeModal.style.display = 'flex';
        this.youtubeSearchInput.focus();
    }

    closeYoutubeSearchModal() {
        this.youtubeModal.style.display = 'none';
        this.youtubeSearchInput.value = '';
        this.searchResults.innerHTML = '<div class="no-results">Enter keywords to search for YouTube videos</div>';
    }

    async searchYoutube() {
        const query = this.youtubeSearchInput.value.trim();
        if (!query) {
            this.setStatus('Please enter search keywords');
            return;
        }

        this.searchButton.disabled = true;
        this.searchButton.textContent = 'Searching...';
        this.searchResults.innerHTML = '<div class="loading-spinner"><div class="spinner"></div>Searching YouTube...</div>';

        try {
            const searchResults = await window.electronAPI.searchYoutube(query);
            this.displaySearchResults(searchResults);
        } catch (error) {
            console.error('YouTube search error:', error);
            this.searchResults.innerHTML = '<div class="no-results">Search failed. Please try again.</div>';
            this.setStatus('YouTube search failed');
        } finally {
            this.searchButton.disabled = false;
            this.searchButton.textContent = 'Search';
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
            
            // Get streamable URL from backend
            const streamUrl = await window.electronAPI.getYoutubeStreamUrl(videoId);
            console.log('Received stream URL:', streamUrl ? 'Available' : 'Not available');
            
            if (streamUrl) {
                console.log('Loading video with stream URL');
                await this.loadVideo(streamUrl);
                this.setStatus('YouTube video loaded successfully');
            } else {
                // Fallback: Try to use YouTube embed player
                console.log('Trying fallback: YouTube embed');
                this.setStatus('Trying alternative playback method...');
                await this.loadYouTubeEmbed(videoId);
            }
        } catch (error) {
            console.error('Error playing YouTube video:', error);
            this.setStatus(`Failed to play YouTube video: ${error.message}`);
            alert(`Could not play video: ${error.message}\n\nThis video might be age-restricted, private, or require sign-in.\n\nTry a different video or check if it's available on YouTube.`);
        }
    }

    showVideoPlayer() {
        // Hide drop zone and show video UI elements
        this.dropZone.style.display = 'none';
        this.videoInfo.style.display = 'block';
        this.video.style.display = 'block';
    }

    showDropZone() {
        // Show drop zone and hide video UI elements
        this.dropZone.style.display = 'flex';
        this.videoInfo.style.display = 'none';
        this.video.style.display = 'none';
        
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
        
        // Reset reference
        this.currentYouTubeEmbed = null;
        
        // Show the original video element
        this.video.style.display = 'block';
        
        console.log(`Cleaned up ${iframes.length} YouTube embed(s)`);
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
                    controls: 0,
                    rel: 0,
                    modestbranding: 1,
                    enablejsapi: 1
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
        console.log('YouTube player ready');
        // Start updating progress
        this.startYouTubeProgressUpdates();
    }

    onYouTubePlayerStateChange(event) {
        switch (event.data) {
            case YT.PlayerState.PLAYING:
                this.isPlaying = true;
                this.playPauseBtn.textContent = '⏸️';
                this.setStatus('Playing YouTube video');
                break;
            case YT.PlayerState.PAUSED:
                this.isPlaying = false;
                this.playPauseBtn.textContent = '▶️';
                this.setStatus('Paused');
                break;
            case YT.PlayerState.ENDED:
                this.isPlaying = false;
                this.playPauseBtn.textContent = '▶️';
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
            
            // Create YouTube embed URL with controls disabled and API enabled
            const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&rel=0&modestbranding=1&enablejsapi=1&origin=${window.location.origin}`;
            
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
            iframe.allowFullscreen = true;
            iframe.allow = 'autoplay; encrypted-media';
            iframe.id = 'youtube-player';
            
            // Hide original video and add iframe
            this.video.style.display = 'none';
            videoContainer.appendChild(iframe);
            
            // Store reference for cleanup
            this.currentYouTubeEmbed = iframe;
            this.currentYouTubeVideoId = videoId;
            this.isYouTubePlayerActive = true;
            
            // Initialize YouTube API integration
            this.initializeYouTubeAPI();
            
            // Enable controls
            this.enableControls();
            
            this.setStatus('Playing via YouTube embed');
            
            // Update UI to show we're playing
            this.isPlaying = true;
            this.playPauseBtn.textContent = '⏸️';
            
        } catch (error) {
            console.error('YouTube embed failed:', error);
            throw new Error('YouTube embed playback failed');
        }
    }

    async downloadYoutubeVideo(videoId, title) {
        try {
            this.setStatus('Initializing download...');
            console.log(`Attempting to download: ${title} (${videoId})`);
            
            // Show initial download notification
            this.showNotification(`Starting download: ${title}`, 'info');
            
            const result = await window.electronAPI.downloadYoutubeVideo(videoId, title);
            
            if (result.success) {
                this.setStatus(`Downloaded: ${result.filename}`);
                console.log(`Download successful: ${result.filename}`);
                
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
            
            let errorMessage = `Download error: ${error.message}`;
            if (error.message.includes('network') || error.message.includes('timeout')) {
                errorMessage += '\n\nTip: Check your internet connection and try again.';
            } else {
                errorMessage += '\n\nTip: Restart the application and try again.';
            }
            
            this.showNotification(errorMessage, 'error');
        }
    }

    // Instagram Search Methods
    openInstagramSearch() {
        this.instagramModal.style.display = 'flex';
        this.instagramUrlInput.focus();
    }

    closeInstagramModal() {
        this.instagramModal.style.display = 'none';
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
            console.log(`Attempting to download Instagram content: ${url}`);
            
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

                // Load chosen file (original or converted)
                this.video.src = `file://${finalPath}`;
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
        
        // Resolution
        const videoStream = metadata.streams.find(s => s.codecType === 'video');
        if (videoStream && videoStream.width && videoStream.height) {
            this.videoResolution.textContent = `${videoStream.width}x${videoStream.height}`;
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
        // Stop regular video
        if (this.videoPlayer.src) {
            this.videoPlayer.pause();
            this.videoPlayer.currentTime = 0;
        }
        
        // Clean up YouTube embeds and stop them
        this.cleanupYouTubeEmbeds();
        
        this.onPause();
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.videoContainer.requestFullscreen();
        } else {
            document.exitFullscreen();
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
        
        // Initialize audio context and equalizer
        this.initializeAudioContext();
        
        // Enable equalizer button
        this.equalizerBtn.disabled = false;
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
        this.playIcon.style.display = 'none';
        this.pauseIcon.style.display = 'block';
        this.setStatus('Playing');
    }

    onPause() {
        this.playIcon.style.display = 'block';
        this.pauseIcon.style.display = 'none';
        this.setStatus('Paused');
    }

    onVideoError(event) {
        console.error('Video error:', event);
        this.setStatus('Error playing video');
    }

    onFullscreenChange() {
        // Update fullscreen button state if needed
        // Could add different icon for exit fullscreen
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

    onKeyDown(event) {
        switch (event.code) {
            case 'Space':
                event.preventDefault();
                this.togglePlayback();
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
        this.playPauseBtn.disabled = false;
        this.stopBtn.disabled = false;
        this.fullscreenBtn.disabled = false;
        // Only enable record button if not currently saving
        if (!this.isSaving) {
            this.recordBtn.disabled = false;
        }
        this.updatePlaylistNavigation();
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
                    <button class="remove-btn" data-index="${index}" style="background: none; border: none; color: #888; cursor: pointer; padding: 2px;">×</button>
                </div>
            `;

            itemElement.addEventListener('click', (e) => {
                if (!e.target.classList.contains('remove-btn')) {
                    this.playPlaylistItem(index);
                }
            });

            const removeBtn = itemElement.querySelector('.remove-btn');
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
        if (!this.currentVideoPath) {
            this.showNotification('Please load a video first', 'error');
            return;
        }
        
        this.trimModal.style.display = 'flex';
        
        // Reset form
        this.trimStartTime.value = '00:00:00';
        this.trimEndTime.value = this.formatTimeForInput(this.videoPlayer.duration || 0);
        this.trimVideoRadio.checked = true;
    }

    closeTrimModalDialog() {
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
            const result = await window.electronAPI.trimVideo(
                inputPath,
                outputPath,
                startTime,
                endTime,
                extractAudioOnly
            );
            
            if (result.success) {
                this.showNotification(`${extractAudioOnly ? 'Audio' : 'Video'} trimmed successfully!`, 'success');
                this.setStatus('Trim completed');
                
                // Add to playlist if it's a video
                if (!extractAudioOnly) {
                    this.addToPlaylist(outputPath);
                }
                
                this.closeTrimModalDialog();
            } else {
                throw new Error(result.error || 'Trim operation failed');
            }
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
            }

            // Create source node from video element if not already created
            if (!this.sourceNode && this.videoPlayer) {
                this.sourceNode = this.audioContext.createMediaElementSource(this.videoPlayer);
                
                // Create gain node for master volume
                this.gainNode = this.audioContext.createGain();
                
                // Create equalizer filter nodes
                this.createEqualizerFilters();
                
                // Connect the audio chain
                this.connectAudioNodes();
            }
        } catch (error) {
            console.error('Error initializing audio context:', error);
            this.showNotification('Audio context initialization failed', 'error');
        }
    }

    createEqualizerFilters() {
        this.equalizerFilters = [];
        
        this.equalizerFrequencies.forEach((frequency, index) => {
            const filter = this.audioContext.createBiquadFilter();
            
            if (index === 0) {
                filter.type = 'lowshelf';
            } else if (index === this.equalizerFrequencies.length - 1) {
                filter.type = 'highshelf';
            } else {
                filter.type = 'peaking';
                filter.Q.value = 1;
            }
            
            filter.frequency.value = frequency;
            filter.gain.value = 0;
            
            this.equalizerFilters.push(filter);
        });
    }

    connectAudioNodes() {
        if (!this.sourceNode || !this.gainNode || !this.equalizerFilters.length) return;
        
        // Connect source to first filter
        this.sourceNode.connect(this.equalizerFilters[0]);
        
        // Connect filters in chain
        for (let i = 0; i < this.equalizerFilters.length - 1; i++) {
            this.equalizerFilters[i].connect(this.equalizerFilters[i + 1]);
        }
        
        // Connect last filter to gain node
        this.equalizerFilters[this.equalizerFilters.length - 1].connect(this.gainNode);
        
        // Connect gain node to destination
        this.gainNode.connect(this.audioContext.destination);
    }

    openEqualizerModal() {
        this.equalizerModal.style.display = 'flex';
        this.updateEqualizerUI();
    }

    closeEqualizerModalDialog() {
        this.equalizerModal.style.display = 'none';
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
        
        // Update toggle button text
        this.toggleEqualizer.textContent = this.isEqualizerEnabled ? 'Disable Equalizer' : 'Enable Equalizer';
        this.toggleEqualizer.classList.toggle('primary', !this.isEqualizerEnabled);
        this.toggleEqualizer.classList.toggle('secondary', this.isEqualizerEnabled);
        
        // Update equalizer button state
        this.equalizerBtn.classList.toggle('equalizer-active', this.isEqualizerEnabled);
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
        if (this.gainNode) {
            this.gainNode.gain.value = parseFloat(value);
        }
        this.masterGainValue.textContent = `${parseFloat(value).toFixed(1)} dB`;
    }

    updateEqualizerBand(frequency, gain) {
        const freqIndex = this.equalizerFrequencies.indexOf(parseInt(frequency));
        if (freqIndex !== -1 && this.equalizerFilters[freqIndex]) {
            this.equalizerFilters[freqIndex].gain.value = parseFloat(gain);
        }
        
        // Update value display
        const slider = document.querySelector(`[data-frequency="${frequency}"]`);
        if (slider) {
            const valueSpan = slider.parentElement.querySelector('.band-value');
            valueSpan.textContent = `${parseFloat(gain).toFixed(1)} dB`;
        }
    }

    applyEqualizerPreset(presetName) {
        if (!this.equalizerPresets[presetName]) return;
        
        const preset = this.equalizerPresets[presetName];
        
        // Update sliders and filters
        document.querySelectorAll('.eq-slider').forEach((slider, index) => {
            if (preset[index] !== undefined) {
                slider.value = preset[index];
                this.updateEqualizerBand(slider.dataset.frequency, preset[index]);
            }
        });
        
        // Update active preset button
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.preset === presetName);
        });
        
        this.showNotification(`Applied ${presetName} preset`, 'success');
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

    toggleEqualizerState() {
        this.isEqualizerEnabled = !this.isEqualizerEnabled;
        
        if (this.isEqualizerEnabled) {
            this.initializeAudioContext();
            this.showNotification('Equalizer enabled', 'success');
        } else {
            // Bypass equalizer by connecting source directly to destination
            if (this.sourceNode && this.audioContext) {
                this.sourceNode.disconnect();
                this.sourceNode.connect(this.audioContext.destination);
            }
            this.showNotification('Equalizer disabled', 'success');
        }
        
        this.updateEqualizerUI();
    }

    updateAudioEffect(effectType, value) {
        // Note: These are simplified effect implementations
        // In a production app, you'd want more sophisticated audio processing
        
        switch (effectType) {
            case 'bass':
                // Boost low frequencies
                if (this.equalizerFilters[0]) {
                    this.equalizerFilters[0].gain.value = parseFloat(value);
                }
                break;
            case 'treble':
                // Boost high frequencies
                const lastFilter = this.equalizerFilters[this.equalizerFilters.length - 1];
                if (lastFilter) {
                    lastFilter.gain.value = parseFloat(value);
                }
                break;
            case 'compressor':
                // Basic compression simulation (simplified)
                if (this.gainNode) {
                    const compressionAmount = parseFloat(value) / 10;
                    this.gainNode.gain.value = Math.max(0.1, 1 - compressionAmount);
                }
                break;
            case 'reverb':
                // Basic reverb simulation (very simplified)
                // In a real implementation, you'd use ConvolverNode with impulse responses
                console.log('Reverb effect:', value);
                break;
        }
        
        this.updateEffectDisplay(effectType === 'bass' ? 'bassBoost' : 
                                effectType === 'treble' ? 'trebleBoost' : effectType, value);
    }
}

// Initialize the video player when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.videoPlayer = new VideoPlayerController();
});
