"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardTable = void 0;
var InputBase_1 = __importDefault(require("@material-ui/core/InputBase"));
var Table_1 = __importDefault(require("@material-ui/core/Table"));
var TableBody_1 = __importDefault(require("@material-ui/core/TableBody"));
var TableCell_1 = __importDefault(require("@material-ui/core/TableCell"));
var TableFooter_1 = __importDefault(require("@material-ui/core/TableFooter"));
var TableHead_1 = __importDefault(require("@material-ui/core/TableHead"));
var TableRow_1 = __importDefault(require("@material-ui/core/TableRow"));
var clsx_1 = __importDefault(require("clsx"));
var react_1 = __importStar(require("react"));
var dashboard_1 = require("../../lib/dashboard");
var ThemeProvider_1 = require("../../themes/ThemeProvider");
var CircularProgress_1 = __importDefault(require("../atom/CircularProgress"));
var Icons_1 = __importDefault(require("../icons/Icons"));
var DashboardDownloadButton_1 = __importDefault(require("../molecules/DashboardDownloadButton"));
var DashboardPagination_1 = __importDefault(require("../molecules/DashboardPagination"));
// The least width of a column by type. A column grows past it to fit its label
// and values, and the space left over stays empty on the right.
var COLUMN_WIDTHS = (_a = {},
    _a[dashboard_1.DashboardColumnType.IDENTIFIER] = 110,
    _a[dashboard_1.DashboardColumnType.DATE] = 130,
    _a[dashboard_1.DashboardColumnType.NUMBER] = 120,
    _a[dashboard_1.DashboardColumnType.CURRENCY] = 150,
    _a[dashboard_1.DashboardColumnType.PERCENT] = 120,
    _a);
