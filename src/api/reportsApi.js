import axios from "axios";
import { ENDPOINTS } from "../config/endpoints.js";

export async function getFeedingReport(babyId, period, granularity) {
    const response = await axios.get(
        ENDPOINTS.feedingReport(babyId), // Path parameter
        {
            params: { // Query Parameters
                period,
                granularity
            }
        }
    );

    return response.data;
}

export async function getSleepReport(babyId, period, granularity) {
    const response = await axios.get(
        ENDPOINTS.sleepReport(babyId),
        {
            params: {
                period,
                granularity
            }
        }
    );

    return response.data
}

export async function getDiaperReport(babyId, period, granularity) {
    const response = await axios.get(
        ENDPOINTS.diaperReport(babyId),
        {
            params: {
                period,
                granularity
            }
        }
    );

    return response.data
}

export async function getFeedingReportDetail(
    babyId,
    period,
    date = null,
    startDate = null,
    endDate = null
) {
    const response = await axios.get(
        ENDPOINTS.feedingReportDetail(babyId),
        {
            params: {
                period,
                date,
                startDate,
                endDate
            }
        }
    );

    return response.data;
}

export async function getSleepReportDetail(
    babyId,
    period,
    date = null,
    startDate = null,
    endDate = null
) {
    const response = await axios.get(
        ENDPOINTS.sleepReportDetail(babyId),
        {
            params: {
                period,
                date,
                startDate,
                endDate
            }
        }
    );

    return response.data;
}

export async function getDiaperReportDetail(
    babyId,
    period,
    date = null,
    startDate = null,
    endDate = null
) {
    const response = await axios.get(
        ENDPOINTS.diaperReportDetail(babyId),
        {
            params: {
                period,
                date,
                startDate,
                endDate
            }
        }
    );

    return response.data;
}

export async function getDailyAverageReports(
    babyId,
    startDate,
    endDate
) {
    const [feedingReport, sleepReport, diaperReport] =
        await Promise.all([
            getFeedingReportDetail(
                babyId, "CUSTOM", null, startDate, endDate
            ),
            getSleepReportDetail(
                babyId, "CUSTOM", null, startDate, endDate
            ),
            getDiaperReportDetail(
                babyId, "CUSTOM", null, startDate, endDate
            )
        ]);

    return {
        feedingReport,
        sleepReport,
        diaperReport
    };
}