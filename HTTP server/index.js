const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 5000;

const server = http.createServer((req, res) => {
    console.log(`Request received: ${req.method} ${req.url}`);
    
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<h1>Welcome to the Native HTTP Server</h1>');
        res.write('<p>This server was built without Express!</p>');
        res.write('<nav><a href="/about">About</a> | <a href="/api/data">API</a></nav>');
        res.end();
    } 
    
    else if (req.url === '/about' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('This is the About page. Simple text response.');
    } 
    
    // LOADING EXTERNAL HTML PAGE
    else if (req.url === '/home' && req.method === 'GET') {
        fs.readFile(path.join(__dirname, 'welcome.html'), (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }
    
    else if (req.url === '/api/data' && req.method === 'GET') {
        // Sending JSON manually
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const data = {
            message: "Hello from the API",
            timestamp: new Date(),
            status: "Success"
        };
        res.end(JSON.stringify(data));
    } 
    
    else {
        // Handle 404 - Not Found
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404: Page Not Found</h1>');
    }
});

/**
 * MICROSERVICES VS. MONOLITHS (Quick Summary)
 * 
 * MONOLITH:
 * - A single, large unit where all components (UI, Business Logic, DB access) are combined.
 * - Simple to develop and test early on.
 * - Scalability is hard: you must scale the whole app even if only one part is slow.
 * 
 * MICROSERVICES:
 * - Application is split into small, independent services (e.g., Auth service, Payment service).
 * - Each service has its own codebase and database.
 * - Scalable: you can scale just the service that needs more resources.
 * - Complex: requires network communication, service discovery, and complex deployment.
 */

server.listen(port, () => {
    console.log(`🚀 Native HTTP Server is running at http://localhost:${port}`);
});
