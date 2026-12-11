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

export function getDailyAverageDateRange(createdOn, referenceDate = new Date()) {
    const registrationDate = parseDate(createdOn);
    const today = parseDate(referenceDate);

    if (!registrationDate || !today) return null;

    const registrationDay = new Date(
        registrationDate.toISOString().split("T")[0]
    );

    const todayDate = new Date(
        today.toISOString().split("T")[0]
    );

    const sevenDaysAgo = new Date(todayDate);
    sevenDaysAgo.setUTCDate(sevenDaysAgo.getUTCDate() - 7);

    const yesterday = new Date(todayDate);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);

    const startDate = new Date(
        Math.max(registrationDay.getTime(), sevenDaysAgo.getTime())
    );

    if (startDate > yesterday) return null;

    const numberOfDays =
        (yesterday.getTime() - startDate.getTime()) /
        (24 * 60 * 60 * 1000) + 1;

    return {
        startDate: startDate.toISOString().split("T")[0],
        endDate: yesterday.toISOString().split("T")[0],
        numberOfDays
    };
}
function getActivityDateLabel(date, referenceDate) {

    const yesterday = new Date(referenceDate);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === referenceDate.toDateString()) {
        return "Today";
    }

    if (date.toDateString() === yesterday.toDateString()) {
        return "Yesterday";
    }

    const options = {
        month: "short",
        day: "numeric"
    };

    if (date.getFullYear() !== referenceDate.getFullYear()) {
        options.year = "numeric";
    }

    return date.toLocaleDateString("en-US", options);
}

export function formatActivityTimestamp(
    timestamp,
    referenceDate = new Date()
) {

    const date = parseDate(timestamp);

    if (!date) return "N/A";

    const dateLabel = getActivityDateLabel(date, referenceDate);
    const time = formatActivityTime(date);

    return `${dateLabel}, ${time}`;
}

export function formatActivityTimeRange(
    startTime,
    endTime,
    referenceDate = new Date()
) {

    const start = parseDate(startTime);
    const end = parseDate(endTime);

    if (!start || !end) return "N/A";

    const sameDay =
        start.toDateString() === end.toDateString();

    if (sameDay) {

        const dateLabel = getActivityDateLabel(
            start,
            referenceDate
        );

        return `${dateLabel}, ${formatActivityTime(start)} – ${formatActivityTime(end)}`;
    }

    return `${formatActivityTimestamp(start, referenceDate)} – ${formatActivityTimestamp(end, referenceDate)}`;
}

export function formatActivityTime(timestamp) {
    if (timestamp == null) {
        return "Time unavailable";
    }

    const date = new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
        return "Time unavailable";
    }

    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}