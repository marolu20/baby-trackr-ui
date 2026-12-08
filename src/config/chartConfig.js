export const REPORT_CHART_THEME = {
    grid: {
        line: {
            stroke: "#e5e7eb",
            strokeWidth: 1,
            strokeDasharray: "4 4"
        }
    },
    axis: {
        ticks: {
            text: {
                fill: "#6b7280",
                fontSize: 12
            }
        }
    }
};

export const DIAPER_CATEGORIES = {
    totalWetDiapers: {
        label: "Wet",
        color: "#0d9488"
    },
    totalSolidDiapers: {
        label: "Solid",
        color: "#f59e0b"
    },
    totalMixedDiapers: {
        label: "Mixed",
        color: "#8b5cf6"
    }
};

export const RESPONSIVE_CHART_CONFIG = {
    SMALL: {
        maxTicks: 4,
        margin: {
            top: 20,
            right: 15,
            bottom: 40,
            left: 40
        }
    },
    MEDIUM: {
        maxTicks: 6,
        margin: {
            top: 25,
            right: 20,
            bottom: 50,
            left: 45
        }
    },
    LARGE: {
        maxTicks: 8,
        margin: {
            top: 30,
            right: 25,
            bottom: 50,
            left: 50
        }
    },
    DEFAULT: {
        maxTicks: 12,
        margin: {
            top: 30,
            right: 30,
            bottom: 60,
            left: 60
        }
    }
};