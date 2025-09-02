import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

// Bundled yt-dlp executor
const ytDlpExec = require('yt-dlp-exec');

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
    // Consistent app downloads directory
    const downloadsPath = path.join(os.homedir(), 'Downloads', 'Kymera');
        if (!fs.existsSync(downloadsPath)) {
            fs.mkdirSync(downloadsPath, { recursive: true });
        }
        return downloadsPath;
    }

    // Method 1: Enhanced yt-dlp-exec with Instagram-specific options (like fastvideosave.net approach)
    private async downloadWithYtDlpExec(url: string, outputPath: string): Promise<InstagramDownloadResult> {
        try {
            console.log('Attempting Instagram download with yt-dlp-exec...');
            
            // Check if required packages are available
            try {
                require('yt-dlp-exec');
                require('ffmpeg-static');
            } catch (error) {
                return { success: false, error: 'Required packages not available: yt-dlp-exec or ffmpeg-static' };
            }
            
            // Use global import
            const ffmpegStatic = require('ffmpeg-static');

            // Simplified Instagram-specific options (only using compatible flags)
            const options = {
                output: outputPath,
                format: 'best[ext=mp4]/bestvideo[ext=mp4]+bestaudio[ext=m4a]/best',
                mergeOutputFormat: 'mp4',
                ffmpegLocation: ffmpegStatic,
                
                // Basic headers for Instagram
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                referer: 'https://www.instagram.com/',
                
                // Basic options that are compatible with all yt-dlp versions
                retries: 3
            };

            console.log('Executing yt-dlp-exec with options:', { url, outputPath, format: options.format });
            const result = await ytDlpExec(url, options);
            console.log('yt-dlp-exec result:', result);
            
            // Check if file was created successfully
            const expectedFile = outputPath.replace('%(ext)s', 'mp4');
            console.log('Looking for file:', expectedFile);
            
            if (fs.existsSync(expectedFile)) {
                const stats = fs.statSync(expectedFile);
                console.log('File stats:', { size: stats.size, path: expectedFile });
                if (stats.size > 0) {
                    console.log('Instagram download successful with yt-dlp-exec');
                    return { 
                        success: true, 
                        filePath: expectedFile,
                        filename: path.basename(expectedFile)
                    };
                }
            }
            
            return { success: false, error: 'Download completed but file not found or empty' };
        } catch (error) {
            console.error('yt-dlp-exec failed:', error);
            return { success: false, error: `yt-dlp-exec failed: ${error instanceof Error ? error.message : 'Unknown error'}` };
        }
    }

    // Removed yt-dlp-wrap fallback to reduce dependencies and complexity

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

            // Use only yt-dlp-exec (most reliable npm package method)
            try {
                console.log(`Attempting Instagram download with yt-dlp-exec...`);
                const result = await this.downloadWithYtDlpExec(url, outputTemplate);
                
                if (result.success) {
                    console.log('Instagram download successful:', result);
                    return result;
                } else {
                    console.log('yt-dlp-exec failed:', result.error);
                }
            } catch (error) {
                console.error('yt-dlp-exec failed:', error);
            }

            // If yt-dlp-exec failed, provide helpful error message
            return {
                success: false,
                error: `Instagram download failed. Error: yt-dlp-exec not available\n\nTip: Make sure the Instagram URL is correct and the content is publicly accessible.`
            };
        } catch (error) {
            console.error('Instagram download error:', error);
            return {
                success: false,
                error: `Instagram download failed. Error: ${error instanceof Error ? error.message : String(error)}\n\nTip: Make sure the Instagram URL is correct and the content is publicly accessible.`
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
