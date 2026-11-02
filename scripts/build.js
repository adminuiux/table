/**
 * Build Script for @adminuiux/table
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

// Copy TypeScript definitions
const dtsSrc = path.join(rootDir, 'src', 'table.d.ts');
if (fs.existsSync(dtsSrc)) {
    fs.copyFileSync(dtsSrc, path.join(distDir, 'table.d.ts'));
    console.log('✔ Copied dist/table.d.ts');
}

// Copy src/index.js to dist/index.js
const indexSrc = path.join(rootDir, 'src', 'index.js');
if (fs.existsSync(indexSrc)) {
    fs.copyFileSync(indexSrc, path.join(distDir, 'index.js'));
    console.log('✔ Copied dist/index.js');
}

// Read dist/table.js and generate dist/table.min.js
const umdCode = fs.readFileSync(path.join(distDir, 'table.js'), 'utf8');

terser.minify(umdCode, {
    compress: { drop_console: false },
    mangle: true,
    output: { comments: /^!|@license|@adminuiux/ },
    sourceMap: {
        filename: 'table.min.js',
        url: 'table.min.js.map'
    }
}).then(minified => {
    fs.writeFileSync(path.join(distDir, 'table.min.js'), minified.code);
    if (minified.map) {
        fs.writeFileSync(path.join(distDir, 'table.min.js.map'), minified.map);
        console.log('✔ Built dist/table.min.js.map (' + minified.map.length + ' bytes)');
    }
    console.log('✔ Built dist/table.min.js (' + minified.code.length + ' bytes)');
    console.log('✔ All builds generated successfully in dist/');
}).catch(err => {
    console.error('Build error:', err);
    process.exit(1);
});
