/**
 * AdminUIUX Advanced Table Engine v3.0
 * Unified Dynamic JSON, Static HTML, Matrix & Tree Table Management
 * Zero external dependencies (Pure Vanilla JS & DOM API)
 */

(function (root, factory) {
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

// =========================================================================
// 1. Shared Global Constants & Utilities
// =========================================================================

const TABLE_STYLES_ID = 'adminuiux-table-styles';

const TABLE_INJECTED_CSS = `
/* AdminUIUX Table & Tree Table Engine Styles */
table.table, table.data-table {
  font-size: 0.875rem;
}

table.table > :not(caption) > * > *:not([class*=fg-])):not(th) ,
table.data-table > :not(caption) > * > *:not([class*=fg-])):not(th)  {
  color: var(--table-color);
}

table.table > thead, table.data-table > thead {
  z-index: 3;
}

table.table > thead > tr > th, table.table > thead > tr > td,
table.data-table > thead > tr > th, table.data-table > thead > tr > td {
  font-size: 14px;
  font-weight: 400;
  color: var(--secondary-fg);
  border-bottom: 1px solid var(--border-color);
  text-overflow: ellipsis;
  white-space: nowrap;
  background-color: var(--table-bg);
  box-shadow: none;
}

table.table > tbody, table.data-table > tbody {
  z-index: 0;
  position: relative;
}

table.table > tbody > tr > td, table.table > tbody > tr > th,
table.data-table > tbody > tr > td, table.data-table > tbody > tr > th {
  border-bottom: 1px dashed var(--border-color);
  background-color: var(--table-bg);
  box-shadow: none;
}

table.table > tbody:last-child > tr:last-child > td, table.table > tbody:last-child > tr:last-child > th,
table.table > tbody > tr:last-child > td, table.table > tbody > tr:last-child > th,
table.data-table > tbody:last-child > tr:last-child > td, table.data-table > tbody:last-child > tr:last-child > th,
table.data-table > tbody > tr:last-child > td, table.data-table > tbody > tr:last-child > th {
  border-bottom: 0;
}

table.table > tfoot > tr > td, table.data-table > tfoot > tr > td {
  --table-border-width: 0;
  border-bottom: 0;
  background-color: var(--body-bg);
  box-shadow: none;
}

table.table.bg-transparent, table.data-table.bg-transparent {
  background: transparent !important;
}

table.table.bg-transparent thead tr th, table.data-table.bg-transparent thead tr th {
  background: transparent !important;
}

table.table.bg-transparent tbody tr td, table.table.bg-transparent tbody tr th,
table.data-table.bg-transparent tbody tr td, table.data-table.bg-transparent tbody tr th {
  background: transparent !important;
}

table.table.sticky-table, table.data-table.sticky-table {
  border-collapse: separate;
  border-spacing: 0;
  border: 0;
}

table.table.sticky-table.table-bordered, table.data-table.sticky-table.table-bordered {
  border: 0 !important;
}

table.table.sticky-table.table-bordered th, table.table.sticky-table.table-bordered td,
table.data-table.sticky-table.table-bordered th, table.data-table.sticky-table.table-bordered td {
  border: 0;
  border-right: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}

table.table.sticky-table.table-bordered th:last-child, table.table.sticky-table.table-bordered td:last-child,
table.data-table.sticky-table.table-bordered th:last-child, table.data-table.sticky-table.table-bordered td:last-child {
  border-right: none;
}

table.table.sticky-table.table-bordered tbody tr:last-child th, table.table.sticky-table.table-bordered tbody tr:last-child td,
table.data-table.sticky-table.table-bordered tbody tr:last-child th, table.data-table.sticky-table.table-bordered tbody tr:last-child td {
  border-bottom: none;
}

/* Sticky Headers */
table.table.sticky-table > thead.sticky-top, table.data-table.sticky-table > thead.sticky-top {
  z-index: 4;
  position: sticky;
  top: 0;
  background-color: light-dark(rgba(255, 255, 255, 0.65), rgba(33, 37, 41, 0.75)) !important;
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
}

table.table.sticky-table > thead.sticky-top tr th, table.data-table.sticky-table > thead.sticky-top tr th {
  z-index: 3;
  border-collapse: separate;
  position: relative;
  background-color: transparent;
}

table.table.sticky-table > thead.sticky-top tr th.sticky-col, table.data-table.sticky-table > thead.sticky-top tr th.sticky-col,
table.table.sticky-table > thead tr > th.sticky-col, table.data-table.sticky-table > thead tr > th.sticky-col {
  position: sticky;
  background-color: var(--table-bg);
  z-index: 5;
}

table.table.sticky-table > thead.sticky-top tr th.sticky-col-last:before, table.data-table.sticky-table > thead.sticky-top tr th.sticky-col-last:before,
table.table.sticky-table > thead tr > th.sticky-col-last:before, table.data-table.sticky-table > thead tr > th.sticky-col-last:before {
  content: "";
  top: 0;
  right: -10px;
  height: 100%;
  width: 10px;
  position: absolute;
  background-image: linear-gradient(to right, rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0));
}

table.table.sticky-table > thead.sticky-top tr th:last-child::after, table.data-table.sticky-table > thead.sticky-top tr th:last-child::after {
  right: 0px;
}

/* Sticky Columns in Body */
table.table.sticky-table > tbody > tr > td.sticky-col, table.table.sticky-table > tbody > tr > th.sticky-col,
table.data-table.sticky-table > tbody > tr > td.sticky-col, table.data-table.sticky-table > tbody > tr > th.sticky-col {
  position: sticky;
  z-index: 2;
  background-color: light-dark(rgba(255, 255, 255, 0.65), rgba(33, 37, 41, 0.75)) !important;
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
}

table.table.sticky-table > tbody > tr > td.sticky-col-last:before, table.table.sticky-table > tbody > tr > th.sticky-col-last:before,
table.data-table.sticky-table > tbody > tr > td.sticky-col-last:before, table.data-table.sticky-table > tbody > tr > th.sticky-col-last:before {
  content: "";
  top: 0;
  right: -10px;
  height: 100%;
  width: 10px;
  position: absolute;
  background-image: linear-gradient(to right, rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0));
}

table.table.table-borderless td, table.table.table-borderless th,
table.data-table.table-borderless td, table.data-table.table-borderless th {
  border-bottom: 0 !important;
}

table.table .form-control ~ .form-control, table.data-table .form-control ~ .form-control {
  margin-top: 0.5rem;
}

/* Tree table */
.tree-node-haschild{
  cursor: pointer;
}
`;

function injectTableStyles() {
    if (typeof document === 'undefined') return;
    if (typeof document.getElementById === 'function' && document.getElementById(TABLE_STYLES_ID)) return;
    if (typeof document.createElement !== 'function') return;

    const style = document.createElement('style');
    style.id = TABLE_STYLES_ID;
    style.textContent = TABLE_INJECTED_CSS;
    if (document.head) {
        document.head.appendChild(style);
    } else if (document.documentElement) {
        document.documentElement.appendChild(style);
    }
}

const DEFAULT_TABLE_OPTIONS = {
    pageLength: 10,
    calculateTotals: false,
    rowSelect: null,
    isSourceColumn: false,
    stickyHeader: false,
    infiniteScroll: false,
    infiniteLoadingMessage: 'Loading more data...',
    infiniteLoadedMessage: 'All data loaded.',
    serverSide: false,
    serverUrl: null,
    serverParamPage: 'page',
    serverParamLimit: 'limit',
    serverParamSearch: 'search',
    serverParamSort: 'sort',
    serverParamOrder: 'order',
    columnWidth: null,
    columnName: null,
    jsonSource: null,
    data: null,
    pagination: null,
    numberRecords: null,
    filter: null,
    filterSearch: null,
    filterClear: null,
    sorting: null,
    editable: null,
    stickyColumn: null,
    arraySource: null,
    showColumn: null,
    dataClass: null,
    dataPrefix: null,
    dataSuffix: null,
    dataLink: null,
    dataProgress: null,
    onRowSelect: null,
    onRowSelectChecked: null,
    expandedContent: null,
    selectionToolbar: null,
    responsiveColumn: null,
    expandableColumn: null
};

const BREAKPOINT_WIDTHS = {
    xs: 0,
    sm: 576,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
    xxl: 1536
};

function isBreakpointVisible(bpValue, width = (typeof window !== 'undefined' ? window.innerWidth : 1920)) {
    if (!bpValue) return true;
    const bp = String(bpValue).trim().toLowerCase();
    const minWidth = BREAKPOINT_WIDTHS[bp] !== undefined ? BREAKPOINT_WIDTHS[bp] : 0;
    return width >= minWidth;
}

const MATRIX_DEFAULTS = {
    calculateTotals: true,
    keepSubtotalVisible: true,
    collapseBtnSelector: null,
    searchInputSelector: null,
    stickyHeader: false,
    groupHeaderSelector: 'tr.group-header-row, tr[data-group]'
};

const TREE_DEFAULTS = {
    initiallyCollapsed: true,
    collapseBtnSelector: null,
    searchInputSelector: null,
    nodeKey: 'id',
    parentKey: 'parentId',
    labelKey: 'name'
};

/**
 * Universal key-value config parser supporting standard JSON and relaxed dictionary syntax:
 * e.g. "{'0': 'fg-primary', '1,6': 'fw-semibold'}" or "{0: badge bg-success}"
 */
function parseConfigMap(attrString, allowComplex = true) {
    if (!attrString) return {};
    if (typeof attrString === 'object' && attrString !== null) return attrString;
    if (typeof attrString !== 'string') return {};

    try {
        const jsonCandidate = attrString.trim().replace(/'/g, '"');
        const parsed = JSON.parse(jsonCandidate);
        if (typeof parsed === 'object' && parsed !== null) return parsed;
    } catch (e) { /* fallback to relaxed regex parser */ }

    const map = {};
    const clean = attrString.trim().replace(/^\{|\}$/g, '').trim();
    const regex = allowComplex
        ? /['"]?([\w,-]+)['"]?\s*:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\{[^}]*\}(?:\?\{[^}]*\})?|[^,]+)/g
        : /['"]?([\w,-]+)['"]?\s*:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^,]+)/g;

    let match;
    while ((match = regex.exec(clean)) !== null) {
        const key = match[1].trim();
        let val = match[2].trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.substring(1, val.length - 1).trim();
        }
        if (key && val) map[key] = val;
    }
    return map;
}

/**
 * Parses index lists e.g. "0,1,2" or "[0, 1, 2]" or "true" / "false"
 */
function parseIndexListConfig(attrString) {
    if (attrString === null || attrString === undefined || attrString === '') return null;
    if (typeof attrString === 'boolean') return attrString;
    if (Array.isArray(attrString)) return attrString;
    if (typeof attrString === 'object') return attrString;

    const str = String(attrString).trim();
    if (str === 'true') return true;
    if (str === 'false') return false;

    if (str.startsWith('{') && str.endsWith('}') && str.includes(':')) {
        return parseConfigMap(str, false);
    }

    const clean = str.replace(/^[\{\[\(]|[\}\]\)]$/g, '').trim();
    if (!clean) return [];
    return clean.split(',').map(item => {
        const itemClean = item.trim().replace(/^['"]|['"]$/g, '');
        const num = parseInt(itemClean, 10);
        return !isNaN(num) && String(num) === itemClean ? num : itemClean;
    });
}

function getMapVal(map, key, dataIndex, colIndex) {
    if (!map || typeof map !== 'object') return undefined;
    if (key !== undefined && key !== null && map[key] !== undefined) return map[key];
    if (dataIndex !== undefined && dataIndex !== null && dataIndex >= 0) {
        if (map[String(dataIndex)] !== undefined) return map[String(dataIndex)];
        if (map[dataIndex] !== undefined) return map[dataIndex];
    }
    if (colIndex !== undefined && colIndex !== null && colIndex >= 0) {
        if (map[String(colIndex)] !== undefined) return map[String(colIndex)];
        if (map[colIndex] !== undefined) return map[colIndex];
    }
    return undefined;
}

/**
 * Unified value comparison supporting Numbers, Currency, Dates, and Text
 */
function compareValues(a, b, isAsc = true) {
    if (a === b) return 0;
    if (a === null || a === undefined || a === '') return isAsc ? 1 : -1;
    if (b === null || b === undefined || b === '') return isAsc ? -1 : 1;

    const strA = String(a).trim();
    const strB = String(b).trim();

    // Check if numeric / currency
    const cleanA = strA.replace(/[^0-9.-]+/g, '');
    const cleanB = strB.replace(/[^0-9.-]+/g, '');
    const numA = parseFloat(cleanA);
    const numB = parseFloat(cleanB);

    if (!isNaN(numA) && !isNaN(numB) && cleanA !== '' && cleanB !== '' && !cleanA.includes(' ') && !cleanB.includes(' ')) {
        return isAsc ? numA - numB : numB - numA;
    }

    // Check if Date
    const dateA = Date.parse(strA);
    const dateB = Date.parse(strB);
    if (!isNaN(dateA) && !isNaN(dateB) && isNaN(strA) && isNaN(strB)) {
        return isAsc ? dateA - dateB : dateB - dateA;
    }

    return isAsc ? strA.localeCompare(strB, undefined, { numeric: true, sensitivity: 'base' })
        : strB.localeCompare(strA, undefined, { numeric: true, sensitivity: 'base' });
}

/**
 * Calculates windowed pagination page numbers with smart ellipsis
 */
function calculatePaginationItems(currentPage, totalPages) {
    if (totalPages <= 5) {
        return Array.from({ length: totalPages }, (_, i) => ({ type: 'page', page: i + 1 }));
    }

    const items = [];
    let startPage = 1;
    if (currentPage >= 2) {
        startPage = Math.floor(currentPage / 2) * 2;
    }

    if (startPage + 3 >= totalPages) {
        const endStart = totalPages - 3;
        if (endStart > 1) items.push({ type: 'ellipsis' });
        for (let i = Math.max(1, endStart); i <= totalPages; i++) {
            items.push({ type: 'page', page: i });
        }
    } else {
        for (let i = startPage; i < startPage + 2; i++) {
            items.push({ type: 'page', page: i });
        }
        items.push({ type: 'ellipsis' });
        for (let i = totalPages - 1; i <= totalPages; i++) {
            items.push({ type: 'page', page: i });
        }
    }
    return items;
}

/**
 * Unified Pagination UI Component for Dynamic & Static Tables
 */
function renderPaginationUIComponent({
    containers,
    currentPage,
    totalPages,
    totalRecords,
    pageSize,
    onPageChange,
    numberRecordsSelector
}) {
    // 1. Update Record Counter
    if (numberRecordsSelector) {
        const numContainers = document.querySelectorAll(numberRecordsSelector);
        const start = totalRecords > 0 ? (currentPage - 1) * pageSize + 1 : 0;
        const end = Math.min(currentPage * pageSize, totalRecords);
        const text = totalRecords > 0 ? `Showing ${start} to ${end} of ${totalRecords} records` : '0 records found';
        numContainers.forEach(nc => { nc.innerText = text; });
    }

    // 2. Render Circular Avatar Pagination Buttons
    const targets = Array.isArray(containers) ? containers : (typeof containers === 'string' ? Array.from(document.querySelectorAll(containers)) : [containers]);
    if (!targets || targets.length === 0) return;

    if (totalPages <= 1 || totalRecords === 0) {
        targets.forEach(t => {
            if (t) {
                t.innerHTML = '';
                t.classList.add('d-none');
            }
        });
        return;
    }

    const isRTL = typeof document !== 'undefined' && (
        document.documentElement.getAttribute('dir') === 'rtl' ||
        document.body?.getAttribute('dir') === 'rtl'
    );

    const prevIcon = isRTL ? 'bi-chevron-right' : 'bi-chevron-left';
    const nextIcon = isRTL ? 'bi-chevron-left' : 'bi-chevron-right';
    const pageItems = calculatePaginationItems(currentPage, totalPages);

    let html = `<ul class="pagination pagination-sm gap-1 gap-md-2 justify-content-center border-0 mb-0">`;
    html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}"><a class="page-link avatar rounded-circle" href="javascript:void(0)" data-page="${currentPage - 1}" title="Previous Page"><i class="bi ${prevIcon}"></i></a></li>`;

    pageItems.forEach(item => {
        if (item.type === 'ellipsis') {
            html += `<li class="page-item disabled"><a class="page-link avatar rounded-circle border-0 fg-secondary" href="javascript:void(0)" tabindex="-1" style="pointer-events: none; opacity: 0.65;">...</a></li>`;
        } else {
            const active = item.page === currentPage ? 'active' : '';
            html += `<li class="page-item ${active}"><a class="page-link avatar rounded-circle" href="javascript:void(0)" data-page="${item.page}">${item.page}</a></li>`;
        }
    });

    html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}"><a class="page-link avatar rounded-circle" href="javascript:void(0)" data-page="${currentPage + 1}" title="Next Page"><i class="bi ${nextIcon}"></i></a></li>`;
    html += `</ul>`;

    targets.forEach(target => {
        if (!target) return;
        target.classList.remove('d-none');
        target.innerHTML = html;

        target.querySelectorAll('.page-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pItem = link.closest('.page-item');
                if (pItem && pItem.classList.contains('disabled')) return;
                const targetPage = parseInt(link.getAttribute('data-page'), 10);
                if (targetPage >= 1 && targetPage <= totalPages && targetPage !== currentPage) {
                    if (typeof onPageChange === 'function') {
                        onPageChange(targetPage);
                    }
                }
            });
        });
    });
}

/**
 * Resolves smart conditional classes e.g. {Active: badge bg-success, Inactive: badge bg-danger}?{badge bg-secondary}
 */
function resolveConditionalClass(configVal, val, defaultClass = 'mb-0') {
    if (!configVal) return defaultClass;

    if (typeof configVal === 'object' && configVal !== null) {
        const valStr = String(val !== null && val !== undefined ? val : '').trim().toLowerCase();
        for (const [k, v] of Object.entries(configVal)) {
            if (k.trim().toLowerCase() === valStr) return v;
        }
        return defaultClass;
    }

    const str = String(configVal).trim();
    if (!str.startsWith('{')) return str;

    let mapPart = str;
    let elseClass = defaultClass;

    const elseIdx = str.indexOf('?{');
    if (elseIdx !== -1) {
        mapPart = str.substring(0, elseIdx).trim();
        const rawElse = str.substring(elseIdx + 2).trim();
        elseClass = rawElse.endsWith('}') ? rawElse.slice(0, -1).trim() : rawElse;
    }

    const valMap = {};
    const inner = mapPart.replace(/^\{|\}$/g, '').trim();
    const regex = /([^:,]+)\s*:\s*([^,]+)/g;
    let m;
    while ((m = regex.exec(inner)) !== null) {
        valMap[m[1].trim().toLowerCase()] = m[2].trim();
    }

    const valStr = String(val !== null && val !== undefined ? val : '').trim().toLowerCase();
    return valMap[valStr] || elseClass;
}

/**
 * Checks if string is an image path
 */
function isImagePath(val) {
    if (typeof val !== 'string') return false;
    const clean = val.trim().toLowerCase();
    return clean.startsWith('http://') || clean.startsWith('https://') || clean.startsWith('/') || clean.startsWith('./') || clean.startsWith('../') ||
        /\.(png|jpe?g|gif|svg|webp|avif|ico)(\?.*)?$/.test(clean);
}

/**
 * Renders modern progress bars
 */
function renderProgressBar(val, progressConfig, itemKeyAttr = '') {
    const num = Math.max(0, Math.min(100, parseFloat(val) || 0));
    let barClass = 'bg-primary';
    let height = '6px';
    let showText = false;

    if (typeof progressConfig === 'string' && progressConfig) {
        if (progressConfig.startsWith('{')) {
            const parsed = parseConfigMap(progressConfig);
            if (parsed.class) barClass = parsed.class;
            if (parsed.height) height = parsed.height;
            if (parsed.showText === 'true' || parsed.showText === true) showText = true;
        } else {
            barClass = progressConfig;
        }
    }

    return `
        <div class="d-flex align-items-center gap-2"${itemKeyAttr}>
            <div class="progress flex-grow-1" style="height: ${height};">
                <div class="progress-bar ${barClass}" role="progressbar" style="width: ${num}%" aria-valuenow="${num}" aria-valuemin="0" aria-valuemax="100"></div>
            </div>
            ${showText ? `<span class="small fg-secondary">${num}%</span>` : ''}
        </div>`;
}

/**
 * Populates modal and offcanvas container fields with row data
 */
function populateContainerFields(container, data) {
    if (!container || !data) return;
    const fields = container.querySelectorAll('[data-modal-field], [data-offcanvas-field], [data-field]');
    fields.forEach(el => {
        const fieldName = el.getAttribute('data-modal-field') || el.getAttribute('data-offcanvas-field') || el.getAttribute('data-field');
        if (!fieldName || data[fieldName] === undefined) return;

        const val = data[fieldName];
        if (el.tagName === 'IMG') {
            el.src = val;
        } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.value = val;
        } else if (el.classList.contains('badge')) {
            el.textContent = val;
            const valLower = String(val).toLowerCase();
            if (valLower.includes('active') || valLower.includes('success') || valLower.includes('complete')) {
                el.className = 'badge theme-success light rounded-pill';
            } else if (valLower.includes('pending') || valLower.includes('warn') || valLower.includes('sched')) {
                el.className = 'badge theme-warning light rounded-pill';
            } else if (valLower.includes('inactive') || valLower.includes('danger')) {
                el.className = 'badge theme-danger light rounded-pill';
            }
        } else {
            el.textContent = val;
        }
    });
}

/**
 * Wraps content with <a> supporting URLs (new tab), modal triggers, and offcanvas drawers
 */
function wrapWithLink(innerContent, linkSpec, item, allKeys = []) {
    if (!linkSpec) return innerContent;
    let href = 'javascript:void(0)';
    let targetAttr = '';
    let toggleAttr = '';
    let bsTargetAttr = '';
    let rowDataAttr = '';

    const specStr = typeof linkSpec === 'string' ? linkSpec.trim() : (linkSpec.url || '');

    if (specStr.startsWith('modal:') || specStr.startsWith('#modal:')) {
        const modalId = specStr.replace(/^#?modal:/, '').trim();
        toggleAttr = 'data-bs-toggle="dialog"';
        bsTargetAttr = `data-bs-target="${modalId.startsWith('#') ? modalId : '#' + modalId}"`;
        rowDataAttr = `data-table-action="modal" data-target-modal="${modalId.replace(/^#/, '')}"`;
    } else if (specStr.startsWith('offcanvas:') || specStr.startsWith('drawer:') || specStr.startsWith('#offcanvas:')) {
        const offcanvasId = specStr.replace(/^#?(offcanvas|drawer):/, '').trim();
        toggleAttr = 'data-bs-toggle="drawer"';
        bsTargetAttr = `data-bs-target="${offcanvasId.startsWith('#') ? offcanvasId : '#' + offcanvasId}"`;
        rowDataAttr = `data-table-action="offcanvas" data-target-offcanvas="${offcanvasId.replace(/^#/, '')}"`;
    } else {
        let resolvedUrl = specStr;
        const num = parseInt(specStr, 10);
        if (!isNaN(num) && allKeys && (allKeys[num] !== undefined || allKeys[num - 1] !== undefined)) {
            const fieldKey = allKeys[num] !== undefined ? allKeys[num] : allKeys[num - 1];
            if (item && item[fieldKey] !== undefined) {
                resolvedUrl = String(item[fieldKey]);
            }
        } else if (item && item[specStr] !== undefined) {
            resolvedUrl = String(item[specStr]);
        } else if (item) {
            resolvedUrl = specStr.replace(/\{(\w+)\}/g, (_, k) => item[k] !== undefined ? item[k] : '');
        }

        href = resolvedUrl || 'javascript:void(0)';
        const isExternal = typeof resolvedUrl === 'string' && (
            resolvedUrl.startsWith('http://') ||
            resolvedUrl.startsWith('https://') ||
            resolvedUrl.startsWith('//') ||
            resolvedUrl.startsWith('mailto:') ||
            resolvedUrl.startsWith('tel:')
        );

        if (isExternal || (typeof linkSpec === 'object' && linkSpec.target === '_blank')) {
            targetAttr = 'target="_blank" rel="noopener noreferrer"';
        } else if (typeof linkSpec === 'object' && linkSpec.target) {
            targetAttr = `target="${linkSpec.target}"`;
        }
    }

    return `<a href="${href}" ${targetAttr} ${toggleAttr} ${bsTargetAttr} ${rowDataAttr} class="text-decoration-none cursor-pointer">${innerContent}</a>`;
}

function renderCellContent(key, val, item, colIndex, dataIndex, dataClassMap, prefixMap, suffixMap, linkMap, progressMap, allKeys = []) {
    const itemKey = (dataIndex !== undefined && dataIndex !== null && dataIndex >= 0) ? dataIndex : key;
    const itemKeyAttr = (itemKey !== undefined && itemKey !== null && itemKey !== '') ? ` data-item-key="${itemKey}"` : '';

    const prefix = getMapVal(prefixMap, key, dataIndex) || '';
    const suffix = getMapVal(suffixMap, key, dataIndex) || '';
    const linkSpec = getMapVal(linkMap, key, dataIndex);
    const progressSpec = getMapVal(progressMap, key, dataIndex);
    const classSpec = getMapVal(dataClassMap, key, dataIndex);

    if (progressSpec) {
        return renderProgressBar(val, progressSpec, itemKeyAttr);
    }

    if (isImagePath(val)) {
        const imgClass = classSpec || 'avatar avatar-lg rounded-circle';
        const imgHtml = `<img src="${val}" alt="${key}" class="${imgClass}"${itemKeyAttr}>`;
        return wrapWithLink(imgHtml, linkSpec, item, allKeys);
    }

    if (classSpec && String(classSpec).includes('avatar')) {
        let avatarSize = 'avatar-lg';
        const match = String(classSpec).match(/avatar-\d+/);
        if (match) avatarSize = match[0];
        const avatarHtml = `<div class="avatar ${avatarSize} rounded-circle bg-primary bg-10 fg-primary border border-2 border-white shadow-sm"${itemKeyAttr}><i class="bi bi-person fs-xl"></i></div>`;
        return wrapWithLink(avatarHtml, linkSpec, item, allKeys);
    }

    const resolvedClass = resolveConditionalClass(classSpec, val, '');
    const displayVal = (val !== null && val !== undefined) ? `${prefix}${val}${suffix}` : '';

    if (resolvedClass && resolvedClass.includes('badge')) {
        const badgeHtml = `<span class="${resolvedClass}"${itemKeyAttr}>${displayVal}</span>`;
        return wrapWithLink(badgeHtml, linkSpec, item, allKeys);
    }

    const isHeading = resolvedClass && (resolvedClass.includes('h6') || resolvedClass.includes('h5') || resolvedClass.includes('h4') || resolvedClass.includes('h3') || resolvedClass.includes('h2') || resolvedClass.includes('h1'));
    const tag = isHeading ? (resolvedClass.match(/h[1-6]/) ? resolvedClass.match(/h[1-6]/)[0] : 'h6') : 'p';
    let finalClass = resolvedClass || 'mb-0';
    if (!finalClass.includes('text-truncate')) {
        finalClass = `${finalClass} text-truncate`.trim();
    }

    const textHtml = `<${tag} class="${finalClass}"${itemKeyAttr}>${displayVal}</${tag}>`;
    return wrapWithLink(textHtml, linkSpec, item, allKeys);
}

function getEditableSpec(editableMap, key, dataIndex) {
    if (!editableMap) return null;
    const raw = getMapVal(editableMap, key, dataIndex);
    if (!raw) return null;
    const str = String(raw).trim();
    if (str.startsWith('select:')) {
        const inner = str.substring(7).replace(/^\(|\)$/g, '').trim();
        const options = inner.split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));
        return { type: 'select', options };
    }
    if (str === 'date') return { type: 'date' };
    if (str === 'daterange' || str === 'date-range') return { type: 'daterange' };
    if (str === 'file') return { type: 'file' };
    if (str === 'number') return { type: 'number' };
    if (str === 'email') return { type: 'email' };
    if (str === 'url') return { type: 'url' };
    if (str === 'password') return { type: 'password' };
    return { type: str || 'text' };
}

function renderEditableField(key, val, item, editableSpec, classSpec, dataIndex) {
    if (!editableSpec) return '';
    const itemKey = (dataIndex !== undefined && dataIndex !== null && dataIndex >= 0) ? dataIndex : key;
    const itemKeyAttr = (itemKey !== undefined && itemKey !== null && itemKey !== '') ? ` data-item-key="${itemKey}"` : '';

    if (editableSpec.type === 'select') {
        let optionsHtml = editableSpec.options.map(opt => `<option value="${opt}" ${String(opt).toLowerCase() === String(val).toLowerCase() ? 'selected' : ''}>${opt}</option>`).join('');
        return `<select class="form-control form-control-sm table-edit-input" data-key="${key}"${itemKeyAttr}>${optionsHtml}</select>`;
    }
    if (editableSpec.type === 'date' || editableSpec.type === 'daterange') {
        const isRange = editableSpec.type === 'daterange';
        const mode = isRange ? 'multiple-ranged' : 'single';
        const monthsCount = isRange ? 2 : 1;
        const placeholder = isRange ? 'YYYY-MM-DD – YYYY-MM-DD' : 'DD/MM/YYYY';
        const inlineSize = isRange ? 'inline-size: 20rem;' : 'inline-size: 16rem;';

        let dateVal = '';
        if (val) {
            if (isRange) {
                dateVal = String(val);
            } else {
                const d = new Date(val);
                if (!isNaN(d.getTime())) {
                    dateVal = d.toISOString().split('T')[0];
                } else {
                    dateVal = val;
                }
            }
        }
        return `
        <div class="form-control form-control-sm form-adorn max-w-100" style="${inlineSize}">
            <input type="text" class="form-ghost table-edit-input" data-key="${key}" value="${dateVal}" data-bs-toggle="datepicker" data-bs-selection-mode="${mode}" data-bs-display-months-count="${monthsCount}" data-bs-show-on-focus="false" data-bs-locale="en-GB" autocomplete="off" placeholder="${placeholder}"${itemKeyAttr}>
            <button type="button" class="btn-icon btn-link table-edit-datepicker-btn" aria-label="Choose date">
                <i class="bi bi-calendar-week"></i>
            </button>
        </div>`.trim();
    }
    if (editableSpec.type === 'number') {
        return `<input type="number" class="form-control form-control-sm table-edit-input" data-key="${key}" value="${val}"${itemKeyAttr}>`;
    }
    if (editableSpec.type === 'file') {
        let avatarSize = 'avatar-lg';
        if (classSpec && typeof classSpec === 'string') {
            const match = classSpec.match(/avatar-\d+/);
            if (match) avatarSize = match[0];
        }
        const hasImg = val && isImagePath(val);
        const coverClass = hasImg ? 'cover-image' : '';
        const innerContent = hasImg
            ? `<input type="file" accept="image/*" class="d-none table-edit-file" data-key="${key}"><img src="${val}" alt="Avatar" class="rounded"><i class="bi bi-camera-fill small position-absolute top-50 start-50 translate-middle p-2 rounded avatar avatar-sm bg-light"></i>`
            : `<input type="file" accept="image/*" class="d-none table-edit-file" data-key="${key}"><i class="bi bi-person fs-xl"></i>`;
        return `
        <div class="avatar ${avatarSize} rounded-circle bg-primary bg-10 fg-primary border border-2 border-white shadow-sm ${coverClass} cursor-pointer position-relative"${itemKeyAttr} onclick="this.querySelector('input').click()" title="Click to upload/change avatar" style="${hasImg ? `background-image:url(${val})` : ''}">
            ${innerContent}
        </div>`.trim();
    }
    const inputType = ['email', 'url', 'password', 'tel'].includes(editableSpec.type) ? editableSpec.type : 'text';
    return `<input type="${inputType}" class="form-control form-control-sm table-edit-input" data-key="${key}" value="${val !== undefined && val !== null ? String(val).replace(/"/g, '&quot;') : ''}"${itemKeyAttr}>`;
}

/**
 * Fetch helper with smart multi-path fallback
 */
function fetchFirstValidJSON(paths) {
    if (!paths || paths.length === 0) return Promise.reject(new Error('No valid paths provided'));
    const tryNext = (index) => {
        if (index >= paths.length) return Promise.reject(new Error(`Failed to load JSON from any path: ${paths.join(', ')}`));
        return fetch(paths[index])
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .catch(() => tryNext(index + 1));
    };
    return tryNext(0);
}

