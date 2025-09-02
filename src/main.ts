import { app, BrowserWindow, ipcMain, dialog, Menu } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';
import { VideoProcessor } from './video-processor';
import { YoutubeService } from './youtube-service';
import { InstagramService } from './instagram-service';

class VideoPlayerApp {
  private mainWindow: BrowserWindow | null = null;
  private videoProcessor: VideoProcessor;
  private youtubeService: YoutubeService;
  private instagramService: InstagramService;

  constructor() {
    this.videoProcessor = new VideoProcessor();
    this.youtubeService = new YoutubeService();
    this.instagramService = new InstagramService();
    this.initializeApp();
  }

  private initializeApp(): void {
    // Handle app ready
    app.whenReady().then(() => {
      this.createWindow();
      this.removeMenu();
      this.setupIpcHandlers();

      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createWindow();
        }
      });
    });

    // Handle window closed
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });
  }

  private createWindow(): void {
    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      minWidth: 800,
      minHeight: 600,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, 'preload.js')
      },
      icon: path.join(__dirname, '../assets/icon.png'),
      titleBarStyle: 'default',
      show: false
    });

    // Load the renderer
    this.mainWindow.loadFile(path.join(__dirname, '../src/renderer/index.html'));

    // Show window when ready
    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow?.show();
    });

    // Handle window closed
    this.mainWindow.on('closed', () => {
      this.mainWindow = null;
    });

    // Development tools
    if (process.env.NODE_ENV === 'development') {
      this.mainWindow.webContents.openDevTools();
    }
  }

  private removeMenu(): void {
    // Remove the application menu entirely
    Menu.setApplicationMenu(null);
  }

  private setupIpcHandlers(): void {
    // Handle file open dialog
    ipcMain.handle('open-video-dialog', async () => {
      return await this.openVideoFile();
    });

    // Handle path info
    ipcMain.handle('get-path-info', async (_, filePath: string) => {
      try {
        const parsedPath = path.parse(filePath);
        return {
          dir: parsedPath.dir,
          name: parsedPath.name,
          ext: parsedPath.ext,
          base: parsedPath.base
        };
      } catch (error) {
        console.error('Error parsing path info:', error);
        throw error;
      }
    });

    // Ensure media is playable; convert unsupported audio or remux video audio as needed
  ipcMain.handle('ensure-playable-media', async (_, filePath: string, options?: any) => {
      try {
        const ext = path.extname(filePath).toLowerCase();
        const playableAudio = new Set(['.mp3', '.aac', '.m4a', '.opus', '.ogg', '.wav', '.flac']);
        const unsupportedAudioNeedingConvert = new Set(['.wma', '.amr', '.aiff', '.aif', '.dsf', '.dff']);
        const playableVideo = new Set(['.mp4', '.mkv', '.mov', '.webm', '.m4v', '.ogv', '.avi']);

        // If it's a playable video or audio, return as-is
        if (playableVideo.has(ext) || playableAudio.has(ext)) {
          // Peek codecs to decide if remux is required
          const metadata = await this.videoProcessor.getMetadata(filePath).catch(() => null);
          if (metadata && metadata.streams.some(s => s.codecType === 'video')) {
            // Video file: check audio codec
            const audioStream = metadata.streams.find(s => s.codecType === 'audio');
            const audioCodec = (audioStream?.codecName || '').toLowerCase();
            const chromiumFriendly = new Set(['aac', 'mp3', 'opus', 'vorbis', 'flac', 'pcm_s16le', 'pcm_s24le']);

            if (audioStream && !chromiumFriendly.has(audioCodec) && (options?.enableSmartRemux ?? true)) {
              const parsed = path.parse(filePath);
              const targetContainer = options?.remuxContainer || (ext === '.webm' ? '.webm' : '.mp4');
              const outputPath = path.join(parsed.dir, `${parsed.name}_remux${targetContainer}`);
              let remuxCodec = options?.remuxAudioCodec || 'aac';
              const remuxBitrate = options?.remuxAudioBitrate || '192k';
              // Ensure container/codec compatibility
              if (targetContainer === '.webm' && remuxCodec === 'aac') {
                remuxCodec = 'opus';
              }
              await this.videoProcessor.remuxTranscodeAudio(filePath, outputPath, { audioCodec: remuxCodec, bitrate: remuxBitrate });
              return { playablePath: outputPath, converted: true, remuxed: true, action: 'remuxed', details: { audioCodec: remuxCodec, bitrate: remuxBitrate, container: targetContainer } };
            }
          }
          return { playablePath: filePath, converted: false };
        }

        // If it's an audio we can convert, convert to mp3 next to source
        if (unsupportedAudioNeedingConvert.has(ext) && (options?.enableSmartAudioConvert ?? true)) {
          const parsed = path.parse(filePath);
          const outExt = options?.audioOutExt || 'mp3';
          const outBitrate = options?.audioOutBitrate || '192k';
          const audioCodec = outExt === 'flac' ? 'flac' : 'libmp3lame';
          const outputPath = path.join(parsed.dir, `${parsed.name}_converted.${outExt}`);
          await this.videoProcessor.convertAudio(filePath, outputPath, { format: outExt, audioCodec, bitrate: outBitrate });
          return { playablePath: outputPath, converted: true, action: 'converted', details: { format: outExt, bitrate: outBitrate } };
        }

  // Fallback: attempt to probe and if has audio stream, convert to mp3 (if enabled)
        const metadata = await this.videoProcessor.getMetadata(filePath);
        const hasAudio = metadata.streams.some(s => s.codecType === 'audio');
        if (hasAudio && (options?.enableSmartAudioConvert ?? true)) {
          const parsed = path.parse(filePath);
          const outExt = options?.audioOutExt || 'mp3';
          const outBitrate = options?.audioOutBitrate || '192k';
          const audioCodec = outExt === 'flac' ? 'flac' : 'libmp3lame';
          const outputPath = path.join(parsed.dir, `${parsed.name}_converted.${outExt}`);
          await this.videoProcessor.convertAudio(filePath, outputPath, { format: outExt, audioCodec, bitrate: outBitrate });
          return { playablePath: outputPath, converted: true, action: 'converted', details: { format: outExt, bitrate: outBitrate } };
        }

        // Otherwise return original path
        return { playablePath: filePath, converted: false };
      } catch (error) {
        console.error('ensure-playable-media error:', error);
        return { playablePath: filePath, converted: false, error: (error as Error).message };
      }
    });

    // Handle video metadata extraction
    ipcMain.handle('get-video-metadata', async (_, filePath: string) => {
      try {
        return await this.videoProcessor.getMetadata(filePath);
      } catch (error) {
        console.error('Error getting video metadata:', error);
        throw error;
      }
    });

    // Handle video thumbnail generation
    ipcMain.handle('generate-thumbnail', async (_, filePath: string, timestamp: number) => {
      try {
        return await this.videoProcessor.generateThumbnail(filePath, timestamp);
      } catch (error) {
        console.error('Error generating thumbnail:', error);
        throw error;
      }
    });

    // Handle saving recordings to Videos folder
    ipcMain.handle('save-recording', async (_, arrayBuffer: ArrayBuffer, filename: string) => {
      try {
        const videosPath = path.join(os.homedir(), 'Videos');
        
        // Ensure Videos directory exists
        if (!fs.existsSync(videosPath)) {
          fs.mkdirSync(videosPath, { recursive: true });
        }

        const filePath = path.join(videosPath, filename);
        const buffer = Buffer.from(arrayBuffer);
        
        fs.writeFileSync(filePath, buffer);
        return filePath;
      } catch (error) {
        console.error('Error saving recording:', error);
        throw error;
      }
    });

    // Handle video format conversion (if needed)
    ipcMain.handle('convert-video', async (_, inputPath: string, outputPath: string, options: any) => {
      try {
        return await this.videoProcessor.convertVideo(inputPath, outputPath, options);
      } catch (error) {
        console.error('Error converting video:', error);
        throw error;
      }
    });

    // Handle video/audio trimming
    ipcMain.handle('trim-video', async (_, inputPath: string, outputPath: string, startTime: string, endTime: string, extractAudioOnly: boolean) => {
      try {
        return await this.videoProcessor.trimVideo(inputPath, outputPath, startTime, endTime, extractAudioOnly);
      } catch (error) {
        console.error('Error trimming video:', error);
        throw error;
      }
    });

    // YouTube functionality handlers
    ipcMain.handle('search-youtube', async (_, query: string) => {
      try {
        return await this.youtubeService.searchVideos(query);
      } catch (error) {
        console.error('Error searching YouTube:', error);
        throw error;
      }
    });

    ipcMain.handle('get-youtube-stream-url', async (_, videoId: string) => {
      try {
        return await this.youtubeService.getStreamUrl(videoId);
      } catch (error) {
        console.error('Error getting YouTube stream URL:', error);
        throw error;
      }
    });

    ipcMain.handle('download-youtube-video', async (_, videoId: string, title: string) => {
      try {
        return await this.youtubeService.downloadVideo(videoId, title);
      } catch (error) {
        console.error('Error downloading YouTube video:', error);
        throw error;
      }
    });

    // Instagram handlers
    ipcMain.handle('download-instagram-content', async (_, url: string) => {
      try {
        console.log(`Instagram download request for: ${url}`);
        
        const result = await this.instagramService.downloadInstagramContent(url);
        
        if (result.success) {
          console.log(`Instagram download successful: ${result.filename}`);
          return {
            success: true,
            filename: result.filename,
            filePath: result.filePath
          };
        } else {
          console.error(`Instagram download failed: ${result.error}`);
          return {
            success: false,
            error: result.error
          };
        }
      } catch (error) {
        console.error('Error downloading Instagram content:', error);
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error occurred'
        };
      }
    });
  }

  private async openVideoFile(): Promise<string | null> {
    if (!this.mainWindow) return null;

    const result = await dialog.showOpenDialog(this.mainWindow, {
      properties: ['openFile'],
      filters: [
        {
          name: 'Video Files',
          extensions: ['mp4', 'avi', 'mov', 'mkv', 'webm', 'flv', 'm4v', 'wmv', '3gp']
        },
        {
          name: 'All Files',
          extensions: ['*']
        }
      ]
    });

    if (!result.canceled && result.filePaths.length > 0) {
      const filePath = result.filePaths[0];
      
      // Verify file exists
      if (fs.existsSync(filePath)) {
        // Send file path to renderer
        this.mainWindow.webContents.send('video-file-selected', filePath);
        return filePath;
      }
    }

    return null;
  }

  private toggleFullscreen(): void {
    if (this.mainWindow) {
      this.mainWindow.setFullScreen(!this.mainWindow.isFullScreen());
    }
  }
}

// Create the application
new VideoPlayerApp();
