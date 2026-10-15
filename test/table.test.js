/**
 * Unit Tests for @goadminuiux/table
 */

const assert = require('assert');

const tableModule = require('../dist/table.js');
const {
    AdminUIUXTable,
    AdminUIUXMatrixTable,
    AdminUIUXTreeTable,
    initDataTable,
    setupStaticHTMLTable
} = tableModule;

console.log('Testing @goadminuiux/table...');

// Test 1: Exports verification
assert.strictEqual(typeof AdminUIUXTable, 'function', 'AdminUIUXTable should be a constructor');
assert.strictEqual(typeof AdminUIUXMatrixTable, 'function', 'AdminUIUXMatrixTable should be a constructor');
assert.strictEqual(typeof AdminUIUXTreeTable, 'function', 'AdminUIUXTreeTable should be a constructor');
assert.strictEqual(typeof initDataTable, 'function', 'initDataTable should be a function');
assert.strictEqual(typeof setupStaticHTMLTable, 'function', 'setupStaticHTMLTable should be a function');
console.log('✔ Exports verification passed');

// Test 2: SSR Safety
assert.doesNotThrow(() => {
    const table = new AdminUIUXTable(null, { pageLength: 10 });
    const matrix = new AdminUIUXMatrixTable(null, {});
    const tree = new AdminUIUXTreeTable(null, {});
}, 'Instantiating table classes with null in Node/SSR should not throw');
console.log('✔ SSR safety check passed');

// Test 3: Static methods
assert.strictEqual(typeof AdminUIUXTable.init, 'function', 'AdminUIUXTable.init should be a function');
assert.strictEqual(typeof AdminUIUXMatrixTable.init, 'function', 'AdminUIUXMatrixTable.init should be a function');
assert.strictEqual(typeof AdminUIUXTreeTable.init, 'function', 'AdminUIUXTreeTable.init should be a function');
console.log('✔ Static helper methods passed');

console.log('🎉 All @goadminuiux/table tests passed successfully!');
