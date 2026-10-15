# @goadminuiux/table

> Advanced, zero-dependency declarative dynamic JSON, static HTML, matrix, pivot summary, and hierarchical tree table management engine with sorting, pagination, search, sticky headers, inline editing, and infinite scrolling.

[![npm version](https://img.shields.io/npm/v/@goadminuiux/table.svg?style=flat-square)](https://www.npmjs.com/package/@goadminuiux/table)
[![Socket Badge](https://badge.socket.dev/npm/package/@goadminuiux/table/1.0.0)](https://badge.socket.dev/npm/package/@goadminuiux/table/1.0.0)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

🔗 **Live Demo & Interactive Preview:** [https://adminuiux.com/plugin-preview/dynamic-table-engine-plugin-preview.html](https://adminuiux.com/plugin-preview/dynamic-table-engine-plugin-preview.html)

---

## ✨ Features

- ⚡ **Zero Dependencies**: Pure vanilla JavaScript and native DOM APIs.
- 📋 **Multiple Table Architectures**:
  - **Dynamic JSON Table**: Load remote JSON endpoints or client JavaScript arrays with automated headers, cells, and types.
  - **Static HTML Table**: Turn any standard HTML `<table>` into an interactive data grid with sorting, pagination, and search.
  - **Matrix Table**: Cross-tabulation matrices with collapsible row groupings and automatic subtotal/grand total calculations.
  - **Tree Table**: Multi-level hierarchical collapsible rows with recursive child expansion.
- 🔍 **Filtering & Search**: Global text search input and column-level filters with instant highlights.
- 🔀 **Multi-Type Sorting**: Natural collation supporting numeric, currency ($/€/£), date (ISO, timestamps), and alphabetical strings.
- 📄 **Smart Pagination**: Windowed pagination with smart ellipsis, circular avatar buttons, and record count indicators.
- ✏️ **Inline Cell Editing**: Interactive live editing supporting text inputs, select dropdowns, date pickers, and file uploads.
- 📌 **Sticky Elements**: Freeze header rows (`sticky-table`) and lock leading/trailing columns (`sticky-column`).
- 🔄 **Infinite Scroll**: Automated continuous scroll with customizable loading and end-of-list placeholders.
- 🌐 **Server-Side Mode**: Offload pagination, search, and sorting to backend REST APIs.

---

## 📦 Installation

### NPM
```bash
npm install @goadminuiux/table
```

### CDN
```html
<!-- jsDelivr -->
<script src="https://cdn.jsdelivr.net/npm/@goadminuiux/table/dist/table.min.js"></script>

<!-- unpkg -->
<script src="https://unpkg.com/@goadminuiux/table/dist/table.min.js"></script>
```

---

## 🚀 Quick Start

### 1. Declarative Dynamic JSON Table
```html
<table class="table" 
       data-adminuiux-table 
       data-source="../../assets/data/data.json"
       data-page-length="10"
       data-sorting="true"
       data-pagination="#table-pagination"
       data-number-records="#table-records"
       data-filter-search="#table-search">
</table>

<div id="table-records"></div>
<div id="table-pagination"></div>

<script src="../../assets/js/plugins-custom/table/dist/table.min.js"></script>
```

### 2. Programmatic JavaScript Initialization
```javascript
import { AdminUIUXTable } from '@goadminuiux/table';

const table = new AdminUIUXTable('#my-table', {
    jsonSource: '/api/users',
    pageLength: 25,
    sorting: true,
    calculateTotals: true,
    editable: {
        status: 'select:(Active, Inactive, Pending)',
        salary: 'text'
    }
});
```

### 3. Hierarchical Tree Table
```html
<table class="table tree-table" data-tree-table data-source="/api/categories"></table>

<script>
    import { AdminUIUXTreeTable } from '@goadminuiux/table';
    AdminUIUXTreeTable.init();
</script>
```

---

## ⚙️ Configuration Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `jsonSource` | `String` | `null` | URL or path to remote JSON dataset. |
| `data` | `Array` | `null` | In-memory JavaScript array of row objects. |
| `pageLength` | `Number` | `10` | Number of rows displayed per page. |
| `sorting` | `Boolean \| Array` | `null` | Enable sorting globally or on specific column indices. |
| `filterSearch` | `String` | `null` | Selector for global search input element. |
| `pagination` | `String` | `null` | Selector for pagination container element. |
| `numberRecords` | `String` | `null` | Selector for "Showing X to Y of Z" text element. |
| `stickyHeader` | `Boolean` | `false` | Fixes table header to the top during page scroll. |
| `infiniteScroll` | `Boolean` | `false` | Appends rows on scroll rather than paginating. |
| `editable` | `Object` | `null` | Configuration for inline editable columns and input types. |
| `calculateTotals` | `Boolean` | `false` | Computes column numeric sums in table footer. |

---

## 📄 License

MIT © [AdminUIUX](https://adminuiux.com)
