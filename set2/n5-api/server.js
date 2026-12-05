const http = require('http');

let students = [
    { id: 1, name: 'Juan Dela Cruz', course: 'BSIT', year: 2 },
    { id: 2, name: 'Maria Santos', course: 'BSCS', year: 1 },
    { id: 3, name: 'Pedro Reyes', course: 'BSIT', year: 3 }
];

const server = http.createServer((req, res) => {
    // Set JSON response header
    res.setHeader('Content-Type', 'application/json');

    const urlParts = req.url.split('/').filter(Boolean);
    const method = req.method;

    // GET: Retrieve all students
    if (urlParts.length === 2 && urlParts[0] === 'api' &&
        urlParts[1] === 'students' && method === 'GET') {

        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // GET: Retrieve one student by ID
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

    // POST: Add a new student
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

    // PUT: Update an existing student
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

    // DELETE: Remove a student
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

    // Handle unknown routes
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Route not found' }));
    }
});

server.listen(8001, () => {
    console.log('Student API is running at http://localhost:8001');
});