/**
 * Extracts active filter values from a selector (input, select, checkbox, radio)
 */
function getFilterValuesFromSelector(selector) {
    if (!selector) return [];
    try {
        const rawEls = Array.from(document.querySelectorAll(selector));
        const els = [];
        rawEls.forEach(el => {
            if (el.tagName === 'SELECT' || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                els.push(el);
            } else {
                const inner = el.querySelectorAll('select, input, textarea');
                if (inner.length > 0) {
                    inner.forEach(i => els.push(i));
                } else {
                    els.push(el);
                }
            }
        });
        const values = [];
        els.forEach(el => {
            if (el.tagName === 'SELECT') {
                if (el.multiple) {
                    Array.from(el.selectedOptions).forEach(opt => {
                        const val = opt.value.trim();
                        if (val && val !== 'all' && val !== 'All' && val !== '-1' && val !== '') {
                            values.push({ value: val, exact: true });
                        }
                    });
                } else {
                    const val = el.value.trim();
                    if (val && val !== 'all' && val !== 'All' && val !== '-1' && val !== '') {
                        values.push({ value: val, exact: true });
                    }
                }
            } else if (el.tagName === 'INPUT') {
                if (el.type === 'checkbox' || el.type === 'radio') {
                    if (el.checked && el.value && el.value !== 'all' && el.value !== 'on') {
                        values.push({ value: el.value.trim(), exact: true });
                    }
                } else if (el.value.trim()) {
                    values.push({ value: el.value.trim(), exact: false });
                }
            } else if (el.tagName === 'TEXTAREA' && el.value.trim()) {
                values.push({ value: el.value.trim(), exact: false });
            }
        });
        return values;
    } catch (e) {
        return [];
    }
}


// =========================================================================
// 2. Core Class: AdminUIUXTable (Dynamic JSON & Client Data)
// =========================================================================

class AdminUIUXTable {
    constructor(element, options = {}) {
        injectTableStyles();
        this.element = typeof element === 'string' ? document.querySelector(element) : element;
        if (!this.element) return;

        if (this.element._adminuiuxTable) {
            if (Object.keys(options).length > 0) {
                this.element._adminuiuxTable.updateOptions(options);
            }
            return this.element._adminuiuxTable;
        }

        this.element._adminuiuxTable = this;
        this.options = Object.assign({}, DEFAULT_TABLE_OPTIONS, options, this._parseDataAttributes());

        this.state = {
            records: [],
            filteredRecords: [],
            totalRecords: 0,
            currentPage: 1,
            pageSize: parseInt(this.options.pageLength || '10', 10),
            selectedIds: new Set(),
            sortKey: null,
            sortDirection: 'asc',
            filters: {},
            expandedRows: new Set(),
            editingRows: new Set()
        };

        this._eventListeners = {};
        this.init();
    }

    _parseDataAttributes() {
        const getAttr = (attr) => this.element.getAttribute(attr);
        const cfg = {};

        const jsonSource = getAttr('data-json-source') || getAttr('data-source');
        if (jsonSource) cfg.jsonSource = jsonSource;

        const pageLen = getAttr('data-page-length') || getAttr('data-page-size');
        if (pageLen) cfg.pageLength = parseInt(pageLen, 10);

        const pagination = getAttr('data-pagination');
        if (pagination) cfg.pagination = pagination;

        const numRecs = getAttr('data-number-records') || getAttr('data-number-record');
        if (numRecs) cfg.numberRecords = numRecs;

        const rowSelect = getAttr('data-row-select') || getAttr('data-row-selection');
        if (rowSelect) cfg.rowSelect = rowSelect;

        const sorting = getAttr('data-sorting');
        if (sorting !== null) cfg.sorting = sorting;

        const stickyHeader = getAttr('data-sticky-header');
        if (stickyHeader !== null) cfg.stickyHeader = stickyHeader === 'true';

        const stickyColumn = getAttr('data-sticky-column') || getAttr('data-sticky-columns');
        if (stickyColumn !== null) cfg.stickyColumn = stickyColumn;

        const arraySource = getAttr('data-array-source') || getAttr('data-array');
        if (arraySource) cfg.arraySource = arraySource;

        const filter = getAttr('data-filter');
        if (filter) cfg.filter = filter;

        const filterSearch = getAttr('data-filter-search') || getAttr('data-search-input');
        if (filterSearch) cfg.filterSearch = filterSearch;

        const filterClear = getAttr('data-filter-clear');
        if (filterClear) cfg.filterClear = filterClear;

        const showCol = getAttr('data-show-column');
        if (showCol) cfg.showColumn = showCol;

        const colName = getAttr('data-column-name') || getAttr('data-column-names');
        if (colName) cfg.columnName = colName;

        const colWidth = getAttr('data-column-width');
        if (colWidth) cfg.columnWidth = colWidth;

        const dataClass = getAttr('data-class') || getAttr('data-classes');
        if (dataClass) cfg.dataClass = dataClass;

        const dataPrefix = getAttr('data-prefix');
        if (dataPrefix) cfg.dataPrefix = dataPrefix;

        const dataSuffix = getAttr('data-suffix');
        if (dataSuffix) cfg.dataSuffix = dataSuffix;

        const dataLink = getAttr('data-link');
        if (dataLink) cfg.dataLink = dataLink;

        const dataProgress = getAttr('data-progress');
        if (dataProgress) cfg.dataProgress = dataProgress;

        const onRowSelect = getAttr('data-on-row-select');
        if (onRowSelect) cfg.onRowSelect = onRowSelect;

        const infinite = getAttr('data-infinite') || getAttr('data-infinite-scroll');
        if (infinite !== null) cfg.infiniteScroll = infinite === 'true' || infinite === '';

        const infiniteLoadingMsg = getAttr('data-infinite-loading-message');
        if (infiniteLoadingMsg) cfg.infiniteLoadingMessage = infiniteLoadingMsg;

        const infiniteLoadedMsg = getAttr('data-infinite-loaded-message');
        if (infiniteLoadedMsg) cfg.infiniteLoadedMessage = infiniteLoadedMsg;

        const serverSide = getAttr('data-server-side');
        if (serverSide !== null) cfg.serverSide = serverSide === 'true' || serverSide === '';

        const onRowSelectChecked = getAttr('data-on-row-select-checked');
        if (onRowSelectChecked) cfg.onRowSelectChecked = onRowSelectChecked;

        const expCol = getAttr('data-expandable-column') || getAttr('data-expandable-columns') || getAttr('data-expandable') || getAttr('data-expandable-row');
        if (expCol) cfg.expandableColumn = expCol;

        const respCol = getAttr('data-responsive-column') || getAttr('data-responsive-columns') || getAttr('data-responsive');
        if (respCol) cfg.responsiveColumn = respCol;

        const editable = getAttr('data-editable') || getAttr('data-edit');
        if (editable) cfg.editable = editable;

        return cfg;
    }

    updateOptions(newOptions) {
        Object.assign(this.options, newOptions);
        if (newOptions.data && Array.isArray(newOptions.data)) {
            this.loadData(newOptions.data);
        } else {
            this.init();
        }
    }

    init() {
        if (!this.options.jsonSource) {
            if (this.options.data && Array.isArray(this.options.data)) {
                this.loadData(this.options.data);
            } else {
                setupStaticHTMLTable(this.element);
            }
            return;
        }

        const src = this.options.jsonSource.trim();
        const pathsToTry = [
            src,
            `../../assets/data/${src.replace(/^(\.\.\/|\.\/)+/, '')}`,
            `../assets/data/${src.replace(/^(\.\.\/|\.\/)+/, '')}`,
            `assets/data/${src.replace(/^(\.\.\/|\.\/)+/, '')}`,
            `/${src}`
        ];

        fetchFirstValidJSON(pathsToTry)
            .then(data => {
                const arrayKey = this.options.arraySource;
                let records = [];
                if (Array.isArray(data)) {
                    records = data;
                } else if (arrayKey && Array.isArray(data[arrayKey])) {
                    records = data[arrayKey];
                } else {
                    records = data.data || data.records || data.items || data.rows || [];
                }
                this.loadData(records);
            })
            .catch(() => {
                setupStaticHTMLTable(this.element);
            });
    }

    loadData(rawRecords) {
        this.state.records = Array.isArray(rawRecords) ? rawRecords : [];
        this.state.filteredRecords = [...this.state.records];
        this.state.totalRecords = this.state.records.length;
        this.state.currentPage = 1;

        this._parseSchemaConfigs();
        this._renderThead();
        this._bindFilters();
        this._bindResize();
        this.render();
        this.dispatch('loaded', { total: this.state.totalRecords });
    }

    _parseSchemaConfigs() {
        this.allKeys = this.state.records.length > 0 ? Object.keys(this.state.records[0]) : [];
        this.dataClassMap = parseConfigMap(this.options.dataClass || this.options.class);
        this.prefixMap = parseConfigMap(this.options.dataPrefix || this.options.prefix, false);
        this.suffixMap = parseConfigMap(this.options.dataSuffix || this.options.suffix, false);
        this.linkMap = parseConfigMap(this.options.dataLink || this.options.link, false);
        this.progressMap = parseConfigMap(this.options.dataProgress || this.options.progress);
        this.columnWidthMap = parseConfigMap(this.options.columnWidth, false);
        let colNames = this.options.columnName;
        if (typeof colNames === 'string' && !colNames.includes(':')) {
            const list = colNames.split(',').map(s => s.trim());
            const map = {};
            list.forEach((name, idx) => { map[String(idx)] = name; });
            this.columnNamesMap = map;
        } else if (Array.isArray(colNames)) {
            const map = {};
            colNames.forEach((name, idx) => { map[String(idx)] = name; });
            this.columnNamesMap = map;
        } else {
            this.columnNamesMap = parseConfigMap(this.options.columnName, false);
        }
        this.stickyColumnsConfig = parseIndexListConfig(this.options.stickyColumn);
        if (this.options.stickyHeader || this.stickyColumnsConfig || this._isCheckboxSticky()) {
            this.element.classList.add('sticky-table');
        }
        this.sortingConfig = parseIndexListConfig(this.options.sorting);
        this.effectiveActionHtml = this.options.sourceActionHtml || this.options.actionHtml || this.element.getAttribute('data-source-action') || null;
        this.expandableColumnsConfig = parseIndexListConfig(this.options.expandableColumn || this.options.expandableColumns);
        this.isExpandable = Boolean(this.options.expandableRow || this.options.expandableColumn || this.options.expandableColumns || this.element.getAttribute('data-expandable-column') || this.element.getAttribute('data-expandable-columns') || this.element.getAttribute('data-expandable') === 'true');
        this.editableMap = parseConfigMap(this.options.editable);
        this.isEditable = Boolean(this.options.editable || this.element.getAttribute('data-editable') || this.element.getAttribute('data-edit'));

        this.responsiveColumnMap = parseConfigMap(this.options.responsiveColumn || this.options.responsiveColumns);
        if (this.element) {
            const existingThs = Array.from(this.element.querySelectorAll('thead th'));
            let dataOffset = 0;
            if (existingThs.length > 0) {
                if (existingThs[0].querySelector('input[type="checkbox"], input[type="radio"]') || existingThs[0].classList.contains('row-select-th')) {
                    dataOffset = 1;
                }
                existingThs.forEach((th, idx) => {
                    const bp = th.getAttribute('data-responsive-column') || th.getAttribute('data-responsive') || th.getAttribute('data-breakpoint');
                    if (bp) {
                        const dataIdx = idx - dataOffset;
                        if (dataIdx >= 0 && this.responsiveColumnMap[String(dataIdx)] === undefined) {
                            this.responsiveColumnMap[String(dataIdx)] = bp.trim();
                        }
                    }
                });
            }
        }
        this.hasResponsiveColumns = Object.keys(this.responsiveColumnMap).length > 0;

        // Parse Show Columns, Array Grid Rows, & Merged Groups
        this.mainSpecs = [];
        const rawShow = this.options.showColumn;
        if (rawShow) {
            const showItems = Array.isArray(rawShow) ? rawShow : parseConfigMap(rawShow);
            const entries = Array.isArray(showItems) ? showItems.map((val, idx) => [idx, val]) : Object.entries(showItems);

            entries.forEach(([colIdx, specVal]) => {
                if (Array.isArray(specVal)) {
                    const cols = specVal.map(subItem => {
                        const subStr = String(subItem).trim();
                        const keys = subStr.split(',').map(idx => {
                            const num = parseInt(idx.trim(), 10);
                            return !isNaN(num) && this.allKeys[num] !== undefined ? this.allKeys[num] : idx.trim();
                        });
                        return { keys };
                    });
                    const firstKey = cols[0]?.keys[0] || '';
                    this.mainSpecs.push({ isGrid: true, cols, mainKey: firstKey });
                } else if (typeof specVal === 'string' && specVal.includes(',')) {
                    const groupKeys = specVal.split(',').map(idx => {
                        const num = parseInt(idx.trim(), 10);
                        return !isNaN(num) && this.allKeys[num] !== undefined ? this.allKeys[num] : idx.trim();
                    });
                    this.mainSpecs.push({ isGroup: true, keys: groupKeys, mainKey: groupKeys[0] });
                } else {
                    const num = parseInt(String(specVal).trim(), 10);
                    const key = !isNaN(num) && this.allKeys[num] !== undefined ? this.allKeys[num] : String(specVal).trim();
                    this.mainSpecs.push({ isGroup: false, mainKey: key });
                }
            });
        } else {
            this.allKeys.forEach(k => this.mainSpecs.push({ isGroup: false, mainKey: k }));
        }
    }

    _hasAnyStickyCol() {
        if (!this.stickyColumnsConfig) return false;
        if (this.stickyColumnsConfig === true) return true;
        if (Array.isArray(this.stickyColumnsConfig)) return this.stickyColumnsConfig.length > 0;
        if (typeof this.stickyColumnsConfig === 'object' && this.stickyColumnsConfig !== null) {
            return Object.keys(this.stickyColumnsConfig).length > 0;
        }
        return false;
    }

    _isCheckboxSticky() {
        const isCheckboxRowSelect = this.options.rowSelect === 'multiple' || this.options.rowSelect === 'checkbox';
        if (!isCheckboxRowSelect) return false;
        const hasSticky = this._hasAnyStickyCol() ||
            (Array.isArray(this.mainSpecs) && this.mainSpecs.some((s, i) => this._isColSticky(i, s.mainKey))) ||
            Boolean(this.element && this.element.querySelector('th.sticky-col, td.sticky-col'));
        return Boolean(hasSticky);
    }

    _isColSticky(colIdx, key) {
        if (!this.stickyColumnsConfig) return false;
        if (this.stickyColumnsConfig === true) return colIdx === 0;
        if (Array.isArray(this.stickyColumnsConfig)) {
            return this.stickyColumnsConfig.includes(colIdx) || (key && this.stickyColumnsConfig.includes(key));
        }
        if (typeof this.stickyColumnsConfig === 'object') {
            return this.stickyColumnsConfig[colIdx] !== undefined || (key && this.stickyColumnsConfig[key] !== undefined);
        }
        return false;
    }

    _isLastStickyCol(colIdx, key) {
        if (!this.stickyColumnsConfig) return false;
        if (this.stickyColumnsConfig === true) return colIdx === 0;
        const validIndices = this.mainSpecs.map((s, i) => this._isColSticky(i, s.mainKey) ? i : -1).filter(i => i >= 0);
        return validIndices.length > 0 && Math.max(...validIndices) === colIdx;
    }

    _updateStickyOffsets() {
        if (!this.stickyColumnsConfig && !this.element.querySelector('.sticky-col')) return;
        const thead = this.element.querySelector('thead');
        const tbody = this.element.querySelector('tbody');
        if (!thead) return;

        const ths = Array.from(thead.querySelectorAll('tr:first-child > th'));
        const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];

