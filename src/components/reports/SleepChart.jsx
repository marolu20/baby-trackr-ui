import { ResponsiveLine } from "@nivo/line";
import { formatChartDate } from "../../utils/DateUtils.js";
import { useState } from "react";
import {
    getXAxisTickValues,
    getYAxisTickValues,
    getResponsiveChartConfig
} from "../../utils/ChartUtils.js";
import EmptyChartState from "./EmptyChartState.jsx";
import ReportSelect from "./ReportSelect.jsx";
import ReportChartTooltip from "./ReportChartTooltip.jsx";
import { REPORT_CHART_THEME } from "../../config/chartConfig.js";
import useResponsiveChart from "../../hooks/useResponsiveChart.js";

export default function SleepChart({ buckets, granularity }) {
    const [metric, setMetric] = useState("totalSleepMinutes");

    const { chartRef, chartWidth } = useResponsiveChart();

    const chartConfig = getResponsiveChartConfig(chartWidth);

    const chartData = [
        {
            id: metric,
            data: buckets.map(bucket => ({
                x: bucket.date,
                y: bucket[metric]
            }))
        }
    ];

    const tickValues = getXAxisTickValues(
        buckets,
        chartConfig.maxTicks
    );

    const yTickValues = getYAxisTickValues(buckets, metric);

    const hasActivity = buckets.some(
        bucket => bucket.totalSleepSessions > 0
    );

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                        Sleep Trends
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        {metric === "totalSleepMinutes"
                            ? "Total minutes slept over time"
                            : "Number of sleep sessions over time"}
                    </p>
                </div>

                <ReportSelect
                    ariaLabel="Sleep metric"
                    value={metric}
                    onChange={setMetric}
                    width="w-44"
                    options={[
                        { value: "totalSleepMinutes", label: "Total Sleep Duration" },
                        { value: "totalSleepSessions", label: "Total Sleep Sessions" }
                    ]}
                />
            </div>

            <div ref={chartRef} className="h-[320px] w-full">
                {hasActivity ? (
                    <ResponsiveLine
                        data={chartData}
                        enablePoints={true}
                        xScale={{ type: "point" }}
                        yScale={{
                            type: "linear",
                            min: 0,
                            max: buckets.every(bucket => bucket[metric] === 0)
                                ? 1
                                : "auto"
                        }}
                        margin={chartConfig.margin}
                        colors={["#6366f1"]}
                        lineWidth={3}
                        pointSize={8}
                        pointColor="#ffffff"
                        pointBorderWidth={2}
                        pointBorderColor="#6366f1"
                        enableArea={buckets.length > 1}
                        areaOpacity={0.08}
                        enableGridX={false}
                        useMesh={true}
                        axisBottom={{
                            tickSize: 0,
                            tickPadding: 12,
                            tickValues: tickValues,
                            format: (date) => formatChartDate(date, granularity)
                        }}
                        axisLeft={{
                            tickSize: 0,
                            tickPadding: 12,
                            tickValues: yTickValues
                        }}
                        theme={REPORT_CHART_THEME}
                        gridYValues={yTickValues}
                        tooltip={({ point}) => (
                            <ReportChartTooltip
                                date={formatChartDate(point.data.x, granularity)}
                                label={metric === "totalSleepMinutes"
                                    ? "Total Sleep Minutes"
                                    : "Total Sleep Sessions"}
                                value={point.data.y}
                                color={point.serieColor}
                                unit={metric === "totalSleepMinutes" ? "min" : ""}
                            />
                        )}
                    />
                ) : (
                    <EmptyChartState
                        title="No sleep activity"
                        message="No sleep sessions have been recorded for the selected period."
                        iconColor="text-indigo-400"
                        iconBackground="bg-indigo-50"
                    />
                )}
            </div>
        </div>
    );
}