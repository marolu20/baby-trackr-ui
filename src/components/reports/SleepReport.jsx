import { useState, useEffect } from "react";
import { getSleepReport } from "../../api/reportsApi.js";
import ReportSummaryCard from "./ReportSummaryCard.jsx";
import { GiNightSleep } from "react-icons/gi";
import { FiClock } from "react-icons/fi";
import SleepChart from "./SleepChart.jsx";
import DurationValue from "./DurationValue.jsx";

export default function SleepReport({ babyId, period, granularity }) {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!babyId) return;

        let ignore = false;

        async function loadReport() {
            setLoading(true);
            setError(null);

            try {
                const data = await getSleepReport(
                    babyId,
                    period,
                    granularity
                );

                if (!ignore) {
                    setReport(data);
                }
            } catch (error) {
                if (!ignore) {
                    setError("Unable to load sleep report.");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        loadReport();

        return () => {
            ignore = true;
        };

    }, [babyId, period, granularity]);

    if (loading) {
        return (
            <p className="text-sm font-medium text-gray-400">
                Loading sleep report...
            </p>
        );
    }

    if (error) {
        return (
            <p className="text-sm font-medium text-red-500">
                {error}
            </p>
        );
    }

    if (!report) return null;

    return (
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-[656px]">

                <ReportSummaryCard
                    title="Total Sleep Sessions"
                    value={report.overall.totalSleepSessions}
                    icon={GiNightSleep}
                    iconColor="text-indigo-500"
                    iconBackground="bg-indigo-100"
                />

                <ReportSummaryCard
                    title="Total Sleep Duration"
                    value={
                        <DurationValue
                            minutes={report.overall.totalSleepMinutes}
                        />
                    }
                    icon={FiClock}
                    iconColor="text-indigo-500"
                    iconBackground="bg-indigo-100"
                />
            </div>
            <SleepChart
                buckets={report.buckets}
                granularity={granularity}
            />
        </div>
    );
}