        let currentLeft = 0;
        ths.forEach((th, idx) => {
            if (th.classList.contains('sticky-col')) {
                const offset = currentLeft;
                th.style.left = `${offset}px`;
                rows.forEach(r => {
                    const cell = r.children[idx];
                    if (cell) {
                        cell.style.left = `${offset}px`;
                    }
                });
                currentLeft += th.offsetWidth;
            }
        });
    }

    _getColBreakpoint(colIdx, key) {
        if (!this.responsiveColumnMap) return null;
        if (this.responsiveColumnMap[String(colIdx)] !== undefined) return this.responsiveColumnMap[String(colIdx)];
        if (this.responsiveColumnMap[colIdx] !== undefined) return this.responsiveColumnMap[colIdx];
        if (key && this.responsiveColumnMap[key] !== undefined) return this.responsiveColumnMap[key];
        return null;
    }

    _isColVisible(colIdx, key) {
        const bp = this._getColBreakpoint(colIdx, key);
        if (!bp) return true;
        return isBreakpointVisible(bp);
    }

    _getHiddenResponsiveCols() {
        if (!this.hasResponsiveColumns || !this.mainSpecs) return [];
        return this.mainSpecs
            .map((spec, colIdx) => ({ spec, colIdx }))
            .filter(({ spec, colIdx }) => !this._isColVisible(colIdx, spec.mainKey));
    }

    _isExpandActive() {
        return Boolean(this.isExpandable || this._getHiddenResponsiveCols().length > 0);
    }

    _bindResize() {
        if (typeof window === 'undefined' || !this.hasResponsiveColumns) return;
        if (this._resizeHandler) {
            window.removeEventListener('resize', this._resizeHandler);
        }
        let lastWidth = window.innerWidth;
        let resizeTimer = null;
        this._resizeHandler = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (window.innerWidth !== lastWidth) {
                    lastWidth = window.innerWidth;
                    this._renderThead();
                    this.render();
                    this._updateStickyOffsets();
                }
            }, 80);
        };
        window.addEventListener('resize', this._resizeHandler);
    }

    _renderThead() {
        let thead = this.element.querySelector('thead');
        if (!thead) {
            thead = document.createElement('thead');
            thead.className = 'table-light';
            this.element.insertBefore(thead, this.element.firstElementChild);
        }

        if (this.options.stickyHeader) {
            thead.classList.add('sticky-top');
            thead.style.zIndex = '2';
        }

        let headHtml = '<tr>';

        const isCheckboxSticky = this._isCheckboxSticky();
        const isCheckboxLastSticky = isCheckboxSticky && (!this.mainSpecs || !this.mainSpecs.some((s, i) => this._isColSticky(i, s.mainKey)));
        const checkboxStickyClass = isCheckboxSticky ? `sticky-col ${isCheckboxLastSticky ? 'sticky-col-last' : ''}`.trim() : '';

        if (this.options.rowSelect === 'multiple' || this.options.rowSelect === 'checkbox') {
            const thClass = `ps-6 lg:ps-8 ${checkboxStickyClass}`.trim();
            headHtml += `<th style="width: 40px;" class="${thClass}"><input type="checkbox" class="check align-middle table-select-all-check"></th>`;
        } else if (this.options.rowSelect === 'single') {
            headHtml += `<th style="width: 40px;" class="ps-6 lg:ps-8"></th>`;
        }

        const isExpandActive = this._isExpandActive();
        if (isExpandActive) {
            headHtml += `<th style="width: 44px;" class="ps-6 text-center"></th>`;
        }

        this.mainSpecs.forEach((spec, colIdx) => {
            if (!this._isColVisible(colIdx, spec.mainKey)) return;
            const width = getMapVal(this.columnWidthMap, spec.mainKey, colIdx, null);
            const styleWidth = width ? `width: ${width};` : '';
            const customName = getMapVal(this.columnNamesMap, spec.mainKey, colIdx, null);

            let defaultLabel = '';
            if (spec.isGrid) {
                const allSpecKeys = spec.cols.flatMap(c => c.keys);
                defaultLabel = allSpecKeys.join(' & ');
            } else if (spec.isGroup) {
                defaultLabel = spec.keys.join(' & ');
            } else {
                defaultLabel = (spec.mainKey || '').replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
            }
            const label = customName || defaultLabel;

            const isSortable = this.sortingConfig === true ||
                (typeof this.sortingConfig === 'object' && this.sortingConfig !== null && (this.sortingConfig[colIdx] === true || this.sortingConfig[spec.mainKey] === true));

            const sortIcon = isSortable ? '<i class="bi bi-arrow-down-up ms-2 small opacity-50 sort-icon"></i>' : '';
            const sortClass = isSortable ? 'sortable-th cursor-pointer' : '';

            const isSticky = this._isColSticky(colIdx, spec.mainKey);
            const isLastSticky = isSticky && this._isLastStickyCol(colIdx, spec.mainKey);
            const stickyClass = isSticky ? `sticky-col ${isLastSticky ? 'sticky-col-last' : ''}`.trim() : '';

            const inlineStyle = styleWidth ? `style="${styleWidth}"` : '';
            const combinedClass = `${sortClass} ${stickyClass}`.trim();
            const classAttr = combinedClass ? `class="${combinedClass}"` : '';

            headHtml += `<th ${classAttr} ${inlineStyle} data-col-index="${colIdx}" data-key="${spec.mainKey || ''}">${label}${sortIcon}</th>`;
        });

        if (this.effectiveActionHtml || this.isEditable) {
            headHtml += `<th class="text-end pe-6" style="width: 90px;">Action</th>`;
        }

        headHtml += '</tr>';
        thead.innerHTML = headHtml;

        // Bind Sort and Select All Headers
        const selectAll = thead.querySelector('.table-select-all-check');
        if (selectAll) {
            selectAll.addEventListener('change', (e) => {
                if (e.target.checked) this.selectAll();
                else this.clearSelection();
            });
        }

        thead.querySelectorAll('.sortable-th').forEach(th => {
            th.addEventListener('click', () => {
                const colIdx = parseInt(th.getAttribute('data-col-index'), 10);
                const spec = this.mainSpecs[colIdx];
                let sortKey = spec.mainKey;
                if (spec.isGrid) {
                    sortKey = spec.cols[0]?.keys[0] || spec.mainKey;
                } else if (spec.isGroup) {
                    sortKey = spec.keys[0];
                }
                const isAsc = this.state.sortKey === sortKey ? this.state.sortDirection !== 'asc' : true;
                this.sort(sortKey, isAsc ? 'asc' : 'desc');

                thead.querySelectorAll('.sort-icon').forEach(icon => {
                    icon.className = 'bi bi-arrow-down-up ms-2 small opacity-50 sort-icon';
                });
                const activeIcon = th.querySelector('.sort-icon');
                if (activeIcon) {
                    activeIcon.className = isAsc ? 'bi bi-sort-alpha-down ms-2 small fg-primary sort-icon'
                        : 'bi bi-sort-alpha-up ms-2 small fg-primary sort-icon';
                }
            });
        });
    }

    render() {
        let tbody = this.element.querySelector('tbody');
        if (!tbody) {
            tbody = document.createElement('tbody');
            this.element.appendChild(tbody);
        }

        const total = this.state.filteredRecords.length;
        const isInfinite = Boolean(this.options.infiniteScroll);
        const totalPages = Math.max(1, Math.ceil(total / this.state.pageSize));
        if (this.state.currentPage > totalPages) this.state.currentPage = totalPages;

        let paginated = [];
        let start = 0;
        if (isInfinite) {
            const limit = Math.min(this.state.currentPage * this.state.pageSize, total);
            paginated = this.state.filteredRecords.slice(0, limit);
        } else {
            start = (this.state.currentPage - 1) * this.state.pageSize;
            paginated = this.state.filteredRecords.slice(start, start + this.state.pageSize);
        }

        let tbodyHtml = '';
        const isCheckboxSticky = this._isCheckboxSticky();
        const isCheckboxLastSticky = isCheckboxSticky && (!this.mainSpecs || !this.mainSpecs.some((s, i) => this._isColSticky(i, s.mainKey)));
        const checkboxStickyClass = isCheckboxSticky ? `sticky-col ${isCheckboxLastSticky ? 'sticky-col-last' : ''}`.trim() : '';

        const isExpandActive = this._isExpandActive();
        const visibleMainSpecs = this.mainSpecs.filter((s, i) => this._isColVisible(i, s.mainKey));
        const colCount = visibleMainSpecs.length + (this.options.rowSelect ? 1 : 0) + (isExpandActive ? 1 : 0) + (this.effectiveActionHtml || this.isEditable ? 1 : 0);

        if (paginated.length === 0) {
            tbodyHtml = `<tr><td colspan="${colCount}" class="text-center fg-secondary py-8"><i class="bi bi-search me-4 opacity-50"></i>No matching records found</td></tr>`;
        } else {
            paginated.forEach((item, itemIdx) => {
                const rowId = item.id || `row-${start + itemIdx}`;
                const isSelected = this.state.selectedIds.has(rowId);
                const isExpanded = this.state.expandedRows.has(rowId);
                const isEditing = this.state.editingRows.has(rowId);

                tbodyHtml += `<tr data-row-id="${rowId}">`;

                if (this.options.rowSelect === 'multiple' || this.options.rowSelect === 'checkbox') {
                    const tdClass = `ps-6 lg:ps-8 ${checkboxStickyClass}`.trim();
                    tbodyHtml += `<td style="width: 40px;" class="${tdClass}"><input type="checkbox" class="check align-middle row-select-check" data-id="${rowId}" ${isSelected ? 'checked' : ''}></td>`;
                } else if (this.options.rowSelect === 'single') {
                    tbodyHtml += `<td style="width: 40px;" class="ps-6 lg:ps-8"><input type="radio" name="${this.element.id || 'table'}-radio" class="check row-select-radio" data-id="${rowId}" ${isSelected ? 'checked' : ''}></td>`;
                }

                if (isExpandActive) {
                    tbodyHtml += `<td style="width: 44px;" class="ps-6 text-center">
                        <button type="button" class="btn-sm btn-icon btn-link theme-primary fg-secondary p-0 table-row-expand-btn ${isExpanded ? 'active fg-primary' : ''}" data-row-id="${rowId}" aria-label="Toggle details">
                            <i class="bi bi-chevron-${isExpanded ? 'down' : 'right'}"></i>
                        </button>
                    </td>`;
                }

                this.mainSpecs.forEach((spec, colIdx) => {
                    if (!this._isColVisible(colIdx, spec.mainKey)) return;
                    const isSticky = this._isColSticky(colIdx, spec.mainKey);
                    const isLastSticky = isSticky && this._isLastStickyCol(colIdx, spec.mainKey);
                    const stickyClass = isSticky ? `sticky-col ${isLastSticky ? 'sticky-col-last' : ''}`.trim() : '';
                    const tdClassAttr = stickyClass ? `class="${stickyClass}"` : '';

                    if (isEditing) {
                        if (spec.isGrid) {
                            let gridInner = '<div class="row align-items-center gx-4 flex-nowrap">';
                            spec.cols.forEach(colObj => {
                                let colContent = '';
                                let hasAvatar = false;
                                colObj.keys.forEach(k => {
                                    const val = item[k] !== undefined ? item[k] : '';
                                    const dataIndex = this.allKeys ? this.allKeys.indexOf(k) : -1;
                                    const editableSpec = getEditableSpec(this.editableMap, k, dataIndex);
                                    const classSpec = getMapVal(this.dataClassMap, k, dataIndex);
                                    if ((editableSpec && editableSpec.type === 'file') || isImagePath(val) || (classSpec && String(classSpec).includes('avatar'))) {
                                        hasAvatar = true;
                                    }
                                    if (editableSpec) {
                                        colContent += renderEditableField(k, val, item, editableSpec, classSpec, dataIndex);
                                    } else {
                                        colContent += renderCellContent(k, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                                    }
                                });
                                const colClass = hasAvatar ? 'col-auto' : 'col';
                                gridInner += `<div class="${colClass}">${colContent}</div>`;
                            });
                            gridInner += '</div>';
                            tbodyHtml += `<td ${tdClassAttr}>${gridInner}</td>`;
                        } else if (spec.isGroup) {
                            let groupInner = '';
                            spec.keys.forEach((k) => {
                                const val = item[k] !== undefined ? item[k] : '';
                                const dataIndex = this.allKeys ? this.allKeys.indexOf(k) : -1;
                                const editableSpec = getEditableSpec(this.editableMap, k, dataIndex);
                                const classSpec = getMapVal(this.dataClassMap, k, dataIndex);
                                if (editableSpec) {
                                    groupInner += renderEditableField(k, val, item, editableSpec, classSpec, dataIndex);
                                } else {
                                    groupInner += renderCellContent(k, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                                }
                            });
                            tbodyHtml += `<td ${tdClassAttr}>${groupInner}</td>`;
                        } else {
                            const val = item[spec.mainKey] !== undefined ? item[spec.mainKey] : '';
                            const dataIndex = this.allKeys ? this.allKeys.indexOf(spec.mainKey) : -1;
                            const editableSpec = getEditableSpec(this.editableMap, spec.mainKey, dataIndex);
                            const classSpec = getMapVal(this.dataClassMap, spec.mainKey, dataIndex);
                            let cellInner = '';
                            if (editableSpec) {
                                cellInner = renderEditableField(spec.mainKey, val, item, editableSpec, classSpec, dataIndex);
                            } else {
                                cellInner = renderCellContent(spec.mainKey, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                            }
                            tbodyHtml += `<td ${tdClassAttr}>${cellInner}</td>`;
                        }
                    } else {
                        if (spec.isGrid) {
                            let gridInner = '<div class="row align-items-center gx-4 flex-nowrap">';
                            spec.cols.forEach(colObj => {
                                let colContent = '';
                                let hasImage = false;
                                colObj.keys.forEach(k => {
                                    const val = item[k] !== undefined ? item[k] : '';
                                    const dataIndex = this.allKeys ? this.allKeys.indexOf(k) : -1;
                                    const classSpec = getMapVal(this.dataClassMap, k, dataIndex);
                                    if (isImagePath(val) || (classSpec && String(classSpec).includes('avatar'))) {
                                        hasImage = true;
                                    }
                                    colContent += renderCellContent(k, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                                });
                                const colClass = hasImage ? 'col-auto' : 'col overflow-hidden';
                                gridInner += `<div class="${colClass}">${colContent}</div>`;
                            });
                            gridInner += '</div>';
                            tbodyHtml += `<td ${tdClassAttr}>${gridInner}</td>`;
                        } else if (spec.isGroup) {
                            let groupInner = '';
                            spec.keys.forEach((k) => {
                                const val = item[k] !== undefined ? item[k] : '';
                                const dataIndex = this.allKeys ? this.allKeys.indexOf(k) : -1;
                                groupInner += renderCellContent(k, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                            });
                            tbodyHtml += `<td ${tdClassAttr}>${groupInner}</td>`;
                        } else {
                            const val = item[spec.mainKey] !== undefined ? item[spec.mainKey] : '';
                            const dataIndex = this.allKeys ? this.allKeys.indexOf(spec.mainKey) : -1;
                            const cellInner = renderCellContent(spec.mainKey, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                            tbodyHtml += `<td ${tdClassAttr}>${cellInner}</td>`;
                        }
                    }
                });

                if (this.effectiveActionHtml || this.isEditable) {
                    if (this.isEditable) {
                        if (isEditing) {
                            tbodyHtml += `<td class="text-end pe-6 text-nowrap">
                                <button type="button" class="btn-sm btn-icon btn-solid theme-success fg-white table-row-save-btn me-2" data-row-id="${rowId}" title="Save changes" aria-label="Save"><i class="bi bi-check-lg"></i></button>
                                <button type="button" class="btn-sm btn-icon btn-outline theme-secondary table-row-cancel-btn" data-row-id="${rowId}" title="Cancel" aria-label="Cancel"><i class="bi bi-x-lg"></i></button>
                            </td>`;
                        } else {
                            const customAction = this.effectiveActionHtml ? this.effectiveActionHtml.replace(/\{(\w+)\}/g, (_, k) => item[k] !== undefined ? item[k] : (k === 'id' ? rowId : '')) : '';
                            tbodyHtml += `<td class="text-end pe-6 text-nowrap">
                                ${customAction}
                                <button type="button" class="btn-sm btn-icon btn-link theme-primary fg-primary table-row-edit-btn" data-row-id="${rowId}" title="Edit row" aria-label="Edit"><i class="bi bi-pencil"></i></button>
                            </td>`;
                        }
                    } else {
                        const actionHtml = this.effectiveActionHtml.replace(/\{(\w+)\}/g, (_, k) => item[k] !== undefined ? item[k] : (k === 'id' ? rowId : ''));
                        tbodyHtml += `<td class="text-end pe-6">${actionHtml}</td>`;
                    }
                }

                tbodyHtml += `</tr>`;

                if (isExpandActive && isExpanded) {
                    let detailsHtml = '<div class="row g-5">';
                    let detailItemCount = 0;

                    // 1. Render all responsive columns currently hidden
                    const hiddenRespCols = this._getHiddenResponsiveCols();
                    hiddenRespCols.forEach(({ spec, colIdx }) => {
                        const customName = getMapVal(this.columnNamesMap, spec.mainKey, colIdx, null);
                        let defaultLabel = '';
                        if (spec.isGrid) {
                            const allSpecKeys = spec.cols.flatMap(c => c.keys);
                            defaultLabel = allSpecKeys.join(' & ');
                        } else if (spec.isGroup) {
                            defaultLabel = spec.keys.join(' & ');
                        } else {
                            defaultLabel = (spec.mainKey || '').replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
                        }
                        const label = customName || defaultLabel;

                        let cellContent = '';
                        if (spec.isGrid) {
                            let gridInner = '<div class="row align-items-center gx-4 flex-nowrap">';
                            spec.cols.forEach(colObj => {
                                let inner = '';
                                let hasImage = false;
                                colObj.keys.forEach(k => {
                                    const val = item[k] !== undefined ? item[k] : '';
                                    const dataIndex = this.allKeys ? this.allKeys.indexOf(k) : -1;
                                    const classSpec = getMapVal(this.dataClassMap, k, dataIndex);
                                    if (isImagePath(val) || (classSpec && String(classSpec).includes('avatar'))) {
                                        hasImage = true;
                                    }
                                    inner += renderCellContent(k, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                                });
                                const colClass = hasImage ? 'col-auto' : 'col overflow-hidden';
                                gridInner += `<div class="${colClass}">${inner}</div>`;
                            });
                            gridInner += '</div>';
                            cellContent = gridInner;
                        } else if (spec.isGroup) {
                            let groupInner = '';
                            spec.keys.forEach((k) => {
                                const val = item[k] !== undefined ? item[k] : '';
                                const dataIndex = this.allKeys ? this.allKeys.indexOf(k) : -1;
                                groupInner += renderCellContent(k, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                            });
                            cellContent = groupInner;
                        } else {
                            const val = item[spec.mainKey] !== undefined ? item[spec.mainKey] : '';
                            const dataIndex = this.allKeys ? this.allKeys.indexOf(spec.mainKey) : -1;
                            cellContent = renderCellContent(spec.mainKey, val, item, colIdx, dataIndex, this.dataClassMap, this.prefixMap, this.suffixMap, this.linkMap, this.progressMap, this.allKeys);
                        }

                        const plainText = cellContent ? cellContent.replace(/<[^>]+>/g, '').trim() : '';
                        detailsHtml += `
                            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
                                <div class="fg-secondary small mb-2">${label}</div>
                                <div class="fw-medium small text-truncate" title="${plainText}">${cellContent || '-'}</div>
                            </div>
                        `;
                        detailItemCount++;
                    });

                    // 2. Extra expandable columns if configured
                    if (this.isExpandable) {
                        let detailKeys = [];
                        if (this.expandableColumnsConfig && typeof this.expandableColumnsConfig === 'object' && !Array.isArray(this.expandableColumnsConfig)) {
                            Object.keys(this.expandableColumnsConfig).forEach(k => {
                                const num = parseInt(k, 10);
                                const keyName = !isNaN(num) && this.allKeys[num] ? this.allKeys[num] : k;
                                if (keyName && !detailKeys.includes(keyName)) detailKeys.push(keyName);
                            });
                        } else if (Array.isArray(this.expandableColumnsConfig) && this.expandableColumnsConfig.length > 0) {
                            this.expandableColumnsConfig.forEach(k => {
                                const num = parseInt(k, 10);
                                const keyName = !isNaN(num) && this.allKeys[num] ? this.allKeys[num] : k;
                                if (keyName && !detailKeys.includes(keyName)) detailKeys.push(keyName);
                            });
                        } else if (!this.hasResponsiveColumns) {
                            const shownKeys = this.mainSpecs.flatMap(s => s.isGrid ? s.cols.flatMap(c => c.keys) : (s.isGroup ? s.keys : [s.mainKey]));
                            detailKeys = this.allKeys.filter(k => !shownKeys.includes(k) && k !== 'avatar' && k !== 'id');
                        }

                        const hiddenKeys = hiddenRespCols.flatMap(({ spec }) => spec.isGrid ? spec.cols.flatMap(c => c.keys) : (spec.isGroup ? spec.keys : [spec.mainKey]));
                        detailKeys = detailKeys.filter(k => !hiddenKeys.includes(k));

                        detailKeys.forEach(k => {
                            const val = item[k] !== undefined && item[k] !== null ? item[k] : '-';
                            const label = (k || '').replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
                            detailsHtml += `
                                <div class="col-12 sm:col-6 md:col-4 lg:col-3">
                                    <div class="fg-secondary small mb-2">${label}</div>
                                    <div class="fw-medium small text-truncate" title="${val}">${val}</div>
                                </div>
                            `;
                            detailItemCount++;
                        });
                    }

                    detailsHtml += '</div>';

                    if (detailItemCount > 0) {
                        tbodyHtml += `<tr class="expandable-detail-row" data-parent-row-id="${rowId}"><td colspan="${colCount}" class="p-4">${detailsHtml}</td></tr>`;
                    }
                }
            });

            if (isInfinite) {
                const limit = Math.min(this.state.currentPage * this.state.pageSize, total);
                if (limit < total) {
                    const loadingMsg = this.options.infiniteLoadingMessage || 'Loading more data...';
                    tbodyHtml += `<tr class="infinite-scroll-status"><td colspan="${colCount}" class="text-center fg-secondary small py-6"><div class="spinner-border spinner-border-sm fg-primary me-4" role="status"></div>${loadingMsg}</td></tr>`;
                } else if (limit >= total && total > 0) {
                    const loadedMsg = this.options.infiniteLoadedMessage || 'All data loaded.';
                    tbodyHtml += `<tr class="infinite-scroll-status"><td colspan="${colCount}" class="text-center fg-secondary small py-4"><i class="bi bi-check-circle me-2 fg-success"></i>${loadedMsg}</td></tr>`;
                }
            }
        }

        tbody.innerHTML = tbodyHtml;
        this._bindTableBodyEvents(tbody);
        this._bindInfiniteScroll();
        this.renderPaginationUI();
        this._updateStickyOffsets();
        requestAnimationFrame(() => this._updateStickyOffsets());
    }

    _bindTableBodyEvents(tbody) {
        tbody.querySelectorAll('.table-row-edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const rowId = btn.getAttribute('data-row-id');
                this.state.editingRows.add(rowId);
                this.render();
                this.dispatch('editstart', { rowId });
            });
        });

        tbody.querySelectorAll('.table-row-cancel-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const rowId = btn.getAttribute('data-row-id');
                this.state.editingRows.delete(rowId);
                this.render();
                this.dispatch('editcancel', { rowId });
            });
        });

        tbody.querySelectorAll('.table-row-save-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const rowId = btn.getAttribute('data-row-id');
                const tr = btn.closest('tr[data-row-id]');
                if (!tr) return;

                const item = this.state.records.find((r, idx) => (r.id || `row-${idx}`) === rowId);
                if (item) {
                    tr.querySelectorAll('.table-edit-input').forEach(input => {
                        const key = input.getAttribute('data-key');
                        if (key) item[key] = input.value;
                    });

                    const fileInput = tr.querySelector('.table-edit-file');
                    if (fileInput && fileInput.files && fileInput.files[0]) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                            const key = fileInput.getAttribute('data-key');
                            if (key) item[key] = ev.target.result;
                            this.state.editingRows.delete(rowId);
                            this.render();
                            this.dispatch('save', { rowId, item });
                        };
                        reader.readAsDataURL(fileInput.files[0]);
                        return;
                    }
                }

                this.state.editingRows.delete(rowId);
                this.render();
                this.dispatch('save', { rowId, item });
            });
        });

        tbody.querySelectorAll('.table-edit-file').forEach(input => {
            input.addEventListener('change', function () {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        const container = input.closest('.avatar');
                        if (container) {
                            container.classList.add('cover-image');
                            let img = container.querySelector('img');
                            if (!img) {
                                img = document.createElement('img');
                                img.alt = 'Avatar';
                                const icon = container.querySelector('i');
                                if (icon) icon.remove();
                                container.appendChild(img);
                            }
                            img.src = e.target.result;
                        }
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
        });

        tbody.querySelectorAll('.table-edit-datepicker-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const container = btn.closest('.form-adorn');
                const input = container ? container.querySelector('input[data-bs-toggle="datepicker"], .table-edit-input') : btn.previousElementSibling;
                if (!input) return;

                const bs = (typeof window !== 'undefined' && window.bootstrap) ? window.bootstrap : null;
                if (bs && bs.Datepicker) {
                    try {
                        const mode = input.getAttribute('data-bs-selection-mode') || 'single';
                        const monthsCount = parseInt(input.getAttribute('data-bs-display-months-count') || (mode === 'multiple-ranged' ? '2' : '1'), 10);
                        const dp = bs.Datepicker.getOrCreateInstance(input, {
                            selectionMode: mode,
                            displayMonthsCount: monthsCount,
                            showOnFocus: false,
                            toggleElement: btn
                        });

                        // If already open, hide; otherwise show
                        if (dp._isShown) {
                            dp.hide();
                        } else {
                            dp.show(btn);
                        }
                    } catch (err) {
                        if (input.focus) input.focus();
                    }
                } else if (input.focus) {
                    input.focus();
                }
            });
        });

        tbody.querySelectorAll('.table-row-expand-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const rowId = btn.getAttribute('data-row-id');
                if (this.state.expandedRows.has(rowId)) {
                    this.state.expandedRows.delete(rowId);
                } else {
                    this.state.expandedRows.add(rowId);
                }
                this.render();
                this.dispatch('expand', { rowId, expanded: this.state.expandedRows.has(rowId) });
            });
        });

        tbody.querySelectorAll('.row-select-check, .row-select-radio').forEach(input => {
            input.addEventListener('change', () => {
                const id = input.getAttribute('data-id');
                if (this.options.rowSelect === 'single') {
                    this.state.selectedIds.clear();
                    if (input.checked) this.state.selectedIds.add(id);
                } else {
                    if (input.checked) this.state.selectedIds.add(id);
                    else this.state.selectedIds.delete(id);
                }
                this._updateSelectionState();
            });
        });

        // Interactive modal and offcanvas field population on link click
        tbody.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-bs-toggle="dialog"], [data-bs-toggle="drawer"], [data-table-action], .table-offcanvas-link, .table-modal-link');
            if (!trigger) return;

            const tr = trigger.closest('tr[data-row-id]');
            if (!tr) return;

            const rowId = tr.getAttribute('data-row-id');
            const item = this.state.records.find((r, idx) => (r.id || `row-${idx}`) === rowId) || {};

            const targetSelector = trigger.getAttribute('data-bs-target') || trigger.getAttribute('data-target') ||
                (trigger.getAttribute('data-target-modal') ? '#' + trigger.getAttribute('data-target-modal') : '') ||
                (trigger.getAttribute('data-target-offcanvas') ? '#' + trigger.getAttribute('data-target-offcanvas') : '');

            if (targetSelector) {
                const container = document.querySelector(targetSelector);
                if (container) {
                    populateContainerFields(container, item);
                }
            }

            this.dispatch('linkclick', { element: trigger, item, rowId });
        });
    }

    _updateSelectionState() {
        const count = this.state.selectedIds.size;
        const total = this.state.filteredRecords.length;

        const selectAll = this.element.querySelector('.table-select-all-check');
        if (selectAll) {
            selectAll.checked = count > 0 && count === total;
            selectAll.indeterminate = count > 0 && count < total;
        }

        if (this.options.onRowSelect) {
            document.querySelectorAll(this.options.onRowSelect).forEach(target => {
                target.classList.toggle('d-none', count === 0);
            });
        }

        if (this.options.onRowSelectChecked) {
            document.querySelectorAll(this.options.onRowSelectChecked).forEach(target => {
                target.textContent = count;
            });
        }

        this.dispatch('select', { selectedIds: Array.from(this.state.selectedIds), count, total });
    }

    _bindFilters() {
        const filterMap = parseConfigMap(this.options.filter);
        if (this.options.filterSearch) {
            filterMap['*'] = this.options.filterSearch;
        }

        const applyDynamicFilters = () => {
            this.state.filteredRecords = this.state.records.filter(item => {
                return Object.keys(filterMap).every(keySpec => {
                    const selector = filterMap[keySpec];
                    const activeVals = getFilterValuesFromSelector(selector);
                    if (activeVals.length === 0) return true;

                    const keysToTest = keySpec === '*' ? Object.keys(item) : keySpec.split(',').map(s => {
                        const num = parseInt(s.trim(), 10);
                        return this.allKeys[num] || s.trim();
                    });

                    return keysToTest.some(k => {
                        const rawVal = item[k];
                        if (Array.isArray(rawVal)) {
                            return rawVal.some(arrVal => {
                                const itemVal = String(arrVal !== undefined ? arrVal : '').trim().toLowerCase();
                                return activeVals.some(fv => {
                                    const filterVal = (typeof fv === 'object' && fv !== null ? fv.value : String(fv)).trim().toLowerCase();
                                    const isExact = typeof fv === 'object' && fv !== null ? Boolean(fv.exact) : false;
                                    return isExact ? itemVal === filterVal : itemVal.includes(filterVal);
                                });
                            });
                        }
                        const itemVal = String(rawVal !== undefined ? rawVal : '').trim().toLowerCase();
                        return activeVals.some(fv => {
                            const filterVal = (typeof fv === 'object' && fv !== null ? fv.value : String(fv)).trim().toLowerCase();
                            const isExact = typeof fv === 'object' && fv !== null ? Boolean(fv.exact) : false;
                            return isExact ? itemVal === filterVal : itemVal.includes(filterVal);
                        });
                    });
                });
            });

            this.state.currentPage = 1;
            this.render();
            this.dispatch('filter', { total: this.state.filteredRecords.length });
        };

        Object.values(filterMap).forEach(sel => {
            document.querySelectorAll(sel).forEach(el => {
                ['input', 'change', 'keyup'].forEach(evt => el.addEventListener(evt, applyDynamicFilters));
            });
        });

        if (this.options.filterClear) {
            document.querySelectorAll(this.options.filterClear).forEach(btn => {
                btn.addEventListener('click', () => {
                    Object.values(filterMap).forEach(sel => {
                        document.querySelectorAll(sel).forEach(el => {
                            if (el.tagName === 'SELECT') el.selectedIndex = 0;
                            else if (el.type === 'checkbox' || el.type === 'radio') el.checked = false;
                            else el.value = '';
                        });
                    });
                    applyDynamicFilters();
                });
            });
        }
    }

    _bindInfiniteScroll() {
        if (!this.options.infiniteScroll) return;
        const container = this.element.closest('.table-responsive') || this.element.parentElement || window;
        if (!container) return;
        if (container._infiniteScrollBound) return;
        container._infiniteScrollBound = true;

        const handleScroll = () => {
            const threshold = 80;
            let isNearBottom = false;
            if (container === window || container === document.documentElement || container === document.body) {
                isNearBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - threshold);
            } else {
                isNearBottom = (container.scrollTop + container.clientHeight) >= (container.scrollHeight - threshold);
            }

            const total = this.state.filteredRecords.length;
            const maxPages = Math.ceil(total / this.state.pageSize);

            if (isNearBottom && this.state.currentPage < maxPages && !this._isLoadingMore) {
                this._isLoadingMore = true;
                setTimeout(() => {
                    this.state.currentPage++;
                    this.render();
                    this._isLoadingMore = false;
                    this.dispatch('infiniteload', { page: this.state.currentPage, total });
                }, 150);
            }
        };

        container.addEventListener('scroll', handleScroll, { passive: true });
    }

    renderPaginationUI() {
        const total = this.state.filteredRecords.length;
        const totalPages = Math.max(1, Math.ceil(total / this.state.pageSize));

        if (this.options.infiniteScroll) {
            if (this.options.numberRecords) {
                const limit = Math.min(this.state.currentPage * this.state.pageSize, total);
                const el = typeof this.options.numberRecords === 'string' ? document.querySelector(this.options.numberRecords) : this.options.numberRecords;
                if (el) {
                    el.textContent = total === 0 ? 'Showing 0 of 0 records' : `Showing 1 to ${limit} of ${total} records`;
                }
            }
            return;
        }

        renderPaginationUIComponent({
            containers: this.options.pagination,
            currentPage: this.state.currentPage,
            totalPages: totalPages,
            totalRecords: total,
            pageSize: this.state.pageSize,
            numberRecordsSelector: this.options.numberRecords,
            onPageChange: (newPage) => {
                this.state.currentPage = newPage;
                this.render();
                this.dispatch('page', { page: newPage, totalPages, pageSize: this.state.pageSize });
            }
        });
    }

    sort(columnKey, direction = 'asc') {
        this.state.sortKey = columnKey;
        this.state.sortDirection = direction;
        const isAsc = direction === 'asc';

        this.state.filteredRecords.sort((a, b) => {
            const valA = a[columnKey] !== undefined ? a[columnKey] : '';
            const valB = b[columnKey] !== undefined ? b[columnKey] : '';
            return compareValues(valA, valB, isAsc);
        });

        this.render();
        this.dispatch('sort', { column: columnKey, direction });
    }

    search(query) {
        const term = (query || '').toLowerCase().trim();
        if (!term) {
            this.state.filteredRecords = [...this.state.records];
        } else {
            this.state.filteredRecords = this.state.records.filter(r => {
                return Object.values(r).some(val => String(val).toLowerCase().includes(term));
            });
        }
        this.state.currentPage = 1;
        this.render();
    }

    selectAll() {
        this.state.filteredRecords.forEach((r, idx) => {
            this.state.selectedIds.add(r.id || `row-${idx}`);
        });
        this.render();
        this._updateSelectionState();
    }

    clearSelection() {
        this.state.selectedIds.clear();
        this.render();
        this._updateSelectionState();
    }

    goToPage(page) {
        const totalPages = Math.max(1, Math.ceil(this.state.filteredRecords.length / this.state.pageSize));
        if (page >= 1 && page <= totalPages) {
            this.state.currentPage = page;
            this.render();
        }
    }

    dispatch(eventName, detail = {}) {
        if (!this.element) return;
        this.element.dispatchEvent(new CustomEvent(`adminuiux:table:${eventName}`, {
            bubbles: true,
            detail: Object.assign({ instance: this }, detail)
        }));
    }

    destroy() {
        this.dispatch('destroy');
        if (this._resizeHandler && typeof window !== 'undefined') {
            window.removeEventListener('resize', this._resizeHandler);
        }
        if (this.element) delete this.element._adminuiuxTable;
    }

    static getInstance(element) {
        const el = typeof element === 'string' ? document.querySelector(element) : element;
        return el ? el._adminuiuxTable || null : null;
    }

    static init(target = null, options = {}) {
        let elements = [];
        if (typeof target === 'string') {
            elements = Array.from(document.querySelectorAll(target));
        } else if (target instanceof HTMLElement) {
            elements = [target];
        } else if (target && target.length) {
            elements = Array.from(target);
        } else {
            const defaultSelector = 'table[data-json-source], table.data-table, table.sticky-table, table[data-sticky-column], table[data-sorting], table[data-pagination], table[data-table], table[data-responsive-column], table[data-responsive-columns], table[data-responsive]';
            const found = new Set(document.querySelectorAll(defaultSelector));
            document.querySelectorAll('th[data-responsive-column], th[data-responsive]').forEach(th => {
                const tbl = th.closest('table');
                if (tbl) found.add(tbl);
            });
            elements = Array.from(found).filter(el => !el.classList.contains('tree-table') && !el.classList.contains('matrix-table') && !el.hasAttribute('data-tree-table') && !el.hasAttribute('data-matrix-table'));
        }
        const instances = [];
        elements.forEach(el => {
            if (el) instances.push(new AdminUIUXTable(el, options));
        });
        return instances;
    }
}


