import { ResponsiveBar } from "@nivo/bar";
import { formatChartDate } from "../../utils/DateUtils.js";
import {
    getXAxisTickValues,
    getYAxisTickValues,
    getResponsiveChartConfig
} from "../../utils/ChartUtils.js";
import EmptyChartState from "./EmptyChartState.jsx";
import ReportChartTooltip from "./ReportChartTooltip.jsx";
import { REPORT_CHART_THEME, DIAPER_CATEGORIES } from "../../config/chartConfig.js";
import useResponsiveChart from "../../hooks/useResponsiveChart.js";
import ReportChartLegend from "./ReportChartLegend.jsx";

export default function DiaperChart({ buckets, granularity }) {
    const keys = Object.keys(DIAPER_CATEGORIES);

    const { chartRef, chartWidth } = useResponsiveChart();

    const chartConfig = getResponsiveChartConfig(chartWidth);

    const tickValues = getXAxisTickValues(
        buckets,
        chartConfig.maxTicks
    );

    const yTickValues = getYAxisTickValues(buckets, "totalDiaperChanges");

    const hasActivity = buckets.some(
        bucket => bucket.totalDiaperChanges > 0
    );

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                        Diaper Trends
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        Diaper Changes by type over time
                    </p>
                </div>
            </div>

            <div ref={chartRef} className="h-[350px] w-full">
                {hasActivity ? (
                    <ResponsiveBar
                        data={buckets}
                        minValue={0}
                        maxValue={"auto"}
                        keys={keys}
                        indexBy="date"
                        groupMode="stacked"
                        borderRadius={0}
                        margin={chartConfig.margin}
                        padding={0.4}
                        colors={({ id }) => DIAPER_CATEGORIES[id].color}
                        enableLabel={false}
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
                        tooltip={({ id, indexValue, value, color }) => (
                            <ReportChartTooltip
                                date={formatChartDate(indexValue, granularity)}
                                label={DIAPER_CATEGORIES[id].label}
                                value={value}
                                color={color}
                            />
                        )}
                    />
                ) : (
                    <EmptyChartState
                        title="No diaper activity"
                        message="No diaper changes have been recorded for the selected period."
                        iconColor="text-emerald-400"
                        iconBackground="bg-emerald-50"
                    />
                )}
            </div>
            {hasActivity && (
                <ReportChartLegend categories={DIAPER_CATEGORIES} />
            )}
        </div>
    );
}