var TEXT_COLUMN_WIDTH = 180;
// Text wider than this is cut with an ellipsis until the column is dragged
// wider; hovering the cell shows it in full.
var FITTED_MAX_WIDTH = 400;
var DRAGGED_MIN_WIDTH = 60;
var CELL_FONT_SIZE = 14;
// The cell padding on both sides, plus a little slack for rounding.
var CELL_EXTRA_WIDTH = 36;
var SORT_ICON_WIDTH = 18;
var BODY_MAX_HEIGHT = 720;
var useStyles = ThemeProvider_1.makeStyles(function (theme) { return ({
    root: {
        border: "1px solid " + dashboard_1.DASHBOARD_COLORS.border,
        borderRadius: 4,
        background: theme.palette.common.white
    },
    toolbar: {
        display: 'flex',
        justifyContent: 'flex-end',
        padding: theme.spacing(1.5, 2)
    },
    search: {
        width: 280,
        height: 36,
        border: "1px solid " + dashboard_1.DASHBOARD_COLORS.border,
        borderRadius: 4,
        padding: theme.spacing(0, 1),
        fontSize: 14,
        color: dashboard_1.DASHBOARD_COLORS.text
    },
    searchIcon: {
        flexShrink: 0,
        color: dashboard_1.DASHBOARD_COLORS.muted,
        marginRight: theme.spacing(1)
    },
    body: {
        maxHeight: BODY_MAX_HEIGHT,
        overflow: 'auto'
    },
    headCell: {
        position: 'sticky',
        top: 0,
        zIndex: 1,
        background: theme.palette.common.white,
        borderBottom: "1px solid " + dashboard_1.DASHBOARD_COLORS.border,
        padding: theme.spacing(1.5, 2),
        fontSize: CELL_FONT_SIZE,
        fontWeight: 600,
        color: dashboard_1.DASHBOARD_COLORS.heading,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        cursor: 'pointer',
        userSelect: 'none'
    },
    sortIcon: {
        marginLeft: theme.spacing(0.5),
        verticalAlign: 'middle',
        color: dashboard_1.DASHBOARD_COLORS.muted
    },
    table: {
        tableLayout: 'fixed',
        width: '100%'
    },
    cell: {
        borderBottom: "1px solid " + dashboard_1.DASHBOARD_COLORS.border,
        padding: theme.spacing(1.25, 2),
        fontSize: CELL_FONT_SIZE,
        color: dashboard_1.DASHBOARD_COLORS.text,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
    },
    numeric: {
        textAlign: 'right',
        fontVariantNumeric: 'tabular-nums'
    },
    link: {
        color: dashboard_1.DASHBOARD_COLORS.primary,
        textDecoration: 'none',
        '&:hover': {
            color: dashboard_1.DASHBOARD_COLORS.primaryHover,
            textDecoration: 'underline'
        }
    },
    totalCell: {
        position: 'sticky',
        bottom: 0,
        background: dashboard_1.DASHBOARD_COLORS.totalRow,
        borderTop: "2px solid " + dashboard_1.DASHBOARD_COLORS.primary,
        borderBottom: 'none',
        padding: theme.spacing(1.5, 2),
        fontSize: CELL_FONT_SIZE,
        fontWeight: 700,
        color: dashboard_1.DASHBOARD_COLORS.heading,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
    },
    // The empty column that takes the space left over on the right.
    filler: {
        padding: 0,
        cursor: 'default'
    },
    resizeHandle: {
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: 9,
        cursor: 'col-resize',
        touchAction: 'none',
        // No line between columns until the pointer is on the edge.
        '&:hover::after, &:active::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: 3,
            background: dashboard_1.DASHBOARD_COLORS.primary
        }
    },
    row: {
        '&:hover': {
            background: dashboard_1.DASHBOARD_COLORS.rowHover
        }
    },
    message: {
        padding: theme.spacing(8, 0),
        textAlign: 'center',
        color: dashboard_1.DASHBOARD_COLORS.muted,
        fontSize: 14,
        borderBottom: 'none'
    },
    footer: {
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        borderTop: "1px solid " + dashboard_1.DASHBOARD_COLORS.border,
        padding: theme.spacing(1, 2)
    },
    records: {
        fontSize: 14,
        color: dashboard_1.DASHBOARD_COLORS.text
    },
    actions: {
        display: 'flex',
        justifyContent: 'flex-end'
    }
}); });
// The rendered width of one line of text in a table cell.
var measureText = function (text, fontWeight, theme) {
    var _a;
    var context = document.createElement('canvas').getContext('2d');
    if (!context)
        return 0;
    var _b = theme.typography, fontFamily = _b.fontFamily, body2 = _b.body2;
    context.font = fontWeight + " " + CELL_FONT_SIZE + "px " + fontFamily;
    var letterSpacing = parseFloat(String((_a = body2.letterSpacing) !== null && _a !== void 0 ? _a : 0)) || 0;
    return (context.measureText(text).width +
        letterSpacing * CELL_FONT_SIZE * text.length);
};
// The table of a dashboard, in the layout of the Tooljet tables: search on
// top, a scrolling body under a sticky header, and paging, the record count
// and the CSV download along the bottom.
var DashboardTable = function (_a) {
    var dashboardKey = _a.dashboardKey, columns = _a.columns, rows = _a.rows, loading = _a.loading, generated = _a.generated, emptyMessage = _a.emptyMessage, sortBy = _a.sortBy, sortAscending = _a.sortAscending, onSort = _a.onSort, page = _a.page, rowsPerPage = _a.rowsPerPage, totalCount = _a.totalCount, onChangePage = _a.onChangePage, search = _a.search, onSearch = _a.onSearch, onDownloadCsv = _a.onDownloadCsv, downloading = _a.downloading, cellHref = _a.cellHref, _b = _a.totals, totals = _b === void 0 ? [] : _b;
    var classes = useStyles();
    var theme = ThemeProvider_1.useTheme();
    var _c = react_1.useState({}), fittedWidths = _c[0], setFittedWidths = _c[1];
    var _d = react_1.useState({}), draggedWidths = _d[0], setDraggedWidths = _d[1];
    var pageCount = Math.max(1, Math.ceil(totalCount / rowsPerPage));
    var enumColumns = new Set(columns
        .filter(function (column) {
        return column.type === dashboard_1.DashboardColumnType.STRING &&
            dashboard_1.isDashboardEnumColumn(rows, column.key);
    })
        .map(function (column) { return column.key; }));
    var cellValue = function (column, row) {
        return enumColumns.has(column.key)
            ? dashboard_1.formatDashboardEnum(row[column.key])
            : dashboard_1.formatDashboardCell(row[column.key], column.type);
    };
    var footerTotals = totals.filter(function (total) { return total.footerColumn; });
    // A count under a text column reads "8 departments"; a total under a
    // number column is formatted like the cells above it.
    var totalCellValue = function (column, index) {
        var total = footerTotals.find(function (item) { return item.footerColumn === column.key; });
        if (!total)
            return index === 0 ? 'Total' : '';
        if (total.value === null)
            return '';
        if (dashboard_1.isDashboardNumericColumn(column.type)) {
            return dashboard_1.formatDashboardCell(total.value, column.type);
        }
        return total.value + " " + total.label.toLowerCase();
    };
    // Fit every column to its label and values. A column only ever grows, so the
    // layout does not jump back and forth between pages.
    react_1.useLayoutEffect(function () {
        setFittedWidths(function (current) {
            var next = __assign({}, current);
            columns.forEach(function (column, index) {
                var _a, _b;
                var content = Math.max.apply(Math, __spreadArrays([measureText(column.label, 600, theme) + SORT_ICON_WIDTH,
                    measureText(totalCellValue(column, index), 700, theme)], rows.map(function (row) { return measureText(cellValue(column, row), 400, theme); })));
                next[column.key] = Math.max((_a = current[column.key]) !== null && _a !== void 0 ? _a : 0, (_b = COLUMN_WIDTHS[column.type]) !== null && _b !== void 0 ? _b : TEXT_COLUMN_WIDTH, Math.min(Math.ceil(content) + CELL_EXTRA_WIDTH, FITTED_MAX_WIDTH));
            });
            // The same object when nothing grew, so this does not render again.
            return columns.some(function (_a) {
                var key = _a.key;
                return next[key] !== current[key];
            })
                ? next
                : current;
        });
    }, [columns, rows, totals]);
    var columnWidth = function (column) { var _a, _b, _c; return (_c = (_b = (_a = draggedWidths[column.key]) !== null && _a !== void 0 ? _a : fittedWidths[column.key]) !== null && _b !== void 0 ? _b : COLUMN_WIDTHS[column.type]) !== null && _c !== void 0 ? _c : TEXT_COLUMN_WIDTH; };
    // Past the width of the page the table scrolls sideways.
    var tableMinWidth = columns.reduce(function (width, column) { return width + columnWidth(column); }, 0);
    var handleDragStart = function (event, column) {
        event.preventDefault();
        var handle = event.currentTarget;
        var startX = event.clientX;
        var startWidth = columnWidth(column);
        var handleMove = function (move) {
            var width = Math.max(DRAGGED_MIN_WIDTH, startWidth + move.clientX - startX);
            setDraggedWidths(function (current) {
                var _a;
                return (__assign(__assign({}, current), (_a = {}, _a[column.key] = width, _a)));
            });
        };
        var handleEnd = function () {
            handle.removeEventListener('pointermove', handleMove);
            handle.removeEventListener('pointerup', handleEnd);
            handle.removeEventListener('pointercancel', handleEnd);
        };
        // Captured, so the drag goes on when the pointer leaves the handle.
        handle.setPointerCapture(event.pointerId);
        handle.addEventListener('pointermove', handleMove);
        handle.addEventListener('pointerup', handleEnd);
        handle.addEventListener('pointercancel', handleEnd);
    };
    var message = (function () {
        if (loading)
            return react_1.default.createElement(CircularProgress_1.default, null);
        if (!generated)
            return emptyMessage;
        if (!rows.length)
            return 'No data for the selected filters';
        return null;
    })();
    return (react_1.default.createElement("div", { className: classes.root, "data-testid": "dashboard-table-" + dashboardKey },
        react_1.default.createElement("div", { className: classes.toolbar },
            react_1.default.createElement(InputBase_1.default, { className: classes.search, placeholder: "Search", value: search, disabled: !generated, onChange: function (event) { return onSearch(event.target.value); }, startAdornment: react_1.default.createElement(Icons_1.default, { iconName: "SearchIcon", size: "small", className: classes.searchIcon }) })),
        react_1.default.createElement("div", { className: classes.body },
            react_1.default.createElement(Table_1.default, { size: "small", className: classes.table, style: { minWidth: tableMinWidth } },
                react_1.default.createElement("colgroup", null,
                    columns.map(function (column) { return (react_1.default.createElement("col", { key: column.key, style: { width: columnWidth(column) } })); }),
                    react_1.default.createElement("col", null)),
                react_1.default.createElement(TableHead_1.default, null,
                    react_1.default.createElement(TableRow_1.default, null,
                        columns.map(function (column) {
                            var numeric = dashboard_1.isDashboardNumericColumn(column.type);
                            var sortIcon = (react_1.default.createElement(Icons_1.default, { iconName: sortAscending ? 'ArrowTopIcon' : 'ArrowBottomIcon', width: 14, height: 14, className: classes.sortIcon }));
                            var sorted = sortBy === column.key;
                            return (react_1.default.createElement(TableCell_1.default, { key: column.key, title: column.label, className: clsx_1.default(classes.headCell, numeric && classes.numeric), role: "button", tabIndex: 0, "aria-sort": sorted
                                    ? sortAscending
                                        ? 'ascending'
                                        : 'descending'
                                    : undefined, onClick: function () { return onSort(column.key); }, onKeyDown: function (event) {
                                    if (event.key === 'Enter' || event.key === ' ') {
                                        event.preventDefault();
                                        onSort(column.key);
                                    }
                                } },
                                numeric && sorted && sortIcon,
                                column.label,
                                !numeric && sorted && sortIcon,
                                react_1.default.createElement("span", { className: classes.resizeHandle, onPointerDown: function (event) {
                                        return handleDragStart(event, column);
                                    }, onClick: function (event) { return event.stopPropagation(); } })));
                        }),
                        react_1.default.createElement(TableCell_1.default, { "aria-hidden": true, className: clsx_1.default(classes.headCell, classes.filler) }))),
                react_1.default.createElement(TableBody_1.default, null, message !== null ? (react_1.default.createElement(TableRow_1.default, null,
                    react_1.default.createElement(TableCell_1.default, { colSpan: columns.length + 1, className: classes.message }, message))) : (rows.map(function (row, index) { return (react_1.default.createElement(TableRow_1.default, { key: index, className: classes.row },
                    columns.map(function (column) {
                        var value = cellValue(column, row);
                        var href = cellHref === null || cellHref === void 0 ? void 0 : cellHref(column, row);
                        return (react_1.default.createElement(TableCell_1.default, { key: column.key, title: value, className: clsx_1.default(classes.cell, dashboard_1.isDashboardNumericColumn(column.type) &&
                                classes.numeric) }, href ? (react_1.default.createElement("a", { href: href, target: "_blank", rel: "noopener noreferrer", className: classes.link }, value)) : (value)));
                    }),
                    react_1.default.createElement(TableCell_1.default, { "aria-hidden": true, className: clsx_1.default(classes.cell, classes.filler) }))); }))),
                message === null && footerTotals.length > 0 && (react_1.default.createElement(TableFooter_1.default, null,
                    react_1.default.createElement(TableRow_1.default, null,
                        columns.map(function (column, index) { return (react_1.default.createElement(TableCell_1.default, { key: column.key, title: totalCellValue(column, index), className: clsx_1.default(classes.totalCell, dashboard_1.isDashboardNumericColumn(column.type) && classes.numeric) }, totalCellValue(column, index))); }),
                        react_1.default.createElement(TableCell_1.default, { "aria-hidden": true, className: clsx_1.default(classes.totalCell, classes.filler) })))))),
        react_1.default.createElement("div", { className: classes.footer },
            react_1.default.createElement(DashboardPagination_1.default, { page: page, pageCount: pageCount, disabled: !generated, onChangePage: onChangePage }),
            react_1.default.createElement("span", { className: classes.records }, generated ? totalCount + " Records" : ''),
            react_1.default.createElement("div", { className: classes.actions },
                react_1.default.createElement(DashboardDownloadButton_1.default, { options: [{ label: 'Download CSV', onClick: onDownloadCsv }], disabled: !generated || loading || !rows.length, downloading: downloading })))));
};
exports.DashboardTable = DashboardTable;
exports.default = exports.DashboardTable;
//# sourceMappingURL=DashboardTable.js.map