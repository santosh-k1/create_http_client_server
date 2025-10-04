import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    let pathname = parsedUrl.pathname;
    console.log(`Request for ${pathname} received.`);

    // Prevent directory traversal and resolve to local file
    const safePath = path.join(__dirname, pathname.replace(/^\/+/, '') || 'index.html');

    fs.readFile(safePath, function (err, data) {
        if (err) {
            console.error(err);
            res.writeHead(404, {'Content-Type': 'text/html'});
            res.end('<h1>404 Not Found</h1>');
        } else {
            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end(data);
        }
    });
}).listen(8085);