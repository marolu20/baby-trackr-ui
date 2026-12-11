import { API_BASE_URL, REPORTING_API_BASE_URL, USER_ID } from "./api.js"

export const ENDPOINTS = {
    dashboard: (id) =>`${REPORTING_API_BASE_URL}/v1/reports/babies/${id}/dashboard`,
    babies: `${API_BASE_URL}/v1/users/${USER_ID}`,
    baby: (id) => `${API_BASE_URL}/v1/users/${USER_ID}/babies/${id}`,
    events: (id) => `${API_BASE_URL}/v1/babies/${id}/events`,
    event: (id, eventId) => `${API_BASE_URL}/v1/babies/${id}/events/${eventId}`,
    activity: `${API_BASE_URL}/v1/activity`,

    // Aggregated reports
    feedingReport: (id) => `${REPORTING_API_BASE_URL}/v1/reports/babies/${id}/feedings`,
    sleepReport: (id) => `${REPORTING_API_BASE_URL}/v1/reports/babies/${id}/sleep`,
    diaperReport: (id) => `${REPORTING_API_BASE_URL}/v1/reports/babies/${id}/diapers`,

    // Detailed reports
    feedingReportDetail: (id) => `${REPORTING_API_BASE_URL}/v1/reports/babies/${id}/feed/summary-detail`,
    sleepReportDetail: (id) => `${REPORTING_API_BASE_URL}/v1/reports/babies/${id}/sleep/summary-detail`,
    diaperReportDetail: (id) => `${REPORTING_API_BASE_URL}/v1/reports/babies/${id}/diaper/summary-detail`,
}
