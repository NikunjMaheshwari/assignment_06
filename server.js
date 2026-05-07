const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((request, response) => {
  const url = request.url;

  if (url === '/' || url === '/home') {
    fs.readFile(path.join(__dirname, 'pages', 'index.html'), (error, data) => {
      if (error) {
        response.writeHead(500, { 'Content-Type': 'text/plain' });
        response.end('Internal Server Error');
        return;
      }
      response.writeHead(200, { 'Content-Type': 'text/html' });
      response.end(data);
    });
  }
  
  else if (url === '/about') {
    fs.readFile(path.join(__dirname, 'pages', 'about.html'), (error, data) => {
      if (error) {
        response.writeHead(500, { 'Content-Type': 'text/plain' });
        response.end('Internal Server Error');
        return;
      }
      response.writeHead(200, { 'Content-Type': 'text/html' });
      response.end(data);
    });
  }
  
  else if (url === '/contact') {
    fs.readFile(path.join(__dirname, 'pages', 'contact.html'), (error, data) => {
      if (error) {
        response.writeHead(500, { 'Content-Type': 'text/plain' });
        response.end('Internal Server Error');
        return;
      }
      response.writeHead(200, { 'Content-Type': 'text/html' });
      response.end(data);
    });
  }
  
  else if (url === '/style.css') {
    fs.readFile(path.join(__dirname, 'style.css'), (error, data) => {
      if (error) {
        response.writeHead(500, { 'Content-Type': 'text/plain' });
        response.end('Internal Server Error');
        return;
      }
      response.writeHead(200, { 'Content-Type': 'text/css' });
      response.end(data);
    });
  }
  
  else {
    fs.readFile(path.join(__dirname, 'pages', '404.html'), (error, data) => {
      if (error) {
        response.writeHead(500, { 'Content-Type': 'text/plain' });
        response.end('Page Not Found');
        return;
      }
      response.writeHead(404, { 'Content-Type': 'text/html' });
      response.end(data);
    });
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log('Available routes:');
  console.log('  / or /home - Home page');
  console.log('  /about - About page');
  console.log('  /contact - Contact page');
});