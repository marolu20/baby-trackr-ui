import {
    getFeedingReportDetail,
    getSleepReportDetail,
    getDiaperReportDetail
} from "../api/reportsApi.js";
import { formatDuration } from "../utils/DateUtils.js";

export const PERIOD_OPTIONS = [
    "DAY",
    "WEEK",
    "MONTH",
    "YEAR"
];

export const GRANULARITY_OPTIONS = {
    DAY: ["DAY"],
    WEEK: ["DAY", "WEEK"],
    MONTH: ["DAY", "WEEK", "MONTH"],
    YEAR: ["WEEK", "MONTH", "YEAR"]
};

export const HISTORICAL_PERIOD_OPTIONS = [
    "WEEKLY",
    "MONTHLY",
    "CUSTOM"
];

export const DEFAULT_HISTORICAL_PERIOD = "WEEKLY";

export const HISTORICAL_REPORT_COLUMNS = {
    FEEDING: [
        { key: "label", label: "Date" },
        { key: "totalFeedings", label: "Feedings" },
        { key: "totalOunces", label: "Total Ounces", unit: "oz" }
    ],
    SLEEP: [
        { key: "label", label: "Date" },
        { key: "totalSleepSessions", label: "Sleep Sessions" },
        {
            key: "totalSleepMinutes",
            label: "Total Sleep Duration",
            formatter: formatDuration
        }
    ],
    DIAPER: [
        { key: "label", label: "Date" },
        { key: "totalDiaperChanges", label: "Total Changes" },
        { key: "totalWetDiapers", label: "Wet" },
        { key: "totalSolidDiapers", label: "Solid" },
        { key: "totalMixedDiapers", label: "Mixed" }
    ]
};

export const HISTORICAL_REPORT_CONFIG = {
    FEEDING: {
        title: "Historical Feeding Summary",
        fetchReport: getFeedingReportDetail,
        columns: HISTORICAL_REPORT_COLUMNS.FEEDING,
        loadingMessage: "Loading feeding report...",
        errorMessage: "Unable to load feeding report.",
        emptyTitle: "No feeding activity",
        emptyMessage: "No feedings have been recorded for the selected period."
    },
    SLEEP: {
        title: "Historical Sleep Summary",
        fetchReport: getSleepReportDetail,
        columns: HISTORICAL_REPORT_COLUMNS.SLEEP,
        loadingMessage: "Loading sleep report...",
        errorMessage: "Unable to load sleep report.",
        emptyTitle: "No sleep activity",
        emptyMessage: "No sleep sessions have been recorded for the selected period."
    },
    DIAPER: {
        title: "Historical Diaper Summary",
        fetchReport: getDiaperReportDetail,
        columns: HISTORICAL_REPORT_COLUMNS.DIAPER,
        loadingMessage: "Loading diaper report...",
        errorMessage: "Unable to load diaper report.",
        emptyTitle: "No diaper activity",
        emptyMessage: "No diaper changes have been recorded for the selected period."
    }
};