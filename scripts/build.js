/**
 * Build Script for @adminuiux/table
 * Source of truth: src/table.js
 * Generates:
 *   - dist/table.js (Universal UMD bundle)
 *   - dist/table.esm.js (ES Module bundle)
 *   - dist/table.min.js (Minified production bundle)
 *   - dist/table.min.js.map (Source map)
 *   - dist/table.d.ts (TypeScript declarations)
 *   - dist/index.js (Entry point)
 */

'use strict';

const fs = require('fs');
const path = require('path');
const terser = require('terser');

const rootDir = path.resolve(__dirname, '..');

// 0. Auto-sync package name, version, CDN, changelog, and previews before building
const { syncVersion } = require('./sync-version');
syncVersion({ pluginDir: rootDir, silent: false });

const srcFile = path.join(rootDir, 'src', 'table.js');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// 1. Read main source file and sync version from package.json
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
let srcCode = fs.readFileSync(srcFile, 'utf8');
if (pkg.version) {
    srcCode = srcCode.replace(/(\*\s*@version\s+)[\d\.\w\-]+/g, `$1${pkg.version}`);
}

const isUmd = srcCode.includes('(function (root, factory)') || srcCode.includes('(function (global, factory)');

let umdCode = '';
let esmCode = '';

if (isUmd) {
    umdCode = srcCode;

    // Convert UMD to ESM
    const bannerMatch = srcCode.match(/^(\/\*\*[\s\S]*?\*\/\s*)/);
    const banner = bannerMatch ? bannerMatch[1].trim() + '\n\n' : '';

    const strictIndex = srcCode.indexOf("'use strict';");
    const bodyStart = strictIndex !== -1 ? strictIndex + "'use strict';".length : 0;
    const returnIndex = srcCode.lastIndexOf('return {');

    let innerBody = (returnIndex !== -1 ? srcCode.slice(bodyStart, returnIndex) : srcCode.slice(bodyStart)).trim();

    const esmExports = `

export {
    AdminUIUXTable,
    AdminUIUXMatrixTable,
    AdminUIUXTreeTable,
    initDataTable,
    setupStaticHTMLTable,
    DEFAULT_TABLE_OPTIONS,
    MATRIX_DEFAULTS,
    TREE_DEFAULTS,
    parseConfigMap,
    BREAKPOINT_WIDTHS,
    isBreakpointVisible
};

export default AdminUIUXTable;
`;
    esmCode = banner + innerBody + esmExports;
} else {
    // Source is ESM / script with export statements
    esmCode = srcCode;

    // Convert ESM to Universal UMD
    const bannerMatch = srcCode.match(/^(\/\*\*[\s\S]*?\*\/\s*)/);
    const banner = bannerMatch ? bannerMatch[1].trim() + '\n\n' : '';

    let innerBody = bannerMatch ? srcCode.slice(bannerMatch[0].length) : srcCode;
    innerBody = innerBody.replace(/export\s+default\s+[\w$]+;?\s*$/m, '').trim();
    innerBody = innerBody.replace(/export\s*\{\s*[\s\S]*?\};?\s*$/m, '').trim();

    umdCode = `${banner}(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        define([], factory);
    } else if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        const exports = factory();
        root.AdminUIUXTable = exports.AdminUIUXTable;
        root.AdminUIUXMatrixTable = exports.AdminUIUXMatrixTable;
        root.AdminUIUXTreeTable = exports.AdminUIUXTreeTable;
        root.initDataTable = exports.initDataTable;
        root.setupStaticHTMLTable = exports.setupStaticHTMLTable;
        root.DEFAULT_TABLE_OPTIONS = exports.DEFAULT_TABLE_OPTIONS;
        root.MATRIX_DEFAULTS = exports.MATRIX_DEFAULTS;
        root.TREE_DEFAULTS = exports.TREE_DEFAULTS;
        root.parseConfigMap = exports.parseConfigMap;
        root.BREAKPOINT_WIDTHS = exports.BREAKPOINT_WIDTHS;
        root.isBreakpointVisible = exports.isBreakpointVisible;
    }
}(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

${innerBody}

    return {
        AdminUIUXTable,
        AdminUIUXMatrixTable,
        AdminUIUXTreeTable,
        initDataTable,
        setupStaticHTMLTable,
        DEFAULT_TABLE_OPTIONS,
        MATRIX_DEFAULTS,
        TREE_DEFAULTS,
        parseConfigMap,
        BREAKPOINT_WIDTHS,
        isBreakpointVisible,
        default: AdminUIUXTable
    };
}));
`;
}

// 2. Generate dist/table.js (Universal UMD)
fs.writeFileSync(path.join(distDir, 'table.js'), umdCode, 'utf8');
console.log('✔ Built dist/table.js (' + umdCode.length + ' bytes)');

// 3. Generate dist/table.esm.js (ES Module)
fs.writeFileSync(path.join(distDir, 'table.esm.js'), esmCode, 'utf8');
console.log('✔ Built dist/table.esm.js (' + esmCode.length + ' bytes)');

// 4. Copy TypeScript definitions
const dtsSrc = path.join(rootDir, 'src', 'table.d.ts');
if (fs.existsSync(dtsSrc)) {
    fs.copyFileSync(dtsSrc, path.join(distDir, 'table.d.ts'));
    console.log('✔ Copied dist/table.d.ts');
}

// 5. Copy src/index.js to dist/index.js
const indexSrc = path.join(rootDir, 'src', 'index.js');
if (fs.existsSync(indexSrc)) {
    fs.copyFileSync(indexSrc, path.join(distDir, 'index.js'));
    console.log('✔ Copied dist/index.js');
}

// 6. Generate dist/table.min.js and source map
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
