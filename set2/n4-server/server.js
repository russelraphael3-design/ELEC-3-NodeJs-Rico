const http = require('http');

const server = http.createServer((req, res) => {
    // Home Page
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Welcome to My Home Page!</h1>
            <h2>Raphael Russel T. Rico</h2>
            <p>IV-BSIT-B</p>
        `);
    }

    // About Page
    else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>About Me</h1>
            <p>My name is Raphael Russel T. Rico, an Information Technology student from Pangasinan State University.</p>
        `);
    }

    // Contact Page
    else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Contact Me</h1>
            <p>Email: raphael.rico@gmail.com</p>
        `);
    }

    // 404 Page
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>Page not found</p>
        `);
    }
});

// Start the server
server.listen(8000, () => {
    console.log('Server is running at http://localhost:8000');
});
