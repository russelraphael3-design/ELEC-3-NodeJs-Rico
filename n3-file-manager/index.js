const fs = require("fs");
const path = require("path");

const filesFolder = path.join(__dirname, "files");

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv.slice(4).join(" ");

const filePath = path.join(filesFolder, fileName || "");

function createFile() {
    if (!fileName) {
        console.log("Error: Please provide a file name.");
        return;
    }

    fs.writeFile(filePath, content, { flag: "wx" }, (err) => {
        if (err) {
            console.log("Error: File already exists or cannot be created.");
        } else {
            console.log(`File created successfully: ${fileName}`);
        }
    });
}

// READ command
function readFile() {
    if (!fileName) {
        console.log("Error: Please provide a file name.");
        return;
    }

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            console.log("Error: File does not exist or cannot be read.");
        } else {
            console.log(`File: ${fileName}`);
            console.log("Content:", data);
        }
    });
}

// UPDATE command
function updateFile() {
    if (!fileName || !content) {
        console.log("Error: Please provide a file name and text to append.");
        return;
    }

    fs.appendFile(filePath, content, (err) => {
        if (err) {
            console.log("Error: File does not exist or cannot be updated.");
        } else {
            console.log(`File updated successfully: ${fileName}`);
        }
    });
}

// DELETE command
function deleteFile() {
    if (!fileName) {
        console.log("Error: Please provide a file name.");
        return;
    }

    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("Error: File does not exist or cannot be deleted.");
        } else {
            console.log(`File deleted successfully: ${fileName}`);
        }
    });
}

// LIST command
function listFiles() {
    fs.readdir(filesFolder, (err, files) => {
        if (err) {
            console.log("Error: Cannot read files folder.");
            return;
        }

        if (files.length === 0) {
            console.log("No files found.");
            return;
        }

        files.forEach((file) => {
            const fullPath = path.join(filesFolder, file);
            const extension = path.extname(file);

            if (fs.statSync(fullPath).isFile()) {
                const data = fs.readFileSync(fullPath, "utf8");

                console.log("\n-------------------------");
                console.log("Full Path:", fullPath);
                console.log("File Name:", path.basename(file));
                console.log("Extension:", extension);
                console.log("Contents:", data);
            }
        });
    });
}

// Execute command
switch (command) {
    case "create":
        createFile();
        break;

    case "read":
        readFile();
        break;

    case "update":
        updateFile();
        break;

    case "delete":
        deleteFile();
        break;

    case "list":
        listFiles();
        break;

    default:
        console.log("Unknown command!");
        console.log("Available commands: create, read, update, delete, list");
}