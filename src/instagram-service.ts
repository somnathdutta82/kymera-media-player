import { spawn } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

interface InstagramSearchResult {
    id: string;
    title: string;
    description?: string;
    duration?: string;
    thumbnail?: string;
    url: string;
    type: 'video' | 'reel' | 'story';
}

interface InstagramDownloadResult {
    success: boolean;
    error?: string;
    filePath?: string;
    filename?: string;
}

export class InstagramService {
    private async isCommandAvailable(command: string): Promise<boolean> {
        return new Promise((resolve) => {
            const child = spawn(process.platform === 'win32' ? 'where' : 'which', [command], {
                stdio: 'ignore'
            });
            
            child.on('close', (code) => {
                resolve(code === 0);
            });
            
            child.on('error', () => {
                resolve(false);
            });
        });
    }

    private extractInstagramId(url: string): string | null {
        // Enhanced pattern matching similar to fastvideosave.net
        const patterns = [
            /instagram\.com\/p\/([A-Za-z0-9_-]+)/,
            /instagram\.com\/reel\/([A-Za-z0-9_-]+)/,
            /instagram\.com\/reels\/([A-Za-z0-9_-]+)/,
            /instagram\.com\/tv\/([A-Za-z0-9_-]+)/,
            /instagram\.com\/stories\/[^\/]+\/([A-Za-z0-9_-]+)/,
            /instagr\.am\/p\/([A-Za-z0-9_-]+)/,
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match) return match[1];
        }
        return null;
    }

    private sanitizeFilename(filename: string): string {
        return filename
            .replace(/[<>:"/\\|?*]/g, '_')
            .replace(/\s+/g, '_')
            .substring(0, 200);
    }

    private getDownloadsPath(): string {
        // Use the same downloads directory as YouTube service
        const downloadsPath = path.join(os.homedir(), 'Downloads', 'VideoPlayer');
        if (!fs.existsSync(downloadsPath)) {
            fs.mkdirSync(downloadsPath, { recursive: true });
        }
        return downloadsPath;
    }

    // Method 1: Enhanced yt-dlp-exec with Instagram-specific options (like fastvideosave.net approach)
    private async downloadWithYtDlpExec(url: string, outputPath: string): Promise<InstagramDownloadResult> {
        try {
            const ytDlpExec = require('yt-dlp-exec').default;
            const ffmpegStatic = require('ffmpeg-static');

            // Instagram-specific options similar to professional downloaders
            const options = {
                output: outputPath,
                format: 'best[ext=mp4]/bestvideo[ext=mp4]+bestaudio[ext=m4a]/best',
                mergeOutputFormat: 'mp4',
                ffmpegLocation: ffmpegStatic,
                
                // Enhanced headers for Instagram (mimics fastvideosave.net approach)
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                referer: 'https://www.instagram.com/',
                addHeader: [
                    'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                    'Accept-Language: en-US,en;q=0.5',
                    'Accept-Encoding: gzip, deflate',
                    'DNT: 1',
                    'Connection: keep-alive',
                    'Upgrade-Insecure-Requests: 1',
                    'Sec-Fetch-Dest: document',
                    'Sec-Fetch-Mode: navigate',
                    'Sec-Fetch-Site: none',
                    'Cache-Control: max-age=0'
                ],
                
                // Instagram-specific extraction options
                extractFlat: false,
                noPlaylist: true,
                noWarnings: true,
                ignoreErrors: false,
                
                // Cookie-based authentication (for logged-in users)
                cookiesFromBrowser: 'chrome',
                
                // Additional Instagram optimizations
                writeInfoJson: false,
                writeDescription: false,
                writeThumbnail: false,
                
                // Retry and timeout options
                retries: 3,
                fragmentRetries: 3,
                socketTimeout: 30,
                
                // Instagram-specific options
                noCheckCertificate: true,
                preferFreeFormats: false,
                
                // Format selection priorities (high quality like fastvideosave.net)
                formatSort: [
                    'res:1080',
                    'ext:mp4:m4a',
                    'hasaud',
                    'lang:en'
                ]
            };

            const result = await ytDlpExec(url, options);
            
            if (fs.existsSync(outputPath)) {
                const stats = fs.statSync(outputPath);
                if (stats.size > 0) {
                    console.log('Instagram download successful with yt-dlp-exec');
                    return { 
                        success: true, 
                        filePath: outputPath,
                        filename: path.basename(outputPath)
                    };
                }
            }
            
            return { success: false, error: 'Download completed but file not found or empty' };
        } catch (error) {
            console.error('yt-dlp-exec failed:', error);
            return { success: false, error: `yt-dlp-exec failed: ${error instanceof Error ? error.message : 'Unknown error'}` };
        }
    }

    // Method 2: yt-dlp-wrap with Instagram optimizations
    private async downloadWithYtDlpWrap(url: string, outputPath: string): Promise<InstagramDownloadResult> {
        try {
            const YTDlpWrap = require('yt-dlp-wrap').default;
            const ffmpegStatic = require('ffmpeg-static');
            
            const ytDlpWrap = new YTDlpWrap();
            
            const args = [
                url,
                '--output', outputPath,
                '--format', 'best[ext=mp4]/bestvideo[ext=mp4]+bestaudio[ext=m4a]/best',
                '--merge-output-format', 'mp4',
                '--ffmpeg-location', ffmpegStatic,
                
                // Instagram-specific headers and options (professional approach)
                '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                '--referer', 'https://www.instagram.com/',
                '--add-header', 'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                '--add-header', 'Accept-Language: en-US,en;q=0.5',
                '--add-header', 'Connection: keep-alive',
                
                '--cookies-from-browser', 'chrome',
                '--no-check-certificate',
                '--socket-timeout', '30',
                '--retries', '3',
                '--fragment-retries', '3',
                '--no-playlist',
                '--no-warnings'
            ];

            await ytDlpWrap.execPromise(args);
            
            if (fs.existsSync(outputPath)) {
                const stats = fs.statSync(outputPath);
                if (stats.size > 0) {
                    console.log('Instagram download successful with yt-dlp-wrap');
                    return { 
                        success: true, 
                        filePath: outputPath,
                        filename: path.basename(outputPath)
                    };
                }
            }
            
            return { success: false, error: 'Download completed but file not found' };
        } catch (error) {
            console.error('yt-dlp-wrap failed:', error);
            return { success: false, error: `yt-dlp-wrap failed: ${error instanceof Error ? error.message : 'Unknown error'}` };
        }
    }

    // Method 3: System yt-dlp command with Instagram optimization
    private async downloadWithSystemYtDlp(url: string, outputPath: string): Promise<InstagramDownloadResult> {
        if (!await this.isCommandAvailable('yt-dlp')) {
            return { success: false, error: 'System yt-dlp not available' };
        }

        return new Promise((resolve) => {
            const ffmpegStatic = require('ffmpeg-static');
            
            const args = [
                url,
                '--output', outputPath,
                '--format', 'best[ext=mp4]/bestvideo[ext=mp4]+bestaudio[ext=m4a]/best',
                '--merge-output-format', 'mp4',
                '--ffmpeg-location', ffmpegStatic,
                
                // Instagram-specific optimizations
                '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                '--referer', 'https://www.instagram.com/',
                '--cookies-from-browser', 'chrome',
                '--no-check-certificate',
                '--socket-timeout', '30',
                '--retries', '3',
                '--no-playlist',
                '--no-warnings'
            ];

            const child = spawn('yt-dlp', args, { stdio: 'pipe' });
            let errorOutput = '';

            child.stderr?.on('data', (data) => {
                errorOutput += data.toString();
            });

            child.on('close', (code) => {
                if (code === 0 && fs.existsSync(outputPath)) {
                    const stats = fs.statSync(outputPath);
                    if (stats.size > 0) {
                        console.log('Instagram download successful with system yt-dlp');
                        resolve({ 
                            success: true, 
                            filePath: outputPath,
                            filename: path.basename(outputPath)
                        });
                        return;
                    }
                }
                resolve({ success: false, error: `System yt-dlp failed: ${errorOutput}` });
            });

            child.on('error', (error) => {
                resolve({ success: false, error: `Process error: ${error.message}` });
            });
        });
    }

    // Method 4: youtube-dl fallback
    private async downloadWithYoutubeDl(url: string, outputPath: string): Promise<InstagramDownloadResult> {
        if (!await this.isCommandAvailable('youtube-dl')) {
            return { success: false, error: 'youtube-dl not available' };
        }

        return new Promise((resolve) => {
            const args = [
                url,
                '--output', outputPath,
                '--format', 'mp4',
                '--merge-output-format', 'mp4',
                '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                '--referer', 'https://www.instagram.com/',
                '--no-check-certificate',
                '--socket-timeout', '30',
                '--retries', '3',
                '--no-playlist'
            ];

            const child = spawn('youtube-dl', args, { stdio: 'pipe' });
            let errorOutput = '';

            child.stderr?.on('data', (data) => {
                errorOutput += data.toString();
            });

            child.on('close', (code) => {
                if (code === 0 && fs.existsSync(outputPath)) {
                    const stats = fs.statSync(outputPath);
                    if (stats.size > 0) {
                        console.log('Instagram download successful with youtube-dl');
                        resolve({ 
                            success: true, 
                            filePath: outputPath,
                            filename: path.basename(outputPath)
                        });
                        return;
                    }
                }
                resolve({ success: false, error: `youtube-dl failed: ${errorOutput}` });
            });

            child.on('error', (error) => {
                resolve({ success: false, error: `Process error: ${error.message}` });
            });
        });
    }

    async downloadInstagramContent(url: string, outputPath?: string): Promise<InstagramDownloadResult> {
        let lastError: Error | null = null;

        try {
            // Validate Instagram URL (similar to fastvideosave.net validation)
            const postId = this.extractInstagramId(url);
            if (!postId) {
                return { 
                    success: false, 
                    error: 'Invalid Instagram URL. Please provide a valid Instagram post, reel, or story URL.' 
                };
            }

            // Prepare output path
            const downloadsPath = outputPath || this.getDownloadsPath();
            const timestamp = new Date().toISOString().replace(/:/g, '-').split('.')[0];
            const filename = this.sanitizeFilename(`instagram-${postId}-${timestamp}.%(ext)s`);
            const outputTemplate = path.join(downloadsPath, filename);

            console.log(`Starting Instagram download for: ${url}`);
            console.log(`Output template: ${outputTemplate}`);

            // Try methods in order (same approach as professional services like fastvideosave.net)
            const methods = [
                () => this.downloadWithYtDlpExec(url, outputTemplate),
                () => this.downloadWithYtDlpWrap(url, outputTemplate),
                () => this.downloadWithSystemYtDlp(url, outputTemplate),
                () => this.downloadWithYoutubeDl(url, outputTemplate)
            ];

            for (let i = 0; i < methods.length; i++) {
                try {
                    console.log(`Trying Instagram download method ${i + 1}/4`);
                    const result = await methods[i]();
                    
                    if (result.success) {
                        console.log(`Instagram download successful with method ${i + 1}`);
                        return result;
                    }
                    
                    console.log(`Method ${i + 1} failed: ${result.error}`);
                    lastError = new Error(result.error || 'Unknown error');
                } catch (error) {
                    console.error(`Method ${i + 1} error:`, error);
                    lastError = error instanceof Error ? error : new Error(String(error));
                }
            }

            // If all methods failed, provide helpful error message
            const errorMessage = lastError ? lastError.message : 'Unknown error';
            let helpfulError = `All Instagram download methods failed. Last error: ${errorMessage}`;
            
            // Add specific tips based on error type (like fastvideosave.net does)
            if (errorMessage.includes('private')) {
                helpfulError += '\n\nTip: This content is private. Make sure the Instagram account is public or you are logged into Instagram in your browser.';
            } else if (errorMessage.includes('not found') || errorMessage.includes('404')) {
                helpfulError += '\n\nTip: The content may have been deleted or the URL is incorrect.';
            } else if (errorMessage.includes('age')) {
                helpfulError += '\n\nTip: This content may be age-restricted. Try logging into Instagram in your browser first.';
            } else {
                helpfulError += '\n\nTip: Make sure the Instagram URL is correct and the content is publicly accessible. Try installing yt-dlp system-wide for better reliability.';
            }

            return { success: false, error: helpfulError };

        } catch (error) {
            console.error('Instagram download error:', error);
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return { 
                success: false, 
                error: `Instagram download failed: ${errorMessage}` 
            };
        }
    }

    async searchInstagram(query: string): Promise<InstagramSearchResult[]> {
        try {
            // Note: Instagram doesn't have a public API for searching content like YouTube
            // This would require web scraping or third-party APIs
            console.log('Instagram search functionality is not yet implemented');
            console.log('Instagram has strict API restrictions and doesn\'t provide public search APIs');
            
            // For now, return an empty array
            // In the future, this could be implemented using web scraping or third-party services
            return [];
        } catch (error) {
            console.error('Instagram search error:', error);
            throw new Error(`Instagram search failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
}