// =========================================================================
// 3. Fallback Engine: Static HTML Tables
// =========================================================================

function setupStaticHTMLTable(table) {
    if (!table) return;
    injectTableStyles();

    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');
    const allThs = thead ? Array.from(thead.querySelectorAll('th')) : [];
    const sortingConfig = parseIndexListConfig(table.getAttribute('data-sorting'));

    // 0. Static data-class Decorator Parity
    const dataClassAttr = table.getAttribute('data-class') || table.getAttribute('data-classes');
    if (dataClassAttr && tbody) {
        const dataClassMap = parseConfigMap(dataClassAttr);
        const showColMap = parseConfigMap(table.getAttribute('data-show-column'));
        const rows = tbody.querySelectorAll('tr:not(.expandable-detail-row)');

        rows.forEach(tr => {
            const cells = Array.from(tr.children);
            cells.forEach((td, colIdx) => {
                const showColVal = showColMap[String(colIdx)] || showColMap[colIdx];
                const pElements = Array.from(td.querySelectorAll('p'));

                let subIndices = [];
                if (Array.isArray(showColVal)) {
                    subIndices = showColVal.flatMap(s => String(s).split(',')).map(s => s.trim());
                } else if (showColVal && String(showColVal).includes(',')) {
                    subIndices = String(showColVal).split(',').map(s => s.trim());
                }

                if (subIndices.length > 0) {
                    const contentEls = Array.from(td.querySelectorAll('p, img, span.badge, .avatar'));
                    if (contentEls.length > 0) {
                        contentEls.forEach((el, elIdx) => {
                            const subIdx = subIndices[elIdx] || subIndices[0];
                            const classSpec = dataClassMap[subIdx] || dataClassMap[String(colIdx)];
                            if (classSpec) {
                                const resolved = resolveConditionalClass(classSpec, el.innerText.trim(), '');
                                if (resolved && !el.className) el.className = resolved;
                            }
                        });
                    }
                } else if (pElements.length > 0) {
                    const classSpec = getMapVal(dataClassMap, td.getAttribute('data-key'), colIdx, colIdx);
                    if (classSpec) {
                        pElements.forEach(p => {
                            const resolved = resolveConditionalClass(classSpec, p.innerText.trim(), '');
                            if (resolved) p.className = resolved;
                        });
                    }
                } else {
                    const classSpec = getMapVal(dataClassMap, td.getAttribute('data-key'), colIdx, colIdx);
                    if (classSpec) {
                        const text = td.innerText.trim();
                        const resolved = resolveConditionalClass(classSpec, text, '');
                        if (resolved) {
                            if (resolved.includes('badge')) {
                                const badge = td.querySelector('.badge');
                                if (badge) {
                                    badge.className = resolved;
                                } else {
                                    td.innerHTML = `<span class="${resolved}">${text}</span>`;
                                }
                            } else {
                                td.className = resolved;
                            }
                        }
                    }
                }
            });
        });
    }

    // 1. Static Sorting & Icons Parity
    allThs.forEach((th, colIdx) => {
        const hasNoSort = th.classList.contains('no-sort') ||
            th.getAttribute('data-sorting') === 'false' ||
            Boolean(th.querySelector('input[type="checkbox"], input[type="radio"]')) ||
            th.classList.contains('static-expand-th') ||
            th.classList.contains('row-select-th');
        const isSortable = !hasNoSort && (
            th.classList.contains('sortable-th') ||
            th.getAttribute('data-sorting') === 'true' ||
            sortingConfig === true ||
            (typeof sortingConfig === 'object' && sortingConfig !== null && (sortingConfig[colIdx] === true || sortingConfig[String(colIdx)] === true))
        );

        if (isSortable) {
            th.classList.add('sortable-th');
            th.style.cursor = 'pointer';

            let sortIcon = th.querySelector('.sort-icon');
            if (!sortIcon) {
                sortIcon = document.createElement('i');
                sortIcon.className = 'bi bi-arrow-down-up ms-2 small opacity-50 sort-icon';
                th.appendChild(sortIcon);
            }

            th.addEventListener('click', () => {
                if (!tbody) return;
                const isAsc = th.getAttribute('data-sort') !== 'asc';
                th.setAttribute('data-sort', isAsc ? 'asc' : 'desc');

                allThs.forEach(otherTh => {
                    const icon = otherTh.querySelector('.sort-icon');
                    if (icon) {
                        if (otherTh === th) {
                            icon.className = isAsc ? 'bi bi-sort-alpha-down ms-2 small fg-primary sort-icon'
                                : 'bi bi-sort-alpha-up ms-2 small fg-primary sort-icon';
                        } else {
                            otherTh.removeAttribute('data-sort');
                            icon.className = 'bi bi-arrow-down-up ms-2 small opacity-50 sort-icon';
                        }
                    }
                });

                const rows = Array.from(tbody.querySelectorAll('tr:not(.expandable-detail-row)'));
                rows.sort((a, b) => {
                    const cellA = a.children[colIdx] ? a.children[colIdx].innerText.trim() : '';
                    const cellB = b.children[colIdx] ? b.children[colIdx].innerText.trim() : '';
                    return compareValues(cellA, cellB, isAsc);
                });

                rows.forEach(r => tbody.appendChild(r));
                if (typeof table._refreshStaticPagination === 'function') {
                    table._refreshStaticPagination();
                }

                table.dispatchEvent(new CustomEvent('adminuiux:table:sort', {
                    bubbles: true,
                    detail: { column: colIdx, direction: isAsc ? 'asc' : 'desc' }
                }));
            });
        }
    });

    // 2. Static Filtering Parity
    const filterAttr = table.getAttribute('data-filter');
    const filterMap = parseConfigMap(filterAttr);
    const filterSearch = table.getAttribute('data-filter-search') || table.getAttribute('data-search-input');
    if (filterSearch) filterMap['*'] = filterSearch;

    if (Object.keys(filterMap).length > 0 && tbody) {
        const applyStaticFilters = () => {
            const rows = tbody.querySelectorAll('tr:not(.expandable-detail-row)');
            rows.forEach(tr => {
                const cells = tr.children;
                const passes = Object.keys(filterMap).every(keySpec => {
                    const selector = filterMap[keySpec];
                    const activeVals = getFilterValuesFromSelector(selector);
                    if (activeVals.length === 0) return true;

                    const colIndices = keySpec === '*'
                        ? Array.from({ length: cells.length }, (_, i) => i)
                        : keySpec.split(',').map(s => parseInt(s.trim(), 10));

                    return colIndices.some(idx => {
                        const cell = cells[idx];
                        const text = cell ? cell.innerText.trim().toLowerCase() : '';
                        return activeVals.some(fv => {
                            const filterVal = (typeof fv === 'object' && fv !== null ? fv.value : String(fv)).trim().toLowerCase();
                            const isExact = typeof fv === 'object' && fv !== null ? Boolean(fv.exact) : false;
                            if (isExact) {
                                if (text === filterVal) return true;
                                const badges = cell ? Array.from(cell.querySelectorAll('.badge, span, div, a')) : [];
                                for (const b of badges) {
                                    if (b.innerText && b.innerText.trim().toLowerCase() === filterVal) return true;
                                }
                                return false;
                            }
                            return text.includes(filterVal);
                        });
                    });
                });

                tr.setAttribute('data-static-filtered', passes ? 'visible' : 'hidden');
                tr.style.display = passes ? '' : 'none';
            });

            if (typeof table._refreshStaticPagination === 'function') {
                table._refreshStaticPagination();
            }
        };

        Object.values(filterMap).forEach(sel => {
            document.querySelectorAll(sel).forEach(el => {
                ['input', 'change', 'keyup'].forEach(evt => el.addEventListener(evt, applyStaticFilters));
            });
        });

        const filterClear = table.getAttribute('data-filter-clear');
        if (filterClear) {
            document.querySelectorAll(filterClear).forEach(btn => {
                btn.addEventListener('click', () => {
                    Object.values(filterMap).forEach(sel => {
                        document.querySelectorAll(sel).forEach(el => {
                            if (el.tagName === 'SELECT') el.selectedIndex = 0;
                            else if (el.type === 'checkbox' || el.type === 'radio') el.checked = false;
                            else el.value = '';
                        });
                    });
                    applyStaticFilters();
                });
            });
        }
    }

    // 3. Static Pagination & Unified Controls Parity
    const pageLength = parseInt(table.getAttribute('data-page-length') || '0', 10);
    const paginationSelector = table.getAttribute('data-pagination');
    const numberRecordsSelector = table.getAttribute('data-number-records');

    if (pageLength > 0 && paginationSelector && tbody) {
        let currentPage = 1;

        const refreshPagination = () => {
            const allRows = Array.from(tbody.querySelectorAll('tr:not(.expandable-detail-row)'));
            const matchingRows = allRows.filter(r => r.getAttribute('data-static-filtered') !== 'hidden');
            const totalMatching = matchingRows.length;
            const totalPages = Math.max(1, Math.ceil(totalMatching / pageLength));

            if (currentPage > totalPages) currentPage = totalPages;

            matchingRows.forEach((row, i) => {
                const start = (currentPage - 1) * pageLength;
                const end = start + pageLength;
                row.style.display = (i >= start && i < end) ? '' : 'none';
            });

            renderPaginationUIComponent({
                containers: paginationSelector,
                currentPage,
                totalPages,
                totalRecords: totalMatching,
                pageSize: pageLength,
                numberRecordsSelector,
                onPageChange: (newPage) => {
                    currentPage = newPage;
                    refreshPagination();
                    table.dispatchEvent(new CustomEvent('adminuiux:table:page', {
                        bubbles: true,
                        detail: { page: currentPage, totalPages, pageSize: pageLength }
                    }));
                }
            });
        };

        table._refreshStaticPagination = refreshPagination;
        refreshPagination();
    }

    // 4. Static Modal & Offcanvas Field Population
    if (tbody) {
        tbody.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-bs-toggle="dialog"], [data-bs-toggle="drawer"], .table-offcanvas-link, .table-modal-link');
            if (!trigger) return;

            const tr = trigger.closest('tr');
            if (!tr) return;

            const rowData = {};
            Array.from(tr.children).forEach((td, idx) => {
                const key = td.getAttribute('data-key') || String(idx);
                rowData[key] = td.innerText.trim();
                const img = td.querySelector('img');
                if (img) rowData.avatar = img.src;
            });

            const targetSelector = trigger.getAttribute('data-bs-target') || trigger.getAttribute('data-target');
            if (targetSelector) {
                const container = document.querySelector(targetSelector);
                if (container) {
                    populateContainerFields(container, rowData);
                }
            }
        });
    }

    // 5. Static Sticky Columns Parity
    const stickyColAttr = table.getAttribute('data-sticky-column') || table.getAttribute('data-sticky-columns');
    if (stickyColAttr && thead && tbody) {
        table.classList.add('sticky-table');
        const stickyConfig = parseIndexListConfig(stickyColAttr);
        if (stickyConfig) {
            const ths = Array.from(thead.querySelectorAll('tr:first-child > th'));
            const rows = Array.from(tbody.querySelectorAll('tr:not(.expandable-detail-row)'));
            const isStickyIdx = (idx) => {
                if (stickyConfig === true) return idx === 0;
                if (Array.isArray(stickyConfig)) return stickyConfig.includes(idx);
                if (typeof stickyConfig === 'object') return stickyConfig[idx] !== undefined;
                return false;
            };
            const validIndices = ths.map((_, i) => isStickyIdx(i) ? i : -1).filter(i => i >= 0);
            const hasCheckboxRowSelect = Boolean(
                table.getAttribute('data-row-select') === 'multiple' ||
                table.getAttribute('data-row-selection') === 'multiple' ||
                table.getAttribute('data-row-select') === 'checkbox' ||
                ths[0]?.querySelector('input[type="checkbox"]') ||
                rows[0]?.children[0]?.querySelector('input[type="checkbox"]')
            );
            const isCheckboxSticky = validIndices.length > 0 && hasCheckboxRowSelect;
            const checkSticky = (idx) => isStickyIdx(idx) || (idx === 0 && isCheckboxSticky);

            const allStickyIndices = ths.map((_, i) => checkSticky(i) ? i : -1).filter(i => i >= 0);
            const maxIdx = allStickyIndices.length > 0 ? Math.max(...allStickyIndices) : -1;

            let currentLeft = 0;
            ths.forEach((th, idx) => {
                if (checkSticky(idx)) {
                    th.classList.add('sticky-col');
                    if (idx === maxIdx) th.classList.add('sticky-col-last');
                    th.style.left = `${currentLeft}px`;
                    rows.forEach(r => {
                        const cell = r.children[idx];
                        if (cell) {
                            cell.classList.add('sticky-col');
                            if (idx === maxIdx) cell.classList.add('sticky-col-last');
                            cell.style.left = `${currentLeft}px`;
                        }
                    });
                    currentLeft += th.offsetWidth;
                }
            });
        }
    }

    // 5. Static Responsive Columns Parity
    const respColAttr = table.getAttribute('data-responsive-column') || table.getAttribute('data-responsive-columns') || table.getAttribute('data-responsive');
    const respColMap = parseConfigMap(respColAttr);

    allThs.forEach((th, idx) => {
        const bp = th.getAttribute('data-responsive-column') || th.getAttribute('data-responsive') || th.getAttribute('data-breakpoint');
        if (bp) {
            const hasCheckboxCol = allThs[0] && (allThs[0].querySelector('input[type="checkbox"], input[type="radio"]') || allThs[0].classList.contains('row-select-th'));
            const dataIdx = hasCheckboxCol ? idx - 1 : idx;
            if (dataIdx >= 0 && respColMap[String(dataIdx)] === undefined) {
                respColMap[String(dataIdx)] = bp.trim();
            }
        }
    });

    if (Object.keys(respColMap).length > 0 && thead && tbody) {
        const hasCheckboxCol = allThs[0] && (allThs[0].querySelector('input[type="checkbox"], input[type="radio"]') || allThs[0].classList.contains('row-select-th'));
        const colOffset = hasCheckboxCol ? 1 : 0;

        const applyStaticResponsiveColumns = () => {
            const width = typeof window !== 'undefined' ? window.innerWidth : 1920;
            const rows = Array.from(tbody.querySelectorAll('tr:not(.expandable-detail-row)'));
            const hiddenDataIndices = [];

            Object.keys(respColMap).forEach(key => {
                const num = parseInt(key, 10);
                if (!isNaN(num)) {
                    const bp = respColMap[key];
                    if (!isBreakpointVisible(bp, width)) {
                        hiddenDataIndices.push(num);
                    }
                }
            });

            const isExpandActive = hiddenDataIndices.length > 0;

            let expandTh = thead.querySelector('th.static-expand-th');
            if (isExpandActive) {
                if (!expandTh) {
                    expandTh = document.createElement('th');
                    expandTh.className = 'static-expand-th ps-6 text-center';
                    expandTh.style.width = '44px';
                    const firstTr = thead.querySelector('tr');
                    if (firstTr) {
                        if (hasCheckboxCol && firstTr.children.length > 1) {
                            firstTr.insertBefore(expandTh, firstTr.children[1]);
                        } else {
                            firstTr.insertBefore(expandTh, firstTr.firstElementChild);
                        }
                    }
                }
                expandTh.style.display = '';
            } else if (expandTh) {
                expandTh.style.display = 'none';
            }

            allThs.forEach((th, thIdx) => {
                if (th === expandTh) return;
                const dataIdx = thIdx - colOffset;
                if (dataIdx >= 0 && respColMap[String(dataIdx)] !== undefined) {
                    const isHidden = hiddenDataIndices.includes(dataIdx);
                    th.style.display = isHidden ? 'none' : '';
                }
            });

            rows.forEach((tr, rowIdx) => {
                let expandTd = tr.querySelector('td.static-expand-td');
                const rowId = tr.getAttribute('data-row-id') || `static-row-${rowIdx}`;
                tr.setAttribute('data-row-id', rowId);

                if (isExpandActive) {
                    if (!expandTd) {
                        expandTd = document.createElement('td');
                        expandTd.className = 'static-expand-td ps-6 text-center';
                        expandTd.style.width = '44px';
                        expandTd.innerHTML = `
                            <button type="button" class="btn-sm btn-icon btn-link theme-primary fg-secondary p-0 table-row-expand-btn" data-row-id="${rowId}" aria-label="Toggle details">
                                <i class="bi bi-chevron-right"></i>
                            </button>
                        `;
                        if (hasCheckboxCol && tr.children.length > 1) {
                            tr.insertBefore(expandTd, tr.children[1]);
                        } else {
                            tr.insertBefore(expandTd, tr.firstElementChild);
                        }

                        expandTd.querySelector('.table-row-expand-btn').addEventListener('click', (e) => {
                            e.stopPropagation();
                            const btn = e.currentTarget;
                            const icon = btn.querySelector('i');
                            let detailRow = tbody.querySelector(`tr.expandable-detail-row[data-parent-row-id="${rowId}"]`);
                            if (detailRow) {
                                detailRow.remove();
                                btn.classList.remove('active', 'fg-primary');
                                if (icon) icon.className = 'bi bi-chevron-right';
                            } else {
                                btn.classList.add('active', 'fg-primary');
                                if (icon) icon.className = 'bi bi-chevron-down';
                                const visibleCells = Array.from(tr.children).filter(c => c.style.display !== 'none');
                                let detailsHtml = '<div class="row g-5">';
                                hiddenDataIndices.forEach(idx => {
                                    const headerTh = allThs[idx + colOffset];
                                    const label = headerTh ? headerTh.innerText.replace(/[\r\n]+/g, ' ').trim() : `Column ${idx}`;
                                    const cell = (dataCells && dataCells[idx + colOffset]) ? dataCells[idx + colOffset] : tr.children[hasCheckboxCol ? idx + 2 : idx + 1];
                                    const cellHtml = cell ? cell.innerHTML : '-';
                                    const plainText = cell ? cell.innerText.trim() : '';
                                    detailsHtml += `
                                        <div class="col-12 sm:col-6 md:col-4 lg:col-3">
                                            <div class="fg-secondary small mb-2">${label}</div>
                                            <div class="fw-medium small text-truncate" title="${plainText}">${cellHtml}</div>
                                        </div>
                                    `;
                                });
                                detailsHtml += '</div>';
                                const newTr = document.createElement('tr');
                                newTr.className = 'expandable-detail-row';
                                newTr.setAttribute('data-parent-row-id', rowId);
                                newTr.innerHTML = `<td colspan="${visibleCells.length}" class="p-4">${detailsHtml}</td>`;
                                tr.after(newTr);
                            }
                        });
                    }
                    expandTd.style.display = '';
                } else if (expandTd) {
                    expandTd.style.display = 'none';
                    const detailRow = tbody.querySelector(`tr.expandable-detail-row[data-parent-row-id="${rowId}"]`);
                    if (detailRow) detailRow.remove();
                }

                const dataCells = Array.from(tr.children).filter(c => c !== expandTd);
                dataCells.forEach((td, cellIdx) => {
                    const dataIdx = cellIdx - colOffset;
                    if (dataIdx >= 0 && respColMap[String(dataIdx)] !== undefined) {
                        const isHidden = hiddenDataIndices.includes(dataIdx);
                        td.style.display = isHidden ? 'none' : '';
                    }
                });
            });
        };

        applyStaticResponsiveColumns();
        window.addEventListener('resize', applyStaticResponsiveColumns);
    }

    // 6. Static Row Selection & Toolbar Parity
    const selectAllCheck = thead ? thead.querySelector('.table-select-all-check, input[type="checkbox"]') : null;
    const onRowSelectSelector = table.getAttribute('data-on-row-select');
    const onRowSelectCheckedSelector = table.getAttribute('data-on-row-select-checked');

    if (thead && tbody) {
        const updateSelectionCount = () => {
            const checkedBoxes = tbody.querySelectorAll('tr:not(.expandable-detail-row) input[type="checkbox"]:checked');
            const count = checkedBoxes.length;
            if (onRowSelectCheckedSelector) {
                const el = document.querySelector(onRowSelectCheckedSelector);
                if (el) el.textContent = String(count);
            }
            if (onRowSelectSelector) {
                const toolbar = document.querySelector(onRowSelectSelector);
                if (toolbar) {
                    if (count > 0) toolbar.classList.remove('d-none');
                    else toolbar.classList.add('d-none');
                }
            }
        };

        if (selectAllCheck) {
            selectAllCheck.addEventListener('change', (e) => {
                const isChecked = e.target.checked;
                tbody.querySelectorAll('tr:not(.expandable-detail-row) input[type="checkbox"]').forEach(cb => {
                    cb.checked = isChecked;
                });
                updateSelectionCount();
            });
        }

        tbody.addEventListener('change', (e) => {
            if (e.target && e.target.matches('input[type="checkbox"]')) {
                updateSelectionCount();
            }
        });
    }
}

function initDataTable(target, configOptions = {}) {
    const table = typeof target === 'string' ? document.querySelector(target) : target;
    if (!table) return null;
    return new AdminUIUXTable(table, configOptions);
}


// =========================================================================
// 4. Matrix / Pivot Table Engine
// =========================================================================

class AdminUIUXMatrixTable {
    constructor(element, config = {}) {
        injectTableStyles();
        this.element = typeof element === 'string' ? document.querySelector(element) : element;
        if (!this.element) return;

        if (this.element._adminuiuxMatrixTable) {
            return this.element._adminuiuxMatrixTable;
        }

        this.config = Object.assign({}, MATRIX_DEFAULTS, config, this._parseDataAttributes());
        this.element._adminuiuxMatrixTable = this;
        this.init();
    }

    _parseDataAttributes() {
        const getAttr = (a) => this.element.getAttribute(a);
        return {
            calculateTotals: getAttr('data-calculate-totals') !== 'false',
            keepSubtotalVisible: getAttr('data-keep-subtotal-visible') !== 'false',
            collapseBtnSelector: getAttr('data-collapse-btn'),
            searchInputSelector: getAttr('data-filter-search') || getAttr('data-search-input'),
            stickyHeader: getAttr('data-sticky-header') === 'true' || getAttr('data-sticky-header') === '' || this.element.classList.contains('sticky-table')
        };
    }

    init() {
        if (this.config.stickyHeader || this.element.hasAttribute('data-sticky-column')) {
            this.element.classList.add('sticky-table');
        }
        const thead = this.element.querySelector('thead');
        if (thead && this.config.stickyHeader) {
            thead.classList.add('table-light', 'sticky-top');
        }
        if (this.config.calculateTotals) this.calculate();
        this._bindEvents();
    }

    calculate() {
        const headerRows = this.element.querySelectorAll(`tbody ${this.config.groupHeaderSelector}`);
        const grandTotalRow = this.element.querySelector('tfoot tr');
        const grandTotals = {};

        headerRows.forEach(headerRow => {
            const groupId = headerRow.getAttribute('data-group');
            if (!groupId) return;

            const groupRows = Array.from(this.element.querySelectorAll(`tbody tr[data-group-parent="${groupId}"]`));
            const itemRows = groupRows.filter(r => !r.classList.contains('group-subtotal-row') && !r.textContent.toLowerCase().includes('subtotal'));
            const subtotalRow = groupRows.find(r => r.classList.contains('group-subtotal-row') || r.textContent.toLowerCase().includes('subtotal'));

            if (!subtotalRow || itemRows.length === 0) return;

            const groupSums = {};
            itemRows.forEach(row => {
                Array.from(row.children).forEach((cell, colIdx) => {
                    const val = parseFloat(cell.innerText.replace(/[^0-9.-]+/g, ''));
                    if (!isNaN(val)) {
                        groupSums[colIdx] = (groupSums[colIdx] || 0) + val;
                        grandTotals[colIdx] = (grandTotals[colIdx] || 0) + val;
                    }
                });
            });

            Array.from(subtotalRow.children).forEach((cell, colIdx) => {
                if (groupSums[colIdx] !== undefined) {
                    const isCurrency = cell.innerText.includes('$');
                    cell.innerText = (isCurrency ? '$' : '') + groupSums[colIdx].toLocaleString();
                }
            });
        });

        if (grandTotalRow) {
            Array.from(grandTotalRow.children).forEach((cell, colIdx) => {
                if (grandTotals[colIdx] !== undefined) {
                    const isCurrency = cell.innerText.includes('$');
                    cell.innerText = (isCurrency ? '$' : '') + grandTotals[colIdx].toLocaleString();
                }
            });
        }
    }

    _bindEvents() {
        this.element.addEventListener('click', (e) => {
            const headerRow = e.target.closest(this.config.groupHeaderSelector);
            if (headerRow && this.element.contains(headerRow)) {
                const groupId = headerRow.getAttribute('data-group');
                if (groupId) {
                    this.toggleGroup(groupId);
                }
            }
        });

        if (this.config.collapseBtnSelector) {
            document.querySelectorAll(this.config.collapseBtnSelector).forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const isCurrentlyCollapsed = btn.getAttribute('data-collapsed') === 'true';
                    if (isCurrentlyCollapsed) {
                        this.expandAll();
                        btn.setAttribute('data-collapsed', 'false');
                        btn.innerHTML = '<i class="bi bi-arrows-collapse me-1"></i>Collapse Groups';
                    } else {
                        this.collapseAll();
                        btn.setAttribute('data-collapsed', 'true');
                        btn.innerHTML = '<i class="bi bi-arrows-expand me-1"></i>Expand Groups';
                    }
                });
            });
        }

        if (this.config.searchInputSelector) {
            document.querySelectorAll(this.config.searchInputSelector).forEach(input => {
                input.addEventListener('input', () => this.search(input.value));
            });
        }
    }

    toggleGroup(groupId) {
        const headerRow = this.element.querySelector(`tbody tr[data-group="${groupId}"]`);
        if (!headerRow) return;

        const isCollapsed = headerRow.classList.toggle('collapsed');
        const icon = headerRow.querySelector('.group-toggle-icon, .bi-chevron-down, .bi-chevron-right');
        if (icon) {
            icon.classList.toggle('bi-chevron-down', !isCollapsed);
            icon.classList.toggle('bi-chevron-right', isCollapsed);
        }

        const childRows = this.element.querySelectorAll(`tbody tr[data-group-parent="${groupId}"]`);
        childRows.forEach(r => {
            const isSubtotal = r.classList.contains('group-subtotal-row') || r.textContent.toLowerCase().includes('subtotal');
            if (isSubtotal && this.config.keepSubtotalVisible) {
                r.style.display = '';
            } else {
                r.style.display = isCollapsed ? 'none' : '';
            }
        });
    }

    collapseAll() {
        const headerRows = this.element.querySelectorAll(`tbody ${this.config.groupHeaderSelector}`);
        headerRows.forEach(headerRow => {
            const groupId = headerRow.getAttribute('data-group');
            if (!groupId) return;

            headerRow.classList.add('collapsed');
            const icon = headerRow.querySelector('.group-toggle-icon, .bi-chevron-down, .bi-chevron-right');
            if (icon) {
                icon.classList.remove('bi-chevron-down');
                icon.classList.add('bi-chevron-right');
            }

            const childRows = this.element.querySelectorAll(`tbody tr[data-group-parent="${groupId}"]`);
            childRows.forEach(r => {
                const isSubtotal = r.classList.contains('group-subtotal-row') || r.textContent.toLowerCase().includes('subtotal');
                if (isSubtotal && this.config.keepSubtotalVisible) {
                    r.style.display = '';
                } else {
                    r.style.display = 'none';
                }
            });
        });
    }

    expandAll() {
        const headerRows = this.element.querySelectorAll(`tbody ${this.config.groupHeaderSelector}`);
        headerRows.forEach(headerRow => {
            const groupId = headerRow.getAttribute('data-group');
            if (!groupId) return;

            headerRow.classList.remove('collapsed');
            const icon = headerRow.querySelector('.group-toggle-icon, .bi-chevron-down, .bi-chevron-right');
            if (icon) {
                icon.classList.add('bi-chevron-down');
                icon.classList.remove('bi-chevron-right');
            }

            const childRows = this.element.querySelectorAll(`tbody tr[data-group-parent="${groupId}"]`);
            childRows.forEach(r => {
                r.style.display = '';
            });
        });
    }

    search(query) {
        const term = (query || '').toLowerCase().trim();
        const rows = this.element.querySelectorAll('tbody tr');
        rows.forEach(r => {
            if (!term) r.style.display = '';
            else r.style.display = r.textContent.toLowerCase().includes(term) ? '' : 'none';
        });
    }

    static getInstance(element) {
        const el = typeof element === 'string' ? document.querySelector(element) : element;
        return el ? el._adminuiuxMatrixTable || null : null;
    }

    static init(target = 'table.matrix-table, table[data-matrix-table]', options = {}) {
        const elements = typeof target === 'string' ? document.querySelectorAll(target) : [target];
        const instances = [];
        elements.forEach(el => {
            if (el) instances.push(new AdminUIUXMatrixTable(el, options));
        });
        return instances;
    }
}


// =========================================================================
// 5. Hierarchical Tree Table Engine
// =========================================================================

class AdminUIUXTreeTable {
    constructor(element, config = {}) {
        injectTableStyles();
        this.element = typeof element === 'string' ? document.querySelector(element) : element;
        if (!this.element) return;

        if (this.element._adminuiuxTreeTable) {
            return this.element._adminuiuxTreeTable;
        }

        this.config = Object.assign({}, TREE_DEFAULTS, config, this._parseDataAttributes());
        this.element._adminuiuxTreeTable = this;
        this.data = [];
        this.init();
    }

    _parseDataAttributes() {
        const getAttr = (a) => this.element.getAttribute(a);
        return {
            jsonSource: getAttr('data-json-source') || getAttr('data-source'),
            arraySource: getAttr('data-array-source') || getAttr('data-array'),
            columnName: getAttr('data-column-name') || getAttr('data-column-names'),
            showColumn: getAttr('data-show-column'),
            dataClass: getAttr('data-class') || getAttr('data-classes'),
            dataPrefix: getAttr('data-prefix'),
            dataSuffix: getAttr('data-suffix'),
            stickyHeader: getAttr('data-sticky-header') === 'true' || getAttr('data-sticky-header') === '' || this.element.classList.contains('sticky-table'),
            initiallyCollapsed: getAttr('data-initially-collapsed') === 'true',
            collapseBtnSelector: getAttr('data-collapse-btn'),
            searchInputSelector: getAttr('data-filter-search') || getAttr('data-search-input'),
            nodeKey: getAttr('data-node-key') || 'id',
            parentKey: getAttr('data-parent-key') || 'parent',
            labelKey: getAttr('data-label-key') || 'name'
        };
    }

    init() {
        if (this.config.stickyHeader || this.element.hasAttribute('data-sticky-column')) {
            this.element.classList.add('sticky-table');
        }
        if (this.config.jsonSource) {
            this.loadData();
        } else {
            this._renderStaticHead();
            this._markHasChildNodes();
            this._bindEvents();
            if (this.config.initiallyCollapsed) {
                this.collapseAll();
            }
        }
    }

    _markHasChildNodes() {
        const rows = this.element.querySelectorAll('tbody tr[data-node-id]');
        rows.forEach(r => {
            const nodeId = r.getAttribute('data-node-id');
            if (nodeId) {
                const hasChild = !!this.element.querySelector(`tbody tr[data-node-parent="${nodeId}"]`);
                r.classList.toggle('tree-node-haschild', hasChild);
            }
        });
    }

    async loadData() {
        try {
            const res = await fetch(this.config.jsonSource);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            let raw = json;
            if (this.config.arraySource && json[this.config.arraySource]) {
                raw = json[this.config.arraySource];
            } else if (!Array.isArray(json)) {
                const firstArr = Object.values(json).find(v => Array.isArray(v));
                if (firstArr) raw = firstArr;
            }
            this.data = Array.isArray(raw) ? raw : [];
            this.render();
        } catch (err) {
            console.error('[AdminUIUXTreeTable] Failed to load JSON:', err);
        }
    }

    render() {
        this._renderHead();
        this._renderBody();
        this._markHasChildNodes();
        this._bindEvents();
        if (this.config.initiallyCollapsed) {
            this.collapseAll();
        }
    }

    _renderStaticHead() {
        const thead = this.element.querySelector('thead');
        if (thead && this.config.stickyHeader) {
            thead.classList.add('table-light', 'sticky-top');
        }
    }

    _renderHead() {
        let thead = this.element.querySelector('thead');
        if (!thead) {
            thead = document.createElement('thead');
            thead.className = 'table-light';
            this.element.insertBefore(thead, this.element.firstElementChild);
        }
        if (this.config.stickyHeader) {
            thead.classList.add('sticky-top');
        }

        const colNames = this.config.columnName ? this.config.columnName.split(',').map(s => s.trim()) : [];
        const showColMap = parseConfigMap(this.config.showColumn);
        const cols = colNames.length > 0 ? colNames : Object.keys(showColMap);

        if (cols.length > 0) {
            let html = '<tr>';
            cols.forEach((col, idx) => {
                const extraClass = idx === 0 ? 'ps-6 lg:ps-8' : '';
                html += `<th class="${extraClass}">${col}</th>`;
            });
            html += '</tr>';
            thead.innerHTML = html;
        }
    }

    _renderBody() {
        let tbody = this.element.querySelector('tbody');
        if (!tbody) {
            tbody = document.createElement('tbody');
            this.element.appendChild(tbody);
        }

        if (!this.data || this.data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="10" class="text-center fg-secondary py-8">No records found</td></tr>';
            return;
        }

        const parentKey = this.config.parentKey;
        const nodeKey = this.config.nodeKey;
        const showColMap = parseConfigMap(this.config.showColumn);
        const dataClassMap = parseConfigMap(this.config.dataClass);
        const prefixMap = parseConfigMap(this.config.dataPrefix);
        const suffixMap = parseConfigMap(this.config.dataSuffix);

        const keys = Object.keys(showColMap).length > 0
            ? Object.values(showColMap)
            : Object.keys(this.data[0] || {}).filter(k => k !== nodeKey && k !== parentKey);

        // Build parent-child hierarchy map
        const childrenMap = new Map();
        const rootItems = [];
        const allNodeIds = new Set(this.data.map(d => String(d[nodeKey])));

        this.data.forEach(item => {
            const parentId = item[parentKey] !== undefined && item[parentKey] !== null && item[parentKey] !== '' ? String(item[parentKey]) : null;
            if (!parentId || !allNodeIds.has(parentId)) {
                rootItems.push(item);
            } else {
                if (!childrenMap.has(parentId)) childrenMap.set(parentId, []);
                childrenMap.get(parentId).push(item);
            }
        });

        // Flatten tree in DFS order
        const flattened = [];
        const traverse = (node, depth) => {
            const id = String(node[nodeKey]);
            const children = childrenMap.get(id) || [];
            flattened.push({ node, depth, hasChildren: children.length > 0 });
            children.forEach(child => traverse(child, depth + 1));
        };

        rootItems.forEach(root => traverse(root, 0));

        let tbodyHtml = '';
        flattened.forEach(({ node, depth, hasChildren }) => {
            const id = String(node[nodeKey]);
            const parentId = node[parentKey] ? String(node[parentKey]) : '';
            const hasChildClass = hasChildren ? ' tree-node-haschild' : '';

            tbodyHtml += `<tr data-node-id="${id}" data-node-parent="${parentId}" class="${hasChildClass}">`;

            keys.forEach((key, colIdx) => {
                const rawVal = node[key] !== undefined ? node[key] : '';
                const colClassSpec = getMapVal(dataClassMap, key, -1, colIdx);
                let cellClass = '';
                if (colClassSpec) {
                    cellClass = resolveConditionalClass(colClassSpec, rawVal, node);
                }

                const prefix = getMapVal(prefixMap, key, -1, colIdx) || '';
                const suffix = getMapVal(suffixMap, key, -1, colIdx) || '';

                if (colIdx === 0) {
                    const indentPx = depth * 22;
                    let toggleHtml = '';
                    let iconHtml = '';

                    if (hasChildren) {
                        toggleHtml = `<button type="button" class="btn-sm btn-icon btn-link theme-primary text-decoration-none fg-body p-0 me-4 tree-toggle-btn" aria-label="Toggle ${rawVal}"><i class="bi bi-chevron-down tree-toggle-icon"></i></button>`;
                        iconHtml = `<i class="bi bi-folder2-open fg-warning me-4"></i>`;
                    } else {
                        toggleHtml = `<span class="d-inline-block" style="width: 20px;"></span>`;
                        const isFolder = node.type === 'Folder' || node.type === 'Directory';
                        const fileIcon = isFolder ? 'bi-folder fg-warning' : (node.department ? 'bi-person-circle fg-secondary' : 'bi-file-earmark-text fg-secondary');
                        iconHtml = `<i class="bi ${fileIcon} me-4"></i>`;
                    }

                    const textContent = cellClass ? `<span class="${cellClass}">${prefix}${rawVal}${suffix}</span>` : `${prefix}${rawVal}${suffix}`;
                    tbodyHtml += `<td class="ps-6 lg:ps-8"><div class="d-flex align-items-center" style="padding-left: ${indentPx}px">${toggleHtml}${iconHtml}<span>${textContent}</span></div></td>`;
                } else {
                    const formatted = cellClass ? `<span class="${cellClass}">${prefix}${rawVal}${suffix}</span>` : `${prefix}${rawVal}${suffix}`;
                    tbodyHtml += `<td>${formatted}</td>`;
                }
            });

            tbodyHtml += '</tr>';
        });

        tbody.innerHTML = tbodyHtml;
    }

    _bindEvents() {
        this.element.addEventListener('click', (e) => {
            const toggleBtn = e.target.closest('.tree-toggle-btn, [data-tree-toggle], tr[data-node-id]');
            if (!toggleBtn) return;
            const tr = toggleBtn.closest('tr[data-node-id]');
            if (tr) {
                const nodeId = tr.getAttribute('data-node-id');
                this.toggleNode(nodeId);
            }
        });

        if (this.config.collapseBtnSelector) {
            document.querySelectorAll(this.config.collapseBtnSelector).forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const isCurrentlyCollapsed = btn.getAttribute('data-collapsed') === 'true';
                    if (isCurrentlyCollapsed) {
                        this.expandAll();
                        btn.setAttribute('data-collapsed', 'false');
                        btn.innerHTML = '<i class="bi bi-arrows-collapse me-1"></i>Collapse All';
                    } else {
                        this.collapseAll();
                        btn.setAttribute('data-collapsed', 'true');
                        btn.innerHTML = '<i class="bi bi-arrows-expand me-1"></i>Expand All';
                    }
                });
            });
        }

        if (this.config.searchInputSelector) {
            document.querySelectorAll(this.config.searchInputSelector).forEach(input => {
                input.addEventListener('input', () => this.search(input.value));
            });
        }
    }

    _updateNodeVisualState(row, isCollapsed) {
        if (!row) return;
        row.classList.toggle('collapsed', isCollapsed);
        const icon = row.querySelector('.tree-toggle-icon, .tree-toggle-btn i');
        if (icon) {
            icon.classList.toggle('bi-chevron-down', !isCollapsed);
            icon.classList.toggle('bi-chevron-right', isCollapsed);
        }
        const folderIcon = row.querySelector('.bi-folder2-open, .bi-folder');
        if (folderIcon) {
            folderIcon.classList.toggle('bi-folder', isCollapsed);
            folderIcon.classList.toggle('bi-folder2-open', !isCollapsed);
        }
    }

    toggleNode(nodeId) {
        const parentRow = this.element.querySelector(`tr[data-node-id="${nodeId}"]`);
        if (!parentRow) return;

        const isCollapsed = !parentRow.classList.contains('collapsed');
        this._updateNodeVisualState(parentRow, isCollapsed);

        if (isCollapsed) {
            this._hideDescendants(nodeId);
        } else {
            this._showChildren(nodeId);
        }
    }

    _hideDescendants(nodeId) {
        const children = this.element.querySelectorAll(`tr[data-node-parent="${nodeId}"]`);
        children.forEach(child => {
            child.style.display = 'none';
            this._updateNodeVisualState(child, true);
            const childId = child.getAttribute('data-node-id');
            if (childId) this._hideDescendants(childId);
        });
    }

    _showChildren(nodeId) {
        const children = this.element.querySelectorAll(`tr[data-node-parent="${nodeId}"]`);
        children.forEach(child => {
            child.style.display = '';
            const childId = child.getAttribute('data-node-id');
            if (childId && !child.classList.contains('collapsed')) {
                this._showChildren(childId);
            }
        });
    }

    collapseAll() {
        const rows = this.element.querySelectorAll('tbody tr[data-node-id]');
        rows.forEach(r => {
            r.classList.add('collapsed');
            const icon = r.querySelector('.tree-toggle-icon, .tree-toggle-btn i');
            if (icon) {
                icon.classList.remove('bi-chevron-down');
                icon.classList.add('bi-chevron-right');
            }
            const folderIcon = r.querySelector('.bi-folder2-open, .bi-folder');
            if (folderIcon) {
                folderIcon.classList.remove('bi-folder2-open');
                folderIcon.classList.add('bi-folder');
            }
            if (r.getAttribute('data-node-parent')) {
                r.style.display = 'none';
            }
        });
    }

    expandAll() {
        const rows = this.element.querySelectorAll('tbody tr');
        rows.forEach(r => {
            r.style.display = '';
            r.classList.remove('collapsed');
            const icon = r.querySelector('.tree-toggle-icon, .tree-toggle-btn i');
            if (icon) {
                icon.classList.add('bi-chevron-down');
                icon.classList.remove('bi-chevron-right');
            }
            const folderIcon = r.querySelector('.bi-folder2-open, .bi-folder');
            if (folderIcon) {
                folderIcon.classList.add('bi-folder2-open');
                folderIcon.classList.remove('bi-folder');
            }
        });
    }

    search(query) {
        const term = (query || '').toLowerCase().trim();
        if (!term) {
            const collapseBtn = this.config.collapseBtnSelector ? document.querySelector(this.config.collapseBtnSelector) : null;
            const isCollapsed = collapseBtn && collapseBtn.getAttribute('data-collapsed') === 'true';
            if (isCollapsed) this.collapseAll();
            else this.expandAll();
            return;
        }

        const allRows = Array.from(this.element.querySelectorAll('tbody tr'));
        const matchedIds = new Set();

        allRows.forEach(r => {
            const matches = r.textContent.toLowerCase().includes(term);
            if (matches) {
                let curr = r;
                while (curr) {
                    const id = curr.getAttribute('data-node-id');
                    if (id) matchedIds.add(id);
                    const pId = curr.getAttribute('data-node-parent');
                    curr = pId ? this.element.querySelector(`tr[data-node-id="${pId}"]`) : null;
                }
            }
        });

        allRows.forEach(r => {
            const id = r.getAttribute('data-node-id');
            const isVisible = matchedIds.has(id);
            r.style.display = isVisible ? '' : 'none';
            if (isVisible) {
                r.classList.remove('collapsed');
                const icon = r.querySelector('.tree-toggle-icon');
                if (icon) {
                    icon.classList.add('bi-chevron-down');
                    icon.classList.remove('bi-chevron-right');
                }
            }
        });
    }

    static getInstance(element) {
        const el = typeof element === 'string' ? document.querySelector(element) : element;
        return el ? el._adminuiuxTreeTable || null : null;
    }

    static init(target = 'table.tree-table, table[data-tree-table]', options = {}) {
        const elements = typeof target === 'string' ? document.querySelectorAll(target) : [target];
        const instances = [];
        elements.forEach(el => {
            if (el) instances.push(new AdminUIUXTreeTable(el, options));
        });
        return instances;
    }
}


// =========================================================================
// 6. Global Initialization & Export
// =========================================================================

if (typeof window !== 'undefined') {
    window.AdminUIUXTable = AdminUIUXTable;
    window.AdminUIUXMatrixTable = AdminUIUXMatrixTable;
    window.AdminUIUXTreeTable = AdminUIUXTreeTable;
    window.initDataTable = initDataTable;
    window.setupStaticHTMLTable = setupStaticHTMLTable;
    window.injectTableStyles = injectTableStyles;
    window.BREAKPOINT_WIDTHS = BREAKPOINT_WIDTHS;
    window.isBreakpointVisible = isBreakpointVisible;

    const autoInitAll = () => {
        injectTableStyles();
        AdminUIUXTreeTable.init();
        AdminUIUXMatrixTable.init();
        AdminUIUXTable.init();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', autoInitAll);
    } else {
        autoInitAll();
    }
}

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
