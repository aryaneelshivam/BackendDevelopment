const http = require('http');
const fs = require('fs');
const path = require('path');

// Task: Read content from index.html and write it to a text file
const htmlPath = path.join(__dirname, 'index.html');
const textPath = path.join(__dirname, 'index.txt');

fs.readFile(htmlPath, 'utf-8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    fs.writeFile(textPath, data, (err) => {
        if (err) {
            console.error("Error writing file:", err);
            return;
        }
        console.log("Successfully copied index.html content to index.txt");
    });
});

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        // Native http server requires manual file reading (res.sendFile is for Express)
        fs.readFile(htmlPath, (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end("Internal Server Error");
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else if (req.url === '/addpara' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            // Handle form data (e.g., para=value)
            const paraValue = new URLSearchParams(body).get('para');
            if (paraValue) {
                fs.appendFile(path.join(__dirname, 'paragraphs.txt'), paraValue + '\n', (err) => {
                    if (err) console.error(err);
                    res.writeHead(200, { 'Content-Type': 'text/plain' });
                    res.end("Paragraph saved successfully!");
                });
            } else {
                res.writeHead(400);
                res.end("No paragraph provided");
            }
        });
    } else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
