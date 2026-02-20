const fs = require('fs');
const path = require('path');

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv[4];
const newFileName = process.argv[5];

switch (command) {

    case 'read':
        fs.readFile(fileName, 'utf8', (err, data) => {
            if (err) return console.log("Error:", err.message);
            console.log(data);
        });
        break;

    case 'write':
        fs.writeFile(fileName, content || '', (err) => {
            if (err) return console.log("Error:", err.message);
            console.log("File written successfully!");
        });
        break;

    case 'copy':
        fs.copyFile(fileName, newFileName, (err) => {
            if (err) return console.log("Error:", err.message);
            console.log("File copied successfully!");
        });
        break;

    case 'delete':
        fs.unlink(fileName, (err) => {
            if (err) return console.log("Error:", err.message);
            console.log("File deleted successfully!");
        });
        break;

    case 'list':
        fs.readdir('.', (err, files) => {
            if (err) return console.log("Error:", err.message);
            console.log("Directory contents:");
            files.forEach(file => console.log(file));
        });
        break;

    default:
        console.log(`
Usage:
node fileManager.js read <file>
node fileManager.js write <file> "content"
node fileManager.js copy <source> <destination>
node fileManager.js delete <file>
node fileManager.js list
        `);
}