const h = require('http');

const server = h.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello from No Server\n');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});