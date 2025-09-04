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
  colorTransfer?: string;
  colorPrimaries?: string;
  colorSpace?: string;
  isHDR10?: boolean;
  sideData?: any;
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
  this.tempDir = path.join(os.tmpdir(), 'kymera-media-player');
    this.ensureTempDir();
  }

  /**
   * Convert arbitrary audio to a target format (default mp3)
   */
  async convertAudio(
    inputPath: string,
    outputPath: string,
    options: { format?: string; audioCodec?: string; bitrate?: string } = {}
  ): Promise<string> {
    const format = options.format || 'mp3';
    const audioCodec = options.audioCodec || 'libmp3lame';
    const bitrate = options.bitrate || '192k';

    return new Promise((resolve, reject) => {
      let command = ffmpeg(inputPath)
        .noVideo()
        .audioCodec(audioCodec)
        .audioBitrate(bitrate)
        .format(format)
        .output(outputPath)
        .on('end', () => resolve(outputPath))
        .on('error', (err: any) => reject(new Error(`Failed to convert audio: ${err.message}`)));

      command.run();
    });
  }

  /**
   * Remux a video by copying video stream and transcoding only audio to a target codec (default AAC)
   */
  async remuxTranscodeAudio(
    inputPath: string,
    outputPath: string,
    options: { audioCodec?: string; bitrate?: string } = {}
  ): Promise<string> {
    const audioCodec = options.audioCodec || 'aac';
    const bitrate = options.bitrate || '192k';

    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .outputOptions([
          '-map 0',        // map all streams
          '-c:v copy',     // copy video stream without re-encoding
          `-c:a ${audioCodec}`,
          `-b:a ${bitrate}`
        ])
        .output(outputPath)
        .on('end', () => resolve(outputPath))
        .on('error', (err: any) => reject(new Error(`Failed to remux/transcode audio: ${err.message}`)))
        .run();
    });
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
            streams: streams.map((stream: any) => {
              const colorTransfer = stream.color_transfer || stream.color_transfer_characteristics || '';
              const colorPrimaries = stream.color_primaries || '';
              const colorSpace = stream.color_space || '';
              const sideData = stream.side_data_list || [];
              const transferLc = String(colorTransfer).toLowerCase();
              const primLc = String(colorPrimaries).toLowerCase();
              const isHDR10 = transferLc.includes('smpte2084') || transferLc.includes('pq') ? primLc.includes('bt2020') : false;
              return {
                codecType: stream.codec_type || 'unknown',
                codecName: stream.codec_name || 'unknown',
                width: stream.width,
                height: stream.height,
                frameRate: stream.r_frame_rate,
                bitRate: parseInt(String(stream.bit_rate || '0')),
                channels: stream.channels,
                sampleRate: parseInt(String(stream.sample_rate || '0')),
                colorTransfer,
                colorPrimaries,
                colorSpace,
                isHDR10,
                sideData
              };
            })
          };

          resolve(processedMetadata);
        } catch (parseError) {
          reject(new Error(`Failed to parse metadata: ${parseError}`));
        }
      });
    });
  }

  /**
   * Trim video to specified time range
   */
  async trimVideo(
    inputPath: string,
    outputPath: string,
    startTime: string,
    endTime: string,
    extractAudioOnly: boolean = false
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let command = ffmpeg(inputPath);

      // Set start time
      command = command.seekInput(startTime);

      // Calculate duration from start to end
      const startSeconds = this.timeToSeconds(startTime);
      const endSeconds = this.timeToSeconds(endTime);
      const duration = endSeconds - startSeconds;

      if (duration <= 0) {
        reject(new Error('End time must be after start time'));
        return;
      }

      // Set duration
      command = command.duration(duration);

      if (extractAudioOnly) {
        // Extract audio only
        command = command
          .audioCodec('aac')
          .noVideo()
          .format('mp3');
      } else {
        // Trim video with audio
        command = command
          .videoCodec('libx264')
          .audioCodec('aac')
          .format('mp4');
      }

      command
        .output(outputPath)
        .on('progress', (progress: any) => {
          console.log(`Trim progress: ${progress.percent}%`);
        })
        .on('end', () => {
          resolve(outputPath);
        })
        .on('error', (err: any) => {
          reject(new Error(`Failed to trim video: ${err.message}`));
        })
        .run();
    });
  }

  /**
   * Convert time string (HH:MM:SS) to seconds
   */
  private timeToSeconds(timeString: string): number {
    const parts = timeString.split(':').map(part => parseInt(part, 10));
    if (parts.length !== 3) {
      throw new Error('Invalid time format. Use HH:MM:SS');
    }
    
    const [hours, minutes, seconds] = parts;
    return hours * 3600 + minutes * 60 + seconds;
  }

  /**
   * Convert seconds to time string (HH:MM:SS)
   */
  secondsToTimeString(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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
   * Convert HDR10 to SDR with tonemapping for playback compatibility
   * Keeps audio codec from input unless specified.
   */
  async convertHDRToSDR(
    inputPath: string,
    outputPath: string,
    options: { videoCodec?: string; audioCodec?: string; quality?: string } = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      // Use zscale + tonemap to map from bt2020/pq to bt709/sdr
      // Reference chain:
      // zscale=t=linear:npl=100, format=gbrpf32le,
      // zscale=p=bt709,tonemap=hable,format=yuv420p
      const vf = [
        'zscale=t=linear:npl=100',
        'format=gbrpf32le',
        'zscale=p=bt709',
        'tonemap=hable',
        'format=yuv420p'
      ].join(',');

      let command = ffmpeg(inputPath)
        .videoFilters(vf)
        .outputOptions(['-colorspace bt709', '-color_primaries bt709', '-color_trc bt709']);

      // Video codec (default libx264 for broad compatibility)
      command = command.videoCodec(options.videoCodec || 'libx264');
      // Quality (CRF if provided)
      if (options.quality) {
        command = command.outputOptions([`-crf ${options.quality}`]);
      } else {
        command = command.outputOptions(['-crf 20']);
      }
      // Audio codec (copy or transcode to AAC by default)
      if (options.audioCodec) {
        command = command.audioCodec(options.audioCodec);
      } else {
        command = command.audioCodec('aac').audioBitrate('192k');
      }

      command
        .output(outputPath)
        .on('end', () => resolve(outputPath))
        .on('error', (err: any) => reject(new Error(`Failed to convert HDR to SDR: ${err.message}`)))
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
