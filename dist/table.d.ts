/**
 * TypeScript Declarations for @adminuiux/table
 */

export interface TableColumnConfig {
    key: string;
    label?: string;
    sortable?: boolean;
    filterable?: boolean;
    type?: 'string' | 'number' | 'date' | 'boolean' | 'html';
    width?: string | number;
    align?: 'left' | 'center' | 'right';
    render?: (val: any, row: any, index: number) => string | HTMLElement;
    [key: string]: any;
}

export interface TableOptions {
    data?: any[];
    jsonSource?: string;
    columns?: TableColumnConfig[];
    pageLength?: number;
    searchable?: boolean;
    sortable?: boolean;
    pagination?: boolean;
    stickyHeader?: boolean;
    calculateTotals?: boolean;
    rowSelect?: 'single' | 'multiple' | null;
    infiniteScroll?: boolean;
    serverSide?: boolean;
    serverUrl?: string;
    responsiveColumn?: Record<string, string> | string;
    expandableColumn?: any;
    onRowClick?: (row: any, index: number, event: MouseEvent) => void;
    onRowSelect?: (selectedRows: any[]) => void;
    onSort?: (key: string, direction: 'asc' | 'desc') => void;
    onDestroy?: () => void;
    [key: string]: any;
}

export declare class AdminUIUXTable {
    constructor(element: HTMLElement | string, options?: TableOptions);

    element: HTMLElement;
    options: TableOptions;
    data: any[];
    filteredData: any[];
    currentPage: number;
    totalPages: number;

    render(): void;
    refresh(): void;
    sort(key: string, direction?: 'asc' | 'desc'): void;
    filter(query: string): void;
    goToPage(page: number): void;
    getSelectedRows(): any[];
    destroy(): void;

    static getInstance(element: HTMLElement | string): AdminUIUXTable | null;
    static init(target?: HTMLElement | string, options?: TableOptions): AdminUIUXTable[];
}

export declare class AdminUIUXMatrixTable {
    constructor(element: HTMLElement | string, options?: any);
    destroy(): void;
    static init(target?: HTMLElement | string): AdminUIUXMatrixTable[];
}

export declare class AdminUIUXTreeTable {
    constructor(element: HTMLElement | string, options?: any);
    destroy(): void;
    static init(target?: HTMLElement | string): AdminUIUXTreeTable[];
}

export declare function initDataTable(target?: HTMLElement | string, options?: TableOptions): AdminUIUXTable[];
export declare function setupStaticHTMLTable(table: HTMLElement): void;

export declare const DEFAULT_TABLE_OPTIONS: TableOptions;
export declare const MATRIX_DEFAULTS: any;
export declare const TREE_DEFAULTS: any;
export declare function parseConfigMap(attr: string): Record<string, any>;
export declare const BREAKPOINT_WIDTHS: Record<string, number>;
export declare function isBreakpointVisible(bpValue: string, width?: number): boolean;

export default AdminUIUXTable;

