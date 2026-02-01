const http = require('http');

http.createServer((req, res) => {
  if (req.url === '/hello') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from backend VM');
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
}).listen(3000, '0.0.0.0');

console.log('Backend running on port 3000');
