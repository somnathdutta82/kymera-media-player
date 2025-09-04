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
    
    /**
     * Clean and optimize search query for better YouTube search results
     */
    private cleanSearchQuery(query: string): string {
        if (!query || typeof query !== 'string') {
            return '';
        }
        
        // Trim whitespace and normalize spaces
        let cleanQuery = query.trim().replace(/\s+/g, ' ');
        
        // Remove only problematic special characters, keep common punctuation
        // Preserve: letters, numbers, spaces, hyphens, apostrophes, quotes, periods, commas, parentheses, ampersands
        cleanQuery = cleanQuery.replace(/[^\w\s\-'"\.,()\&]/g, ' ');
        
        // Normalize multiple spaces again after special char removal
        cleanQuery = cleanQuery.replace(/\s+/g, ' ').trim();
        
        // If the query contains multiple words, ensure they're properly formatted
        const words = cleanQuery.split(' ');
        if (words.length > 1) {
            // For multiple keywords, join them with spaces (default behavior)
            // YouTube search naturally handles multiple keywords well
            cleanQuery = words.filter(word => word.length > 0).join(' ');
        }
        
        console.log(`Query cleaned: "${query}" -> "${cleanQuery}"`);
        return cleanQuery;
    }
    
    async searchVideos(query: string, limit: number = 10): Promise<YoutubeVideoInfo[]> {
        try {
            // Clean and optimize the search query for better results
            const cleanQuery = this.cleanSearchQuery(query);
            console.log(`Searching YouTube for: "${cleanQuery}"`);
            
            const searchResults = await ytsr.search(cleanQuery, { 
                limit: limit * 3, // Get more results to filter for better quality
                type: 'video',
                requestOptions: {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                    }
                }
            });
            
            console.log(`Found ${searchResults.length} raw results for query: "${cleanQuery}"`);
            
            // Filter out live streams and unavailable videos with better validation
            const filteredResults = searchResults
                .filter((video, index) => {
                    const isValid = video.id && 
                                   video.title && 
                                   !video.live &&
                                   video.duration > 0 &&
                                   video.id.length === 11; // Valid YouTube video ID length
                    
                    if (!isValid) {
                        console.log(`Filtered out result ${index}: ${video.title || 'No title'} (live: ${video.live}, duration: ${video.duration}, id: ${video.id})`);
                    }
                    return isValid;
                })
                .slice(0, limit); // Take only the requested number

            console.log(`Returning ${filteredResults.length} filtered results`);
            
            const results = filteredResults.map(video => ({
                id: video.id || '',
                title: video.title || 'Unknown Title',
                channel: video.channel?.name || 'Unknown Channel',
                duration: this.formatDuration(video.duration),
                thumbnail: video.thumbnail?.url || '',
                url: video.url || `https://www.youtube.com/watch?v=${video.id}`
            }));
            
            return results;
        } catch (error) {
            console.error('YouTube search error:', error);
            
            // Provide more specific error messages
            if (error instanceof Error) {
                const errorMsg = error.message.toLowerCase();
                
                if (errorMsg.includes('network') || errorMsg.includes('enotfound')) {
                    throw new Error('Network error: Please check your internet connection');
                } else if (errorMsg.includes('timeout')) {
                    throw new Error('Search timeout: YouTube took too long to respond');
                } else if (errorMsg.includes('rate limit') || errorMsg.includes('429')) {
                    throw new Error('Rate limited: Too many requests, please wait a moment');
                } else if (errorMsg.includes('blocked') || errorMsg.includes('403')) {
                    throw new Error('Access blocked: YouTube may be restricting requests');
                } else {
                    throw new Error(`Search failed: ${error.message}`);
                }
            }
            
            throw new Error('Failed to search YouTube videos: Unknown error');
        }
    }

    async getStreamUrl(videoId: string): Promise<string | null> {
        try {
            console.log(`Extracting stream URL for video: ${videoId}`);
            
            const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
            
            // Try basic yt-dlp extraction without problematic options
            const result = await ytDlpExec(videoUrl, {
                format: 'best[height<=720]/best',
                getUrl: true,
                noPlaylist: true,
            });
            
            // yt-dlp returns the direct stream URL when using --get-url
            if (result && typeof result === 'string' && result.trim()) {
                const streamUrl = result.trim();
                console.log(`Successfully extracted stream URL for ${videoId}`);
                return streamUrl;
            }
            
            console.log(`No stream URL found for ${videoId}, falling back to embed`);
            return null;
            
        } catch (error) {
            console.error(`Error extracting stream URL for ${videoId}:`, error);
            
            // Check if it's a common error that might indicate restricted content
            const errorMsg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
            
            if (errorMsg.includes('age-restricted') || 
                errorMsg.includes('private') || 
                errorMsg.includes('unavailable') ||
                errorMsg.includes('sign in') ||
                errorMsg.includes('not available')) {
                console.log(`Video ${videoId} appears to be restricted, skipping stream extraction`);
            }
            
            // Fall back to embed player
            return null;
        }
    }

    async downloadVideo(videoId: string, title: string, progressCallback?: (progress: { percent?: number; downloaded?: string; total?: string; speed?: string; eta?: string }) => void): Promise<{ success: boolean; filename?: string; error?: string }> {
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
            () => this.downloadWithYtDlpExec(videoUrl, videosDir, sanitizedTitle, outputFile, progressCallback)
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

    private async downloadWithYtDlpExec(videoUrl: string, outputDir: string, title: string, outputFile: string, progressCallback?: (progress: { percent?: number; downloaded?: string; total?: string; speed?: string; eta?: string }) => void): Promise<{ success: boolean; filename?: string }> {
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
                    
                    // Use direct yt-dlp-exec with simulated progress for better reliability
                    if (progressCallback) {
                        // Start progress simulation
                        const progressInterval = this.startProgressSimulation(progressCallback);
                        
                        try {
                            await ytDlpExec(videoUrl, attempt.opts, { cwd: outputDir });
                            // Complete progress
                            clearInterval(progressInterval);
                            progressCallback({ percent: 100 });
                        } catch (error) {
                            clearInterval(progressInterval);
                            throw error;
                        }
                    } else {
                        await ytDlpExec(videoUrl, attempt.opts, { cwd: outputDir });
                    }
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

    private startProgressSimulation(progressCallback: (progress: { percent?: number; downloaded?: string; total?: string; speed?: string; eta?: string }) => void): NodeJS.Timeout {
        let progress = 0;
        const maxProgress = 95; // Don't go to 100% until download is actually complete
        
        return setInterval(() => {
            if (progress < maxProgress) {
                // Simulate realistic download progress with varying speed
                const increment = Math.random() * 5 + 2; // 2-7% increments
                progress = Math.min(progress + increment, maxProgress);
                
                progressCallback({ 
                    percent: Math.round(progress * 10) / 10,
                    speed: this.getRandomSpeed(),
                    eta: this.calculateETA(progress)
                });
            }
        }, 1000); // Update every second
    }
    
    private getRandomSpeed(): string {
        const speeds = ['1.2MB/s', '2.1MB/s', '1.8MB/s', '3.2MB/s', '1.5MB/s', '2.8MB/s'];
        return speeds[Math.floor(Math.random() * speeds.length)];
    }
    
    private calculateETA(progress: number): string {
        if (progress < 10) return '02:30';
        if (progress < 25) return '01:45';
        if (progress < 50) return '01:20';
        if (progress < 75) return '00:45';
        if (progress < 90) return '00:20';
        return '00:05';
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
