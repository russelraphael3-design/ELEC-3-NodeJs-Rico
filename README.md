# ELEC 3 – Node.js Programming Activities

**Author:** Raphael Russel T. Rico

## About the Project

This repository contains my hands-on activities and exercises for ELEC 3 – Node.js. It showcases my learning progress in Node.js development, JavaScript programming, modular programming, file management, and the use of built-in and external Node.js modules.

Each activity focuses on different programming concepts and practical applications using Node.js.

## Activities

### N1 – Node.js Project Setup

**Description:**

This activity demonstrates the basic setup of a Node.js project using npm. It includes initializing a project, installing external packages, configuring project scripts, and displaying the current date and time using the Day.js library.

**Concepts and Tools Used:**
- Node.js
- JavaScript
- npm (Node Package Manager)
- Day.js
- Nodemon
- package.json
- package-lock.json

**Features:**
- Displays a personalized welcome message.
- Shows the current date and time.
- Uses Day.js for date and time formatting.
- Uses Nodemon for automatic application restarting during development.

**How to Run:**

```bash
cd n1-setup
npm install
npm start
```

For development mode:

```bash
npm run dev
```

---

### N2 – Modular Calculator

**Description:**

This activity demonstrates modular programming in Node.js by creating a command-line calculator. It separates mathematical operations and result formatting into different modules to make the code organized, reusable, and easier to maintain.

**Concepts and Tools Used:**
- Node.js
- JavaScript
- CommonJS Modules (`require` and `module.exports`)
- Built-in OS Module
- Command-line Arguments (`process.argv`)
- Array Methods (`reduce`, `slice`, `some`)
- Error Handling (`try...catch`)
- Input Validation

**Features:**
- Addition
- Subtraction
- Multiplication
- Division
- Average Calculation
- Displays the operating system platform.
- Accepts operations and numbers through command-line arguments.
- Validates operations and numerical inputs.
- Handles division by zero and invalid operations.
- Uses separate modules for mathematical operations and result formatting.

**Project Structure:**

```text
n2-calculator/
│
├── index.js
├── operations.js
└── formatter.js
```

**How to Run:**

```bash
cd n2-calculator
```

Run the calculator using the following commands:

```bash
node index.js add 10 5
node index.js subtract 10 5
node index.js multiply 10 5
node index.js divide 10 5
node index.js average 10 20 30
```

---

### N3 – File Manager

**Description:**

This activity demonstrates file management operations using Node.js built-in modules. It implements a command-line file manager that allows users to create, read, update, delete, and list files inside a designated folder.

**Concepts and Tools Used:**
- Node.js
- JavaScript
- File System Module (`fs`)
- Path Module (`path`)
- Command-line Arguments (`process.argv`)
- Callback Functions
- File Handling
- Switch Statements
- Synchronous and Asynchronous File Operations

**Features:**
- **Create** – Creates a new file with the provided content.
- **Read** – Reads and displays the contents of an existing file.
- **Update** – Appends new content to an existing file.
- **Delete** – Removes an existing file.
- **List** – Displays file information, including full path, filename, extension, and contents.
- Includes basic error handling for missing files and invalid commands.

**Project Structure:**

```text
n3-file-manager/
│
├── index.js
└── files/
```

**How to Run:**

```bash
cd n3-file-manager
```

Available commands:

**Create a file:**

```bash
node index.js create sample.txt Hello World
```

**Read a file:**

```bash
node index.js read sample.txt
```

**Update a file:**

```bash
node index.js update sample.txt Additional Content
```

**Delete a file:**

```bash
node index.js delete sample.txt
```

**List all files:**

```bash
node index.js list
```

---

## Technologies Used

| Technology | Description |
|---|---|
| Node.js | JavaScript runtime environment |
| JavaScript | Main programming language |
| npm | Package manager for Node.js |
| Day.js | Date and time manipulation library |
| Nodemon | Automatically restarts the application during development |
| VS Code | Code editor |
| Git | Version control system |
| GitHub | Repository hosting and collaboration platform |

## Installation and Setup

1. Make sure Node.js and npm are installed on your computer.
2. Clone this repository:

   ```bash
   git clone https://github.com/russelraphael3-design/ELEC-3-NodeJs-Rico.git
   ```

3. Navigate to the project folder:

   ```bash
   cd ELEC-3-NodeJs-Rico
   ```

4. Open the project in Visual Studio Code:

   ```bash
   code .
   ```

5. Navigate to the specific activity folder you want to run.
6. Install the required dependencies if applicable.
7. Run the corresponding JavaScript file using Node.js.


# Set 2 – Node.js Activities

**Name:** Raphael Russel T. Rico  
**Section:** IV-BSIT-B  
**Course:** ELEC-3 – Node.js

## Overview

Set 2 focuses on fundamental Node.js concepts, including creating HTTP servers, developing REST-style APIs, implementing middleware, and testing API endpoints using Postman.

## Activities

### N4 – Basic HTTP Server

**Folder:** `n4-server`

**Description:**

A basic HTTP server built using Node.js and the built-in HTTP module. It serves different pages depending on the requested URL.

**Features:**
- Home Page (`/`)
- About Page (`/about`)
- Contact Page (`/contact`)
- Custom 404 Page for unknown routes
- HTTP status codes and HTML responses

**Port:** 8000

### N5 – REST-style API

**Folder:** `n5-api`

**Description:**

A simple Student Management API developed using Node.js and the built-in HTTP module. It allows users to manage student records through different HTTP methods.

**Features:**
- Retrieve all students (GET)
- Retrieve a student by ID (GET)
- Add a new student (POST)
- Update an existing student (PUT)
- Delete a student (DELETE)
- JSON responses and HTTP status codes

**Port:** 8001

### N6 – Middleware and API Testing

**Folder:** `n6-middleware`

**Description:**

An extended version of the N5 Student Management API that implements custom middleware to handle request logging and JSON response headers.

**Features:**
- Custom Logger Middleware
- JSON Response Middleware
- HTTP method and URL logging
- Date and time logging
- Student CRUD operations
- API endpoint testing using Postman

**Port:** 8002

## Technologies Used

- Node.js
- JavaScript
- Built-in HTTP Module
- JSON
- Postman
- Visual Studio Code

## Folder Structure

```text
set2/
│
├── n4-server/
│   ├── server.js
│   ├── package.json
│   └── screenshots/
│
├── n5-api/
│   ├── server.js
│   ├── package.json
│   └── README.md
│
└── n6-middleware/
    ├── server.js
    ├── package.json
    ├── README.md
    ├── N6_answers.docx
    └── screenshots/
```

## Learning Outcomes

Through these activities, I gained practical experience in creating HTTP servers, handling client requests and server responses, developing REST-style APIs, implementing custom middleware, and testing API endpoints using Postman.

## Author

**Raphael Russel T. Rico**

ELEC 3 – Node.js Programming Activities

---

*This repository serves as a documentation of my learning journey and practical application of Node.js programming concepts.*