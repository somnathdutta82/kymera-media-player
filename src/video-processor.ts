import ffmpeg from 'fluent-ffmpeg';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

// Set FFmpeg binary paths
const ffmpegStatic = require('ffmpeg-static');
const ffprobeStatic = require('ffprobe-static');

ffmpeg.setFfmpegPath(ffmpegStatic);
ffmpeg.setFfprobePath(ffprobeStatic.path);

export interface VideoMetadata {
  format: {
    filename: string;
    duration: number;
    size: number;
    bitRate: number;
    formatName: string;
  };
  streams: Array<{
    codecType: string;
    codecName: string;
    width?: number;
    height?: number;
    frameRate?: string;
    bitRate?: number;
    channels?: number;
    sampleRate?: number;
  }>;
}

export interface ConversionOptions {
  format?: string;
  videoCodec?: string;
  audioCodec?: string;
  quality?: string;
  resolution?: string;
  frameRate?: number;
  onProgress?: (progress: any) => void;
}

export class VideoProcessor {
  private tempDir: string;

  constructor() {
    this.tempDir = path.join(os.tmpdir(), 'electron-video-player');
    this.ensureTempDir();
  }

  private ensureTempDir(): void {
    if (!fs.existsSync(this.tempDir)) {
      fs.mkdirSync(this.tempDir, { recursive: true });
    }
  }

  /**
   * Get video metadata using FFprobe
   */
  async getMetadata(filePath: string): Promise<VideoMetadata> {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(filePath, (err: any, metadata: any) => {
        if (err) {
          reject(new Error(`Failed to get metadata: ${err.message}`));
          return;
        }

        try {
          const format = metadata.format;
          const streams = metadata.streams;

          const processedMetadata: VideoMetadata = {
            format: {
              filename: format.filename || filePath,
              duration: parseFloat(String(format.duration || '0')),
              size: parseInt(String(format.size || '0')),
              bitRate: parseInt(String(format.bit_rate || '0')),
              formatName: format.format_name || 'unknown'
            },
            streams: streams.map((stream: any) => ({
              codecType: stream.codec_type || 'unknown',
              codecName: stream.codec_name || 'unknown',
              width: stream.width,
              height: stream.height,
              frameRate: stream.r_frame_rate,
              bitRate: parseInt(String(stream.bit_rate || '0')),
              channels: stream.channels,
              sampleRate: parseInt(String(stream.sample_rate || '0'))
            }))
          };

          resolve(processedMetadata);
        } catch (parseError) {
          reject(new Error(`Failed to parse metadata: ${parseError}`));
        }
      });
    });
  }

  /**
   * Generate a thumbnail from video at specified timestamp
   */
  async generateThumbnail(filePath: string, timestamp: number): Promise<string> {
    return new Promise((resolve, reject) => {
      const outputFileName = `thumb_${Date.now()}_${Math.floor(timestamp)}.png`;
      const outputPath = path.join(this.tempDir, outputFileName);

      ffmpeg(filePath)
        .seekInput(timestamp)
        .outputOptions([
          '-vframes 1',
          '-q:v 2',
          '-vf scale=320:240:force_original_aspect_ratio=decrease'
        ])
        .output(outputPath)
        .on('end', () => {
          resolve(outputPath);
        })
        .on('error', (err: any) => {
          reject(new Error(`Failed to generate thumbnail: ${err.message}`));
        })
        .run();
    });
  }

  /**
   * Convert video to different format/quality
   */
  async convertVideo(
    inputPath: string,
    outputPath: string,
    options: ConversionOptions = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let command = ffmpeg(inputPath);

      // Set video codec
      if (options.videoCodec) {
        command = command.videoCodec(options.videoCodec);
      }

      // Set audio codec
      if (options.audioCodec) {
        command = command.audioCodec(options.audioCodec);
      }

      // Set format
      if (options.format) {
        command = command.format(options.format);
      }

      // Set quality
      if (options.quality) {
        command = command.outputOptions([`-crf ${options.quality}`]);
      }

      // Set resolution
      if (options.resolution) {
        command = command.size(options.resolution);
      }

      // Set frame rate
      if (options.frameRate) {
        command = command.fps(options.frameRate);
      }

      command
        .output(outputPath)
        .on('progress', (progress: any) => {
          if (options.onProgress) {
            options.onProgress(progress);
          }
        })
        .on('end', () => {
          resolve(outputPath);
        })
        .on('error', (err: any) => {
          reject(new Error(`Failed to convert video: ${err.message}`));
        })
        .run();
    });
  }

  /**
   * Extract audio from video
   */
  async extractAudio(inputPath: string, outputPath: string): Promise<string> {
    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .audioCodec('aac')
        .noVideo()
        .output(outputPath)
        .on('end', () => {
          resolve(outputPath);
        })
        .on('error', (err: any) => {
          reject(new Error(`Failed to extract audio: ${err.message}`));
        })
        .run();
    });
  }

  /**
   * Get video duration
   */
  async getDuration(filePath: string): Promise<number> {
    const metadata = await this.getMetadata(filePath);
    return metadata.format.duration;
  }

  /**
   * Check if file is a valid video
   */
  async isValidVideo(filePath: string): Promise<boolean> {
    try {
      const metadata = await this.getMetadata(filePath);
      return metadata.streams.some(stream => stream.codecType === 'video');
    } catch {
      return false;
    }
  }

  /**
   * Clean up temporary files
   */
  cleanupTempFiles(): void {
    if (fs.existsSync(this.tempDir)) {
      const files = fs.readdirSync(this.tempDir);
      files.forEach((file: string) => {
        const filePath = path.join(this.tempDir, file);
        try {
          fs.unlinkSync(filePath);
        } catch (error) {
          console.warn(`Failed to delete temp file ${filePath}:`, error);
        }
      });
    }
  }
}
