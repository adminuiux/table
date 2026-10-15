/**
 * Build Script for @goadminuiux/table
 */

'use strict';

const fs = require('fs');
const path = require('path');
const terser = require('terser');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// Read dist/table.js and generate dist/table.min.js
const umdCode = fs.readFileSync(path.join(distDir, 'table.js'), 'utf8');

terser.minify(umdCode, {
    compress: { drop_console: false },
    mangle: true,
    output: { comments: /^!|@license|@goadminuiux/ }
}).then(minified => {
    fs.writeFileSync(path.join(distDir, 'table.min.js'), minified.code);
    console.log('✔ Built dist/table.min.js (' + minified.code.length + ' bytes)');
    console.log('✔ All builds generated successfully in dist/');
}).catch(err => {
    console.error('Build error:', err);
    process.exit(1);
});
