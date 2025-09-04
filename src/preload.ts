import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // File operations
  openVideoDialog: () => ipcRenderer.invoke('open-video-dialog'),
  getPathInfo: (filePath: string) => ipcRenderer.invoke('get-path-info', filePath),
  ensurePlayableMedia: (filePath: string, options?: any) => ipcRenderer.invoke('ensure-playable-media', filePath, options),
  
  // Video processing
  getVideoMetadata: (filePath: string) => ipcRenderer.invoke('get-video-metadata', filePath),
  detectHDR: (filePath: string) => ipcRenderer.invoke('detect-hdr', filePath),
  generateThumbnail: (filePath: string, timestamp: number) => 
    ipcRenderer.invoke('generate-thumbnail', filePath, timestamp),
  convertVideo: (inputPath: string, outputPath: string, options: any) => 
    ipcRenderer.invoke('convert-video', inputPath, outputPath, options),
  convertHDRToSDR: (inputPath: string, outputPath: string, options?: any) =>
    ipcRenderer.invoke('convert-hdr-to-sdr', inputPath, outputPath, options || {}),
  trimVideo: (inputPath: string, outputPath: string, startTime: string, endTime: string, extractAudioOnly: boolean) => 
    ipcRenderer.invoke('trim-video', inputPath, outputPath, startTime, endTime, extractAudioOnly),
  
  // Recording
  saveRecording: (arrayBuffer: ArrayBuffer, filename: string) => 
    ipcRenderer.invoke('save-recording', arrayBuffer, filename),

  // YouTube functionality
  searchYoutube: (query: string) => ipcRenderer.invoke('search-youtube', query),
  getYoutubeStreamUrl: (videoId: string) => ipcRenderer.invoke('get-youtube-stream-url', videoId),
  getYoutubeVideoInfo: (videoId: string) => ipcRenderer.invoke('get-youtube-video-info', videoId),
  downloadYoutubeVideo: (videoId: string, title: string) => 
    ipcRenderer.invoke('download-youtube-video', videoId, title),

  // Instagram functionality
  downloadInstagramContent: (url: string) => 
    ipcRenderer.invoke('download-instagram-content', url),

  // System helpers
  openSystemSettings: (which: 'bluetooth' | 'sound') =>
    ipcRenderer.invoke('open-system-settings', which),

  // Event listeners
  onVideoFileSelected: (callback: (filePath: string) => void) => {
    ipcRenderer.on('video-file-selected', (_, filePath) => callback(filePath));
  },
  
  onTogglePlayback: (callback: () => void) => {
    ipcRenderer.on('toggle-playback', callback);
  },
  
  // YouTube download progress listener
  onYoutubeDownloadProgress: (callback: (data: { videoId: string; progress: any }) => void) => {
    ipcRenderer.on('youtube-download-progress', (_, data) => callback(data));
  },
  
  // Remove progress listener
  removeYoutubeDownloadProgressListener: () => {
    ipcRenderer.removeAllListeners('youtube-download-progress');
  },
  
  onStopPlayback: (callback: () => void) => {
    ipcRenderer.on('stop-playback', callback);
  },

  // Remove listeners
  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  }
});

// Also expose a simple API for the renderer
declare global {
  interface Window {
    electronAPI: {
      openVideoDialog: () => Promise<string | null>;
  getPathInfo: (filePath: string) => Promise<{dir:string;name:string;ext:string;base:string}>;
  ensurePlayableMedia: (filePath: string, options?: any) => Promise<any>;
      getVideoMetadata: (filePath: string) => Promise<any>;
  detectHDR: (filePath: string) => Promise<{isHDR10: boolean; colorTransfer?: string; colorPrimaries?: string; colorSpace?: string}>;
      generateThumbnail: (filePath: string, timestamp: number) => Promise<string>;
      convertVideo: (inputPath: string, outputPath: string, options: any) => Promise<string>;
  convertHDRToSDR: (inputPath: string, outputPath: string, options?: any) => Promise<string>;
  trimVideo: (inputPath: string, outputPath: string, startTime: string, endTime: string, extractAudioOnly: boolean) => Promise<any>;
      onVideoFileSelected: (callback: (filePath: string) => void) => void;
      onTogglePlayback: (callback: () => void) => void;
      onStopPlayback: (callback: () => void) => void;
      onYoutubeDownloadProgress: (callback: (data: { videoId: string; progress: any }) => void) => void;
      removeYoutubeDownloadProgressListener: () => void;
      removeAllListeners: (channel: string) => void;
  downloadYoutubeVideo: (videoId: string, title: string) => Promise<any>;
  getYoutubeStreamUrl: (videoId: string) => Promise<string>;
  getYoutubeVideoInfo: (videoId: string) => Promise<any>;
  searchYoutube: (query: string) => Promise<any[]>;
  downloadInstagramContent: (url: string) => Promise<any>;
  openSystemSettings: (which: 'bluetooth' | 'sound') => Promise<boolean>;
    };
  }
}
