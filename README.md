# Laundry Mart - Node.js Web Server

A simple web server built with Node.js that routes requests to different HTML pages.

## How to Run

1. **Navigate to the project:**
   ```
   cd assignment_06
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Start the server:**
   ```
   npm start
   ```

4. **Open in browser:**
   Go to `http://localhost:3000`

5. **Stop the server:**
   Press `Ctrl + C`

## Project Structure

```
assignment_06/
├── server.js           # Main server file with routing
├── style.css           # CSS styling for all pages
├── package.json        # npm configuration
└── pages/              # HTML pages
    ├── index.html      # Home page
    ├── about.html      # About page
    ├── contact.html    # Contact page
    └── 404.html        # Error page
```

## Available Routes

| Route | Page |
|-------|------|
| `/` or `/home` | Home page |
| `/about` | About page |
| `/contact` | Contact page |
| Any other route | 404 error page |

## How It Works

The server uses Node.js's `http` module to listen on port 3000. When a user visits a route:

1. **Request arrives** - Server receives the URL path (e.g., `/about`)
2. **Routing** - Server checks the path with if-else statements
3. **File reading** - Uses `fs.readFile()` to read the appropriate HTML file
4. **Response** - Sends the HTML file with proper HTTP headers
5. **Error handling** - If the route doesn't exist, it sends the 404 page

**HTTP Status Codes:**
- `200` - Page found and served successfully
- `404` - Page not found (serves 404.html)
- `500` - Internal server error

## Test Results

All routes tested and working:
- ✅ `/` → Home page (200 OK)
- ✅ `/home` → Home page (200 OK)
- ✅ `/about` → About page (200 OK)
- ✅ `/contact` → Contact page (200 OK)
- ✅ `/invalid` → 404 page (404 Not Found)

## Key Code Concepts

**Server Creation:**
```javascript
const server = http.createServer((request, response) => {
  const url = request.url;
  // Route handling here
});
```

**Routing:**
```javascript
if (url === '/') {
  fs.readFile(path.join(__dirname, 'pages', 'index.html'), (error, data) => {
    response.writeHead(200, { 'Content-Type': 'text/html' });
    response.end(data);
  });
}
```

**Setting Content Type:**
```javascript
response.writeHead(200, { 'Content-Type': 'text/html' });
```

---

**Technology:** Node.js, HTTP Module, HTML, CSS
