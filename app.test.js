// A simple test script for our CI pipeline to execute
const fs = require('fs');

function testHtmlExists() {
    console.log("CI Pipeline Step: Verifying application files...");
    if (fs.existsSync('index.html')) {
        console.log("SUCCESS: index.html is present.");
        process.exit(0); // Test passes
    } else {
        console.error("FAILURE: index.html is missing!");
        process.exit(1); // Test fails, stopping the pipeline
    }
}

testHtmlExists();
