const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'application/javascript; charset=UTF-8',
    '.json': 'application/json; charset=UTF-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.webmanifest': 'application/manifest+json'
};

const server = http.createServer((req, res) => {
    // Parse safe pathname
    let reqUrl = new URL(req.url, `http://${req.headers.host}`);
    let safePath = decodeURIComponent(reqUrl.pathname);

    if (safePath === '/' || safePath === '') {
        safePath = '/index.html';
    }

    let filePath = path.join(PUBLIC_DIR, safePath);

    // Security check: prevent directory traversal
    if (!filePath.startsWith(PUBLIC_DIR)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        return res.end('403 Forbidden');
    }

    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            // Check if appending .html matches (clean URLs e.g. /catalog -> /catalog.html)
            const htmlCandidate = filePath + '.html';
            if (fs.existsSync(htmlCandidate)) {
                filePath = htmlCandidate;
            } else {
                // Fallback 404
                res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
                return res.end('<h1>404 Not Found</h1><p><a href="/">Return to DBSLagosFashion Home</a></p>');
            }
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        // Set security and compression/caching headers
        const headers = {
            'Content-Type': contentType,
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'SAMEORIGIN'
        };

        // Cache static images and fonts for 7 days, HTML for 1 hour
        if (ext.match(/\.(jpg|jpeg|png|webp|svg|ico)$/)) {
            headers['Cache-Control'] = 'public, max-age=604800, immutable';
        } else if (ext === '.html') {
            headers['Cache-Control'] = 'public, max-age=3600';
        }

        res.writeHead(200, headers);
        fs.createReadStream(filePath).pipe(res);
    });
});

server.listen(PORT, () => {
    console.log(`DBSLagosFashion server running on port ${PORT}`);
});
