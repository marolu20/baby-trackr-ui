import { useState, useEffect } from "react";
import { getDiaperReport } from "../../api/reportsApi.js";
import ReportSummaryCard from "./ReportSummaryCard.jsx";
import { TbDiaper } from "react-icons/tb";
import { LuDroplets, LuBlend } from "react-icons/lu";
import { FaPoop } from "react-icons/fa";
import DiaperChart from "./DiaperChart.jsx";

export default function DiaperReport({ babyId, period, granularity }) {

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
                const data = await getDiaperReport(
                    babyId,
                    period,
                    granularity
                );

                if (!ignore) {
                    setReport(data);
                }
            } catch (error) {
                if (!ignore) {
                    setError("Unable to load diaper report.");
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
                Loading diaper report...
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <ReportSummaryCard
                    title="Total Diaper Changes"
                    value={report.overall.totalDiaperChanges}
                    icon={TbDiaper}
                    iconColor="text-emerald-500"
                    iconBackground="bg-emerald-100"
                />

                <ReportSummaryCard
                    title="Total Wet Diapers"
                    value={report.overall.totalWetDiapers }
                    unit="oz"
                    icon={LuDroplets}
                    iconColor="text-teal-500"
                    iconBackground="bg-teal-100"
                />

                <ReportSummaryCard
                    title="Total Solid Diapers"
                    value={report.overall.totalSolidDiapers }
                    unit="oz"
                    icon={FaPoop}
                    iconColor="text-amber-500"
                    iconBackground="bg-amber-100"
                />

                <ReportSummaryCard
                    title="Total Mixed Diapers"
                    value={report.overall.totalMixedDiapers }
                    unit="oz"
                    icon={LuBlend}
                    iconColor="text-violet-500"
                    iconBackground="bg-violet-100"
                />
            </div>
            <DiaperChart
                buckets={report.buckets}
                granularity={granularity}
            />
        </div>
    );
}