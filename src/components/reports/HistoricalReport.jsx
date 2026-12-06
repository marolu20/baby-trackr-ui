import { useState, useEffect } from "react";
import HistoricalReportFilters from "./HistoricalReportFilters.jsx";
import HistoricalReportTable from "./HistoricalReportTable.jsx";
import { formatReportDate } from "../../utils/DateUtils.js";
import {
    DEFAULT_HISTORICAL_PERIOD,
    HISTORICAL_REPORT_CONFIG
} from "../../config/reportConfig.js";
export default function HistoricalReport({
    babyId,
    activityType = "FEEDING"
}) {
    const config = HISTORICAL_REPORT_CONFIG[activityType];

    const today = new Date().toISOString().split("T")[0];

    const [period, setPeriod] = useState(DEFAULT_HISTORICAL_PERIOD);
    const [date, setDate] = useState(today);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState(today);
    const [report, setReport] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    function handlePeriodChange(newPeriod) {
        setPeriod(newPeriod);
        setDate(today);
        setStartDate("");
        setEndDate(today);
    }

    const isValidDateSelection = () => {
        if (period === "CUSTOM") {
            if (!startDate || !endDate) return false;

            if (startDate > endDate) return false;

            if (endDate > today) return false;

            return true;
        }
        return date !== "" && date <= today;
    };

    const isValidSelection = isValidDateSelection();

    useEffect(() => {

            if (!babyId || !isValidSelection) {
                setReport(null)
                setLoading(false)
                setError(null)
                return;
            }

            let ignore = false;

            async function loadReport() {
                setLoading(true);
                setError(null);

                try {

                    const data = await config.fetchReport(
                        babyId,
                        period,
                        period === "CUSTOM" ? null : date,
                        period === "CUSTOM" ? startDate : null,
                        period === "CUSTOM" ? endDate : null
                    );

                    if (!ignore) {
                        setReport(data);
                    }

                } catch {
                    if (!ignore) {
                        setError(config.errorMessage);
                    }
                } finally {
                    if (!ignore) {
                        setLoading(false);
                    }
                }

            }

        loadReport()

        return () => {
            ignore = true;
        };

        }, [
            babyId,
            period,
            date, startDate,
            endDate,
            isValidSelection,
            config
    ]);


    return (

        <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-gray-900">
                {config.title}
            </h3>

            <HistoricalReportFilters
                period={period}
                onPeriodChange={handlePeriodChange}
                date={date}
                startDate={startDate}
                endDate={endDate}
                onDateChange={setDate}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
                today={today}
            />

            {!isValidSelection && (
                <p className="text-sm text-gray-500">
                    Please select a valid date range.
                </p>
            )}

            {isValidSelection && loading && (
                <p className="text-sm font-medium text-gray-400">
                    {config.loadingMessage}
                </p>
            )}

            {isValidSelection && !loading && error && (
                <p className="text-sm font-medium text-red-500">
                    {error}
                </p>
            )}

            {isValidSelection && !loading && !error && report && (
                <>
                    <p className="text-sm text-gray-500">
                        {formatReportDate(report.range.startDate)} – {formatReportDate(report.range.endDate)}
                    </p>
                    <HistoricalReportTable
                        columns={config.columns}
                        rows={report.breakdown}
                        totals={report}
                        emptyTitle={config.emptyTitle}
                        emptyMessage={config.emptyMessage}
                    />
                </>
            )}
        </div>
    );
}