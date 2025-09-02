import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // File operations
  openVideoDialog: () => ipcRenderer.invoke('open-video-dialog'),
  
  // Video processing
  getVideoMetadata: (filePath: string) => ipcRenderer.invoke('get-video-metadata', filePath),
  generateThumbnail: (filePath: string, timestamp: number) => 
    ipcRenderer.invoke('generate-thumbnail', filePath, timestamp),
  convertVideo: (inputPath: string, outputPath: string, options: any) => 
    ipcRenderer.invoke('convert-video', inputPath, outputPath, options),
  
  // Recording
  saveRecording: (arrayBuffer: ArrayBuffer, filename: string) => 
    ipcRenderer.invoke('save-recording', arrayBuffer, filename),

  // YouTube functionality
  searchYoutube: (query: string) => ipcRenderer.invoke('search-youtube', query),
  getYoutubeStreamUrl: (videoId: string) => ipcRenderer.invoke('get-youtube-stream-url', videoId),
  downloadYoutubeVideo: (videoId: string, title: string) => 
    ipcRenderer.invoke('download-youtube-video', videoId, title),

  // Instagram functionality
  downloadInstagramContent: (url: string) => 
    ipcRenderer.invoke('download-instagram-content', url),

  // Event listeners
  onVideoFileSelected: (callback: (filePath: string) => void) => {
    ipcRenderer.on('video-file-selected', (_, filePath) => callback(filePath));
  },
  
  onTogglePlayback: (callback: () => void) => {
    ipcRenderer.on('toggle-playback', callback);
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
      getVideoMetadata: (filePath: string) => Promise<any>;
      generateThumbnail: (filePath: string, timestamp: number) => Promise<string>;
      convertVideo: (inputPath: string, outputPath: string, options: any) => Promise<string>;
      onVideoFileSelected: (callback: (filePath: string) => void) => void;
      onTogglePlayback: (callback: () => void) => void;
      onStopPlayback: (callback: () => void) => void;
      removeAllListeners: (channel: string) => void;
    };
  }
}
