import axios from 'axios';
import {ENDPOINTS} from "../config/endpoints.js";
import { getDailyAverageDateRange } from "../utils/DateUtils.js";
import { calculateDailyAverages } from "../utils/DashboardUtils.js";
import { getDailyAverageReports } from "./reportsApi.js";

export async function getDashboard(babyId) {
    try {
        const response = await axios.get(ENDPOINTS.dashboard(babyId));
        return response.data;
    } catch {
        throw new Response("Baby Not Found", { status: 404 });
    }

}

export async function getDailyAverages(babyId, createdOn) {
    const dateRange = getDailyAverageDateRange(createdOn);

    if (!dateRange) return null;

    const { startDate, endDate, numberOfDays } = dateRange;

    const reports = await getDailyAverageReports(
        babyId,
        startDate,
        endDate
    );

    const averages = calculateDailyAverages(
        reports,
        numberOfDays
    );

    return {
        range: dateRange,
        averages
    };
}

export default getDashboard;
