require('dotenv').config();
const http = require('http');
const greet = require('./modules/greetings');

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'My Guided Server';

console.log(`${APP_NAME} starting...`);
console.log(greet('Meshack'));

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from my first Node.js server!');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});