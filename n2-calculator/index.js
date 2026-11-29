const operations = require("./operations");
const formatResult = require("./formatter");

const os = require("os");

const operation = process.argv[2];
const numbers = process.argv.slice(3).map(Number);

console.log("===== MODULAR CALCULATOR =====");
console.log("Operating System:", os.platform());

const validOperations = ["add", "subtract", "multiply", "divide", "average"];

if (!validOperations.includes(operation)) {
    console.log("Error: Unknown operation!");
    console.log("Available operations: add, subtract, multiply, divide, average");
    process.exit(1);
}

if (numbers.length < 2 || numbers.some(num => !Number.isFinite(num))) {
    console.log("Error: Please provide at least two valid numbers.");
    process.exit(1);
}

let result;

try {
    switch (operation) {
        case "add":
            result = numbers.reduce((total, num) => total + num, 0);
            break;

        case "subtract":
            result = numbers.slice(1).reduce((total, num) => total - num, numbers[0]);
            break;

        case "multiply":
            result = numbers.reduce((total, num) => total * num, 1);
            break;

        case "divide":
            if (numbers.slice(1).some(num => num === 0)) {
                throw new Error("Cannot divide by zero!");
            }
            result = numbers.slice(1).reduce((total, num) => total / num, numbers[0]);
            break;

        case "average":
            result = operations.average(numbers);
            break;
    }

    console.log(formatResult(operation, numbers, result));

} catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
}