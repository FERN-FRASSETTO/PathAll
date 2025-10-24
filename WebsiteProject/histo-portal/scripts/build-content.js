const fs = require('fs');
const path = require('path');

// Define the content directories
const contentDirs = ['histology', 'embryology', 'pathology'];

// Function to build content from markdown files
const buildContent = () => {
    const content = {};

    contentDirs.forEach(dir => {
        const filePath = path.join(__dirname, '../src/content', dir, 'index.md');
        if (fs.existsSync(filePath)) {
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            content[dir] = fileContent;
        } else {
            console.warn(`Warning: ${filePath} does not exist.`);
        }
    });

    // Output the built content to a JSON file
    const outputPath = path.join(__dirname, '../src/lib/content.json');
    fs.writeFileSync(outputPath, JSON.stringify(content, null, 2));
    console.log('Content built successfully!');
};

// Execute the build function
buildContent();