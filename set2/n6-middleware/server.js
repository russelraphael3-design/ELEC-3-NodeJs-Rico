
const http = require('http');

let students = [
    { id: 1, name: 'Juan Dela Cruz', course: 'BSIT', year: 2 },
    { id: 2, name: 'Maria Santos', course: 'BSCS', year: 1 },
    { id: 3, name: 'Pedro Reyes', course: 'BSIT', year: 3 }
];

// Logger Middleware
function logger(req, res, next) {
    const dateTime = new Date().toLocaleString();
    console.log(`[${dateTime}] ${req.method} ${req.url}`);
    next();
}

// JSON Middleware
function jsonMiddleware(req, res, next) {
    res.setHeader('Content-Type', 'application/json');
    next();
}

// Run Middleware
function runMiddleware(req, res, middlewares, index = 0) {
    if (index < middlewares.length) {
        middlewares[index](req, res, () => {
            runMiddleware(req, res, middlewares, index + 1);
        });
    } else {
        handleRoutes(req, res);
    }
}

// API Routes
function handleRoutes(req, res) {
    const urlParts = req.url.split('/').filter(Boolean);
    const method = req.method;

    // GET all students
    if (urlParts.length === 2 && urlParts[0] === 'api' &&
        urlParts[1] === 'students' && method === 'GET') {

        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // GET student by ID
    else if (urlParts.length === 3 && urlParts[0] === 'api' &&
        urlParts[1] === 'students' && method === 'GET') {

        const id = Number(urlParts[2]);
        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200);
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: 'Student not found' }));
        }
    }

    // POST new student
    else if (urlParts.length === 2 && urlParts[0] === 'api' &&
        urlParts[1] === 'students' && method === 'POST') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const newStudent = JSON.parse(body);

                const student = {
                    id: students.length > 0
                        ? Math.max(...students.map(s => s.id)) + 1
                        : 1,
                    ...newStudent
                };

                students.push(student);

                res.writeHead(201);
                res.end(JSON.stringify(student));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Invalid JSON data' }));
            }
        });
    }

    // PUT update student
    else if (urlParts.length === 3 && urlParts[0] === 'api' &&
        urlParts[1] === 'students' && method === 'PUT') {

        const id = Number(urlParts[2]);
        const student = students.find(s => s.id === id);

        if (!student) {
            res.writeHead(404);
            res.end(JSON.stringify({ message: 'Student not found' }));
            return;
        }

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const updatedData = JSON.parse(body);
                Object.assign(student, updatedData, { id });

                res.writeHead(200);
                res.end(JSON.stringify(student));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Invalid JSON data' }));
            }
        });
    }

    // DELETE student
    else if (urlParts.length === 3 && urlParts[0] === 'api' &&
        urlParts[1] === 'students' && method === 'DELETE') {

        const id = Number(urlParts[2]);
        const studentIndex = students.findIndex(s => s.id === id);

        if (studentIndex === -1) {
            res.writeHead(404);
            res.end(JSON.stringify({ message: 'Student not found' }));
        } else {
            const deletedStudent = students.splice(studentIndex, 1)[0];

            res.writeHead(200);
            res.end(JSON.stringify({
                message: 'Student deleted successfully',
                student: deletedStudent
            }));
        }
    }

    // Unknown route
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Route not found' }));
    }
}

// Create HTTP Server
const server = http.createServer((req, res) => {
    runMiddleware(req, res, [
        logger,
        jsonMiddleware
    ]);
});

// Start Server - N6 PORT: 8002
server.listen(8002, () => {
    console.log('N6 Student API is running at http://localhost:8002');
});
