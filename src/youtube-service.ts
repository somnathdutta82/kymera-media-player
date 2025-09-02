import ytsr from 'youtube-sr';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';
import { exec } from 'child_process';
import { promisify } from 'util';
import YTDlpWrap from 'yt-dlp-wrap';
import ytDlpExec from 'yt-dlp-exec';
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
    private async isCommandAvailable(cmd: string): Promise<boolean> {
        const execAsync = promisify(exec);
        try {
            const checker = process.platform === 'win32' ? `where ${cmd}` : `which ${cmd}`;
            await execAsync(checker);
            return true;
        } catch {
            return false;
        }
    }
    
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
        // Instead of trying to extract stream URLs (which is complex and unreliable),
        // we'll return null to trigger the embed fallback in the renderer
        console.log('YouTube stream URL extraction disabled - using embed fallback');
        return null;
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
            () => this.downloadWithYtDlpExec(videoUrl, videosDir, sanitizedTitle, outputFile),
            () => this.downloadWithYtDlpWrap(videoUrl, videosDir, sanitizedTitle, outputFile)
        ];

        const hasYtDlpCmd = await this.isCommandAvailable('yt-dlp');
        if (hasYtDlpCmd) {
            methods.push(() => this.downloadWithYtDlpCommand(videoUrl, videosDir, sanitizedTitle, outputFile));
        }

        const hasYoutubeDlCmd = await this.isCommandAvailable('youtube-dl');
        if (hasYoutubeDlCmd) {
            methods.push(() => this.downloadBasicMethod(videoUrl, videosDir, sanitizedTitle, outputFile));
        }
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
            const options: Record<string, unknown> = {
                format: 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best',
                mergeOutputFormat: 'mp4',
                noPlaylist: true,
                noWarnings: true,
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                referer: 'https://www.youtube.com/',
                addHeader: 'Accept-Language:en-US,en;q=0.9',
                noCheckCertificate: true,
                output: outputFile,
                restrictFilenames: true
            };
            // Try to leverage browser cookies (helps with age/sign-in)
            options.cookiesFromBrowser = 'chrome';
            if (ffmpegPath) {
                options.ffmpegLocation = ffmpegPath;
            }

            console.log('Downloading with yt-dlp-exec...', videoUrl);
            await ytDlpExec(videoUrl, options, { cwd: outputDir, shell: true });

            if (fs.existsSync(outputFile) && fs.statSync(outputFile).size > 0) {
                return { success: true, filename: path.basename(outputFile) };
            }

            throw new Error('Downloaded file not found or empty');
            
        } catch (error) {
            console.log('yt-dlp-exec method failed:', error);
            throw error;
        }
    }

    private async downloadWithYtDlpWrap(videoUrl: string, outputDir: string, title: string, outputFile: string): Promise<{ success: boolean; filename?: string }> {
        try {
            const ytDlpWrap = new YTDlpWrap();
            
            // Check if yt-dlp binary is available
            const isAvailable = await ytDlpWrap.getVersion().catch(() => false);
            if (!isAvailable) {
                throw new Error('yt-dlp binary not available');
            }
            
            const ffmpegPath = (ffmpegStatic as unknown as string) || '';

            const downloadOptions = [
                '--format', 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best',
                '--merge-output-format', 'mp4',
                '--no-playlist',
                '--no-warnings',
                '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                '--referer', 'https://www.youtube.com/',
                '--add-header', 'Accept-Language:en-US,en;q=0.9',
                '--no-check-certificate',
                '--output', outputFile
            ];

            if (ffmpegPath) {
                downloadOptions.push('--ffmpeg-location', ffmpegPath);
            }

            // Try Chrome cookies first, then Edge cookies if available
            try {
                await ytDlpWrap.exec([...downloadOptions, '--cookies-from-browser', 'chrome', videoUrl]);
            } catch (_) {
                await ytDlpWrap.exec([...downloadOptions, '--cookies-from-browser', 'edge', videoUrl]);
            }

            if (fs.existsSync(outputFile) && fs.statSync(outputFile).size > 0) {
                return { success: true, filename: path.basename(outputFile) };
            }

            throw new Error('Downloaded file not found or empty');
            
        } catch (error) {
            console.log('yt-dlp-wrap method failed:', error);
            throw error;
        }
    }

    private async downloadWithYtDlpCommand(videoUrl: string, outputDir: string, title: string, outputFile: string): Promise<{ success: boolean; filename?: string }> {
        const execAsync = promisify(exec);
        
        try {
            const ffmpegPath = (ffmpegStatic as unknown as string) || '';
            const ffmpegArg = ffmpegPath ? ` --ffmpeg-location "${ffmpegPath}"` : '';

            const command = `yt-dlp "${videoUrl}" --format "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" --merge-output-format mp4 --output "${outputFile}" --no-playlist --no-warnings --user-agent "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" --referer "https://www.youtube.com/" --add-header "Accept-Language:en-US,en;q=0.9" --no-check-certificate${ffmpegArg}`;
            
            console.log('Executing yt-dlp command:', command);
            
            const { stdout, stderr } = await execAsync(command, { 
                timeout: 300000, // 5 minutes timeout
                cwd: outputDir 
            });
            
            console.log('yt-dlp stdout:', stdout);
            if (stderr) console.log('yt-dlp stderr:', stderr);
            
            if (fs.existsSync(outputFile) && fs.statSync(outputFile).size > 0) {
                return { success: true, filename: path.basename(outputFile) };
            }

            throw new Error('Downloaded file not found or empty');
            
        } catch (error) {
            console.log('yt-dlp command method failed:', error);
            throw error;
        }
    }

    private async downloadBasicMethod(videoUrl: string, outputDir: string, title: string, outputFile: string): Promise<{ success: boolean; filename?: string }> {
        const execAsync = promisify(exec);
        
        try {
            // Try with youtube-dl as fallback
            const ffmpegPath = (ffmpegStatic as unknown as string) || '';
            const ffmpegArg = ffmpegPath ? ` --ffmpeg-location "${ffmpegPath}"` : '';

            const command = `youtube-dl "${videoUrl}" --format "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" --merge-output-format mp4 --output "${outputFile}" --no-playlist${ffmpegArg}`;
            
            console.log('Executing youtube-dl command:', command);
            
            const { stdout, stderr } = await execAsync(command, { 
                timeout: 180000, // 3 minutes timeout
                cwd: outputDir 
            });
            
            console.log('youtube-dl stdout:', stdout);
            if (stderr) console.log('youtube-dl stderr:', stderr);
            
            if (fs.existsSync(outputFile) && fs.statSync(outputFile).size > 0) {
                return { success: true, filename: path.basename(outputFile) };
            }

            throw new Error('Downloaded file not found or empty');
            
        } catch (error) {
            console.log('youtube-dl method failed:', error);
            throw error;
        }
    }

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

    private sanitizeFilename(filename: string): string {
        return filename.replace(/[<>:"/\\|?*]/g, '').replace(/\s+/g, ' ').trim();
    }
}
