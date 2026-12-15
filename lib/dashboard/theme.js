"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DASHBOARD_CONTROL_HEIGHT = exports.DASHBOARD_COLORS = void 0;
// The look the dashboard components share, matching the Tooljet tables and
// charts the reports were migrated from.
exports.DASHBOARD_COLORS = {
    border: '#E4E7EB',
    heading: '#11181C',
    text: '#3E4347',
    muted: '#889096',
    subtle: '#687076',
    activePage: '#ECEEF0',
    rowHover: '#F8F9FA',
    // The Total row under a table.
    totalRow: '#EEF1FC',
    accent: '#1E3A5F',
    // Tooljet's button colour.
    primary: '#4D6BE0',
    primaryHover: '#3F5BC8',
    // A starred report's star.
    favourite: '#F5A623'
};
// Every control in a filter bar shares one height, so labels and inputs line
// up whatever kind of filter they are.
exports.DASHBOARD_CONTROL_HEIGHT = 40;
//# sourceMappingURL=theme.js.map