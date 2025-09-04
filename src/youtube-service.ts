import ytsr from 'youtube-sr';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';
import { exec } from 'child_process';
import { promisify } from 'util';
// Use yt-dlp-exec (bundled binary) for reliability
// eslint-disable-next-line @typescript-eslint/no-var-requires
const ytDlpExec = require('yt-dlp-exec');
// Use bundled ffmpeg for merging DASH streams
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import ffmpegStatic from 'ffmpeg-static';

interface YoutubeVideoInfo {
    id: string;
    title: string;
    channel: string;
    duration: string;
    thumbnail: string;
    url: string;
}

export class YoutubeService {
    
    async searchVideos(query: string, limit: number = 10): Promise<YoutubeVideoInfo[]> {
        try {
            const searchResults = await ytsr.search(query, { 
                limit: limit * 2, // Get more results to filter
                type: 'video'
            });
            
            // Filter out live streams and unavailable videos
            const filteredResults = searchResults
                .filter(video => 
                    video.id && 
                    video.title && 
                    !video.live &&
                    video.duration > 0
                )
                .slice(0, limit); // Take only the requested number

            return filteredResults.map(video => ({
                id: video.id || '',
                title: video.title || 'Unknown Title',
                channel: video.channel?.name || 'Unknown Channel',
                duration: this.formatDuration(video.duration),
                thumbnail: video.thumbnail?.url || '',
                url: video.url || ''
            }));
        } catch (error) {
            console.error('YouTube search error:', error);
            throw new Error('Failed to search YouTube videos');
        }
    }

    async getStreamUrl(videoId: string): Promise<string | null> {
        try {
            console.log('Attempting to get YouTube stream URL for:', videoId);
            
            // Use yt-dlp to get the best stream URL
            const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
            const result = await ytDlpExec(videoUrl, {
                dumpSingleJson: true,
                format: 'best[ext=mp4]/best',
                noCheckCertificates: true,
                noWarnings: true,
                preferFreeFormats: true,
                addHeader: [
                    'User-Agent:Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                ]
            });

            if (result && result.url) {
                console.log('Successfully extracted stream URL');
                return result.url;
            } else {
                console.log('No stream URL available, using embed fallback');
                return null;
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            console.log('Stream URL extraction failed, using embed fallback:', errorMessage);
            return null;
        }
    }

    async downloadVideo(videoId: string, title: string): Promise<{ success: boolean; filename?: string; error?: string }> {
        const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
        const videosDir = path.join(os.homedir(), 'Videos');
        
        // Ensure Videos directory exists
        if (!fs.existsSync(videosDir)) {
            fs.mkdirSync(videosDir, { recursive: true });
        }
        
        // Sanitize filename
        const sanitizedTitle = this.sanitizeFilename(title);
        const filename = `${sanitizedTitle}.mp4`;
        const outputFile = path.join(videosDir, filename);
        
        console.log(`Starting download for: ${title}`);
        console.log(`Video URL: ${videoUrl}`);
        console.log(`Output path: ${outputFile}`);
        
        // Build method list dynamically based on availability
        const methods: Array<() => Promise<{ success: boolean; filename?: string }>> = [
            () => this.downloadWithYtDlpExec(videoUrl, videosDir, sanitizedTitle, outputFile)
        ];
    let lastError: unknown = undefined;
        for (let i = 0; i < methods.length; i++) {
            try {
                console.log(`Trying download method ${i + 1}...`);
                const result = await methods[i]();
                
                if (result && result.success) {
                    console.log(`Download successful with method ${i + 1}`);
                    return result;
                }
            } catch (error) {
                console.log(`Method ${i + 1} failed:`, error);
        lastError = error;
            }
        }
        
        return {
            success: false,
    error: `All download methods failed. Ensure ffmpeg/yt-dlp are available (bundled ffmpeg is used when possible). The video may be region-locked or private. Last error: ${lastError instanceof Error ? lastError.message : String(lastError)}`
        };
    }

    private async downloadWithYtDlpExec(videoUrl: string, outputDir: string, title: string, outputFile: string): Promise<{ success: boolean; filename?: string }> {
        try {
            const ffmpegPath = (ffmpegStatic as unknown as string) || '';
            const baseOptions: Record<string, unknown> = {
                format: 'bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/best',
                mergeOutputFormat: 'mp4',
                noPlaylist: true,
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                referer: 'https://www.youtube.com/',
                output: outputFile,
                restrictFilenames: true
            };
            if (ffmpegPath) {
                baseOptions.ffmpegLocation = ffmpegPath;
            }

            const attempts: Array<{ label: string; opts: Record<string, unknown> }> = [
                { label: 'no-cookies', opts: { ...baseOptions } },
                { label: 'cookies-chrome', opts: { ...baseOptions, cookiesFromBrowser: 'chrome' } },
                { label: 'cookies-edge', opts: { ...baseOptions, cookiesFromBrowser: 'edge' } },
            ];

            let lastError: unknown = undefined;
            for (const attempt of attempts) {
                try {
                    console.log(`Downloading with yt-dlp-exec (${attempt.label})...`, videoUrl);
                    await ytDlpExec(videoUrl, attempt.opts, { cwd: outputDir });
                    // success
                    if (fs.existsSync(outputFile) && fs.statSync(outputFile).size > 0) {
                        return { success: true, filename: path.basename(outputFile) };
                    }
                    // if file didn't appear, throw to try next attempt
                    throw new Error('Downloaded file not found or empty');
                } catch (err) {
                    lastError = err;
                    const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
                    // If cookie DB copy failed, try next attempt without aborting
                    if (msg.includes('could not copy chrome cookie database') || msg.includes('cookies-from-browser')) {
                        console.warn(`Cookie extraction failed in attempt ${attempt.label}, trying next method...`);
                        continue;
                    }
                    // For other errors, still try next attempt
                    console.warn(`Attempt ${attempt.label} failed:`, err);
                }
            }

            // All attempts failed
            throw lastError instanceof Error ? lastError : new Error(String(lastError ?? 'Unknown error'));

            if (fs.existsSync(outputFile) && fs.statSync(outputFile).size > 0) {
                return { success: true, filename: path.basename(outputFile) };
            }

            throw new Error('Downloaded file not found or empty');
            
        } catch (error) {
            console.log('yt-dlp-exec method failed:', error);
            throw error;
        }
    }

    // Removed system command fallbacks to keep implementation self-contained

    private formatDuration(duration: number): string {
        if (!duration) return 'Unknown';
        
        const hours = Math.floor(duration / 3600);
        const minutes = Math.floor((duration % 3600) / 60);
        const seconds = duration % 60;
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        } else {
            return `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    async getVideoInfo(videoId: string): Promise<{ success: boolean; video?: any; error?: string }> {
        try {
            // Use youtube-sr to get video info by ID
            const video = await ytsr.getVideo(`https://www.youtube.com/watch?v=${videoId}`);
            
            if (!video) {
                return {
                    success: false,
                    error: 'Video not found or may be private/unavailable'
                };
            }
            
            // Return video info in the same format as search results
            return {
                success: true,
                video: {
                    id: videoId,
                    title: video.title || 'Unknown Title',
                    channel: video.channel?.name || 'Unknown Channel',
                    duration: this.formatDuration(video.duration || 0),
                    thumbnail: video.thumbnail?.url || '',
                    url: `https://www.youtube.com/watch?v=${videoId}`,
                    description: video.description || ''
                }
            };
        } catch (error) {
            console.error('Error getting video info:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Failed to get video information'
            };
        }
    }

    private sanitizeFilename(filename: string): string {
        return filename.replace(/[<>:"/\\|?*]/g, '').replace(/\s+/g, ' ').trim();
    }
}
