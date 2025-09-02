// Test Instagram download to identify the exact error
const { InstagramService } = require('./dist/instagram-service.js');

async function testInstagramDownload() {
    console.log('Testing Instagram download functionality...');
    
    const instagramService = new InstagramService();
    const testUrl = 'https://www.instagram.com/p/test'; // Test URL
    
    try {
        console.log('Attempting to download Instagram content...');
        const result = await instagramService.downloadInstagramContent(testUrl);
        console.log('Download result:', result);
    } catch (error) {
        console.error('ERROR DETAILS:');
        console.error('Message:', error.message);
        console.error('Stack:', error.stack);
        console.error('Error type:', typeof error);
        console.error('Error constructor:', error.constructor.name);
    }
}

testInstagramDownload();
