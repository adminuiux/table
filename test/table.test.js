/**
 * Unit Tests for @adminuiux/table
 */

const assert = require('assert');

const tableModule = require('../dist/table.js');
const {
    AdminUIUXTable,
    AdminUIUXMatrixTable,
    AdminUIUXTreeTable,
    initDataTable,
    setupStaticHTMLTable,
    BREAKPOINT_WIDTHS,
    isBreakpointVisible
} = tableModule;

console.log('Testing @adminuiux/table...');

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

// Test 4: Sticky Checkbox Column logic
const dummyInstance = Object.create(AdminUIUXTable.prototype);
dummyInstance.options = { rowSelect: 'multiple', stickyColumn: '0,1' };
dummyInstance.stickyColumnsConfig = [0, 1];
dummyInstance.mainSpecs = [{ mainKey: 'id' }, { mainKey: 'name' }];
assert.strictEqual(dummyInstance._hasAnyStickyCol(), true, '_hasAnyStickyCol should be true when sticky columns configured');
assert.strictEqual(dummyInstance._isCheckboxSticky(), true, '_isCheckboxSticky should be true when stickyColumn and multiple rowSelect are active');

dummyInstance.options.rowSelect = 'single';
assert.strictEqual(dummyInstance._isCheckboxSticky(), false, '_isCheckboxSticky should be false for single (radio) rowSelect');

dummyInstance.options.rowSelect = 'multiple';
dummyInstance.stickyColumnsConfig = null;
assert.strictEqual(dummyInstance._isCheckboxSticky(), false, '_isCheckboxSticky should be false when no sticky column is active');
console.log('✔ Sticky checkbox column logic passed');

// Test 5: Responsive Breakpoints and Column Visibility
assert.strictEqual(typeof BREAKPOINT_WIDTHS, 'object', 'BREAKPOINT_WIDTHS should be exported');
assert.strictEqual(BREAKPOINT_WIDTHS.md, 768, 'md breakpoint should be 768');
assert.strictEqual(BREAKPOINT_WIDTHS.lg, 1024, 'lg breakpoint should be 1024');
assert.strictEqual(BREAKPOINT_WIDTHS.xl, 1280, 'xl breakpoint should be 1280');
assert.strictEqual(BREAKPOINT_WIDTHS['2xl'], 1536, '2xl breakpoint should be 1536');

assert.strictEqual(isBreakpointVisible('md', 800), true, 'md should be visible at 800px');
assert.strictEqual(isBreakpointVisible('md', 700), false, 'md should be hidden at 700px');
assert.strictEqual(isBreakpointVisible('xl', 1300), true, 'xl should be visible at 1300px');
assert.strictEqual(isBreakpointVisible('xl', 1000), false, 'xl should be hidden at 1000px');
assert.strictEqual(isBreakpointVisible(null, 500), true, 'Unset breakpoint should remain visible at all widths');

const respInstance = Object.create(AdminUIUXTable.prototype);
respInstance.responsiveColumnMap = { '0': 'md', '1': 'xl' };
respInstance.hasResponsiveColumns = true;
respInstance.isExpandable = false;
respInstance.mainSpecs = [{ mainKey: 'id' }, { mainKey: 'userDetails' }, { mainKey: 'department' }];

// At width 1400 (>= xl): all visible
assert.strictEqual(respInstance._getColBreakpoint(0, 'id'), 'md');
assert.strictEqual(respInstance._getColBreakpoint(1, 'userDetails'), 'xl');
assert.strictEqual(respInstance._getColBreakpoint(2, 'department'), null);

assert.strictEqual(isBreakpointVisible(respInstance._getColBreakpoint(0, 'id'), 1400), true);
assert.strictEqual(isBreakpointVisible(respInstance._getColBreakpoint(1, 'userDetails'), 1400), true);
assert.strictEqual(isBreakpointVisible(respInstance._getColBreakpoint(2, 'department'), 1400), true);

// At width 1000 (< xl, >= md): col 1 hidden, col 0 visible
assert.strictEqual(isBreakpointVisible(respInstance._getColBreakpoint(0, 'id'), 1000), true);
assert.strictEqual(isBreakpointVisible(respInstance._getColBreakpoint(1, 'userDetails'), 1000), false);

// At width 600 (< md): col 0 and col 1 hidden
assert.strictEqual(isBreakpointVisible(respInstance._getColBreakpoint(0, 'id'), 600), false);
assert.strictEqual(isBreakpointVisible(respInstance._getColBreakpoint(1, 'userDetails'), 600), false);
console.log('✔ Responsive breakpoint column logic passed');

console.log('🎉 All @adminuiux/table tests passed successfully!');
