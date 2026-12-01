# @adminuiux/table

<p align="center">
  <img src="dynamic-table-engine.png" alt="AdminUIUX best dynamic table engine JS" width="100%">
</p>

> Advanced, zero-dependency declarative dynamic JSON, static HTML, matrix, pivot summary, and hierarchical tree table management engine with sorting, pagination, search, sticky headers, inline editing, and infinite scrolling.

[![npm version](https://img.shields.io/npm/v/@adminuiux/table.svg?style=flat-square)](https://www.npmjs.com/package/@adminuiux/table)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

🔗 **Live Demo & Interactive Preview:** [https://adminuiux.com/plugin-preview/dynamic-table-engine-plugin-preview.html](https://adminuiux.com/plugin-preview/dynamic-table-engine-plugin-preview.html)

---

![Dynamic Table Engine Preview](dynamic-table.png)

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
- 📌 **Sticky Elements**: Freeze header rows (`sticky-table` / `data-sticky-header="true"`) and lock leading/trailing columns (`data-sticky-column="0,1"`).
- 🏷️ **Value Formatting**: Prefix, suffix, composite grouping, conditional badges, and progress bar columns.
- 🔄 **Infinite Scroll**: Automated continuous scroll with customizable loading and end-of-list placeholders.
- 🌐 **Server-Side Mode**: Offload pagination, search, and sorting to backend REST APIs.

---

## 📦 Installation

### NPM

```bash
npm install @adminuiux/table
```

### CDN

```html
<!-- jsDelivr -->
<script src="https://cdn.jsdelivr.net/npm/@adminuiux/table@1.0.1/dist/table.min.js"></script>

<!-- unpkg -->
<script src="https://unpkg.com/@adminuiux/table@1.0.1/dist/table.min.js"></script>
```

---

## 🚀 Quick Start

### 1. Declarative Dynamic JSON Table

```html
<table class="table" data-adminuiux-table data-source="../../assets/data/data.json" data-page-length="10" data-sorting="true" data-sticky-header="true" data-sticky-column="0,1" data-pagination="#table-pagination" data-number-records="#table-records" data-filter-search="#table-search"></table>

<div id="table-records"></div>
<div id="table-pagination"></div>

<script src="https://cdn.jsdelivr.net/npm/@adminuiux/table@1.0.1/dist/table.min.js"></script>
```

### 2. Programmatic JavaScript Initialization

```javascript
import { AdminUIUXTable } from "@adminuiux/table";

const table = new AdminUIUXTable("#my-table", {
    jsonSource: "/api/users",
    pageLength: 25,
    sorting: true,
    stickyHeader: true,
    stickyColumn: [0, 1],
    prefix: { 0: "#", 16: "$" },
    suffix: { 14: " / 5.0", 16: " /mo" },
    progress: { 13: { class: "bg-primary", height: "6px", showText: true } },
    calculateTotals: true,
    editable: {
        status: "select:(Active, Inactive, Pending)",
        salary: "text",
    },
});
```

### 3. Hierarchical Tree Table

```html
<table class="table tree-table" data-tree-table data-source="/api/categories"></table>

<script>
    import { AdminUIUXTreeTable } from "@adminuiux/table";
    AdminUIUXTreeTable.init();
</script>
```

---

## ⚙️ Configuration Options

| Option            | Type               | Default | Description                                                                                              |
| :---------------- | :----------------- | :------ | :------------------------------------------------------------------------------------------------------- |
| `jsonSource`      | `String`           | `null`  | URL or path to remote JSON dataset.                                                                      |
| `data`            | `Array`            | `null`  | In-memory JavaScript array of row objects.                                                               |
| `pageLength`      | `Number`           | `10`    | Number of rows displayed per page.                                                                       |
| `sorting`         | `Boolean \| Array` | `null`  | Enable sorting globally (`"all"` / `true`) or on specific column indices.                                |
| `filterSearch`    | `String`           | `null`  | Selector for global search input element.                                                                |
| `pagination`      | `String`           | `null`  | Selector for pagination container element.                                                               |
| `numberRecords`   | `String`           | `null`  | Selector for "Showing X to Y of Z" text element.                                                         |
| `stickyHeader`    | `Boolean`          | `false` | Fixes table header to the top during vertical scroll (`data-sticky-header="true"`).                      |
| `stickyColumn`    | `String \| Array`  | `null`  | Locks leading or trailing columns horizontally during scroll (e.g. `[0, 1]`).                            |
| `prefix`          | `Object`           | `null`  | Dictionary prepending characters, currency, or icons to column values (e.g. `{'0': '#', '16': '$'}`).    |
| `suffix`          | `Object`           | `null`  | Dictionary appending units, metrics, or scales to column values (e.g. `{'14': ' / 5.0', '16': ' /mo'}`). |
| `progress`        | `Object`           | `null`  | Renders embedded progress bars with custom classes, height, or range thresholds.                         |
| `columnWidth`     | `Object`           | `null`  | Dictionary mapping column indices to explicit pixel or percentage widths.                                |
| `link`            | `Object`           | `null`  | Wraps cell content in hyperlinks, modal triggers (`modal:id`), or drawers (`offcanvas:id`).              |
| `infiniteScroll`  | `Boolean`          | `false` | Appends rows on scroll rather than paginating.                                                           |
| `editable`        | `Object`           | `null`  | Configuration for inline editable columns and input types.                                               |
| `calculateTotals` | `Boolean`          | `false` | Computes column numeric sums in table footer.                                                            |

---

## 📄 License

MIT © [AdminUIUX](https://adminuiux.com)
