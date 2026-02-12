// const fs = require('fs');


// const inputFile = 'input.txt';
// const outputFile = 'output.txt';


// fs.readFile(inputFile, 'utf8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }

//     )
//     const words = data.trim().split(/\s+/).filter(word => word.length > 0);
//     const wordCount = words.length;

   
//     fs.writeFile(outputFile, `Word Count: ${wordCount}`, (err) => {
//         if (err) {
//             console.error('Error writing file:', err);
//             return;
//         }

//         console.log(`Word count written to ${outputFile}`);
//     });
// });


const fs = require('fs');

// Read the file
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }

    // Count words
    const words = data.trim().split(/\s+/);
    const wordCount = data.trim() === "" ? 0 : words.length;

    // Write result to a new file
    fs.writeFile('output.txt', `Word Count: ${wordCount}`, (err) => {
        if (err) {
            console.error('Error writing file:', err);
            return;
        }
        console.log('Word count written to output.txt');
    });
});
