const fs = require("fs");

// Create a new file
fs.writeFileSync("test.txt", "I Love Node.js");

// Read the file content
const fileContent = fs.readFileSync("test.txt").toString();

console.log(fileContent);

// Append new data to the same file
fs.appendFileSync("test.txt", " and the JS programming language!");

// Read the updated file
const newContent = fs.readFileSync("test.txt").toString();

console.log(newContent);

// Delete that file
fs.unlinkSync("test.txt");
