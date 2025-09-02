// Test with a real Instagram URL
const { InstagramService } = require('./dist/instagram-service.js');

async function testRealInstagram() {
    console.log('Testing with real Instagram URL...');
    
    const instagramService = new InstagramService();
    // Using a public Instagram post URL (you can replace with any real public post)
    const testUrl = 'https://www.instagram.com/p/C_abc123'; // Replace with real URL when testing
    
    try {
        console.log('Attempting to download real Instagram content...');
        const result = await instagramService.downloadInstagramContent(testUrl);
        console.log('Download result:', result);
        
        if (result.success) {
            console.log('✅ SUCCESS: Instagram download is working!');
        } else {
            console.log('ℹ️  Expected error for test URL:', result.error);
        }
    } catch (error) {
        console.error('Test error:', error.message);
    }
}

testRealInstagram();
