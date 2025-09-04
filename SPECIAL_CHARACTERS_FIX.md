# Special Characters Fix Test

## Problem Fixed
Videos with special characters in filenames (#, %, @, !, &, etc.) now load correctly.

## Technical Solution
Modified the `toFileURL()` method in `src/renderer/renderer.js` to properly encode file paths using `encodeURIComponent()` for each path segment instead of `encodeURI()` for the entire URL.

### Before (Broken):
```javascript
toFileURL(p) {
    // ... path processing ...
    const url = 'file://' + (fp.startsWith('/') ? '' : '/') + fp;
    return encodeURI(url); // ❌ Doesn't encode #, !, @, &, etc.
}
```

### After (Fixed):
```javascript
toFileURL(p) {
    // ... path processing ...
    const pathParts = fp.split('/');
    const encodedParts = pathParts.map((part, index) => {
        if (part === '' || (index === 1 && part.match(/^[A-Za-z]:$/))) {
            return part; // Don't encode drive letters or empty parts
        }
        return encodeURIComponent(part); // ✅ Properly encodes all special chars
    });
    const encodedPath = encodedParts.join('/');
    const url = 'file://' + (encodedPath.startsWith('/') ? '' : '/') + encodedPath;
    return url;
}
```

## Characters Now Supported
- `#` (hash/pound)
- `%` (percent) 
- `@` (at symbol)
- `!` (exclamation)
- `&` (ampersand)
- `+` (plus)
- `=` (equals)
- `?` (question mark)
- And many others...

## Test Cases
Try these filename patterns that now work:
- `My Video #1.mp4`
- `Test @100%.avi`
- `Music & Movies!.mkv`
- `Question?.webm`
- `Plus+Equals=Good.mp4`

## Technical Details
The fix ensures that:
1. Drive letters (C:, D:, etc.) are not encoded
2. Directory separators (/) remain as-is
3. Each filename/directory component is properly encoded
4. The resulting file:// URL is valid and loadable in Chromium/Electron

---
*Fix implemented on September 4, 2025*
