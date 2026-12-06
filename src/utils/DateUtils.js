export function formatDate(dateString) {

    const normalized = dateString.replace(/-/g, "/");
    const date = new Date(normalized);

    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}


export function formatDateWithWeekday(dateString) {

    const normalized = dateString.replace(/-/g, "/");
    const date = new Date(normalized);

    return date.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}


export function formatDateWithHoursMinutes(value) {
    const date = parseDate(value);

    if (!date) {
        return "Invalid date";
    }

    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });
}

export function parseDate(value) {
    if (!value) return null;

    if (value instanceof Date) {
        return Number.isNaN(value.getTime()) ? null : value;
    }

    let normalized = value;

    // Converts PostgreSQL-style:
    // 2026-08-04 18:03:56.376+00
    // into ISO-style:
    // 2026-08-04T18:03:56.376+00:00
    if (typeof normalized === "string") {
        normalized = normalized
            .replace(" ", "T")
            .replace(/([+-]\d{2})$/, "$1:00");
    }

    const date = new Date(normalized);

    return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDuration(minutes) {
    if (minutes == null) return "N/A";

    const totalMinutes = Number(minutes);

    if (Number.isNaN(totalMinutes)) return "N/A";

    const hours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;

    if (hours === 0) {
        return `${remainingMinutes} min`;
    } else if (remainingMinutes === 0) {
        return `${hours} hr`;
    } else {
        return `${hours} hr ${remainingMinutes} min`;
    }
}

export function formatChartDate(date, granularity) {
    const options = {
        timeZone: "UTC"
    };

    switch (granularity) {
        case "YEAR":
            options.year = "numeric";
            break;
        case "MONTH":
            options.month = "short";
            break;
        default:
            options.month = "short";
            options.day = "numeric";
    }

    return new Date(date).toLocaleDateString("en-US", options);
}

export function toDateObject(dateString) {
    if (!dateString) return null;

    return new Date(`${dateString}T00:00:00`);
}

export function toDateString(date) {
    if (!date) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function formatReportDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    });
}
