import ytsr from 'youtube-sr';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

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
        // Instead of trying to extract stream URLs (which is complex and unreliable),
        // we'll return null to trigger the embed fallback in the renderer
        console.log('YouTube stream URL extraction disabled - using embed fallback');
        return null;
    }

    async downloadVideo(videoId: string, title: string): Promise<{ success: boolean; filename?: string; error?: string }> {
        // For now, disable download functionality as it requires stream URL extraction
        return {
            success: false,
            error: 'Download functionality temporarily disabled. YouTube videos can be played via embed.'
        };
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
