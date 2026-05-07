const http = require('http');
const fs = require('fs');
const path = require('path');

// Port number where the server will run
const PORT = 3000;

/*
-------------------------------------------------
Helper Function
-------------------------------------------------
This function reads a file and sends the response.
It helps avoid repeating the same code multiple times.
*/

function serveFile(filePath, contentType, response, statusCode = 200) {
  fs.readFile(filePath, (error, data) => {

    // Handle file reading errors
    if (error) {
      response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('500 - Internal Server Error');
      return;
    }

    // Send successful response
    response.writeHead(statusCode, { 'Content-Type': contentType });
    response.end(data);
  });
}

/*
-------------------------------------------------
Create HTTP Server
-------------------------------------------------
Checks the requested URL and serves pages accordingly.
*/

const server = http.createServer((request, response) => {

  const url = request.url;

  // Home Route
  if (url === '/' || url === '/home') {

    serveFile(
      path.join(__dirname, 'pages', 'index.html'),
      'text/html',
      response
    );
  }

  // About Route
  else if (url === '/about') {

    serveFile(
      path.join(__dirname, 'pages', 'about.html'),
      'text/html',
      response
    );
  }

  // Contact Route
  else if (url === '/contact') {

    serveFile(
      path.join(__dirname, 'pages', 'contact.html'),
      'text/html',
      response
    );
  }

  // CSS File Route
  else if (url === '/style.css') {

    serveFile(
      path.join(__dirname, 'style.css'),
      'text/css',
      response
    );
  }

  // 404 Route
  else {

    serveFile(
      path.join(__dirname, 'pages', '404.html'),
      'text/html',
      response,
      404
    );
  }
});

/*
-------------------------------------------------
Start Server
-------------------------------------------------
*/

server.listen(PORT, () => {
  console.log(`Server is running at: http://localhost:${PORT}`);

  console.log('Available Routes:');
  console.log('/ or /home');
  console.log('/about');
  console.log('/contact');
});