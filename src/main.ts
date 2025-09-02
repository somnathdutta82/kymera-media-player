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
