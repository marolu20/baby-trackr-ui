import { ResponsiveBar } from "@nivo/bar";
import { formatChartDate } from "../../utils/DateUtils.js";
import { useState } from "react";
import { getXAxisTickValues, getYAxisTickValues } from "../../utils/ChartUtils.js";
import EmptyChartState from "./EmptyChartState.jsx";
import ReportSelect from "./ReportSelect.jsx";
import ReportChartTooltip from "./ReportChartTooltip.jsx";
import { REPORT_CHART_THEME } from "../../config/chartConfig.js";

export default function FeedingChart({ buckets, granularity }) {
    const [metric, setMetric] = useState("totalOunces");

    const tickValues = getXAxisTickValues(buckets);
    const yTickValues = getYAxisTickValues(buckets, metric);

    const hasActivity = buckets.some(
        bucket => bucket.totalFeedings > 0
    );

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                        Feeding Trends
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        {metric === "totalOunces"
                            ? "Total ounces consumed over time"
                            : "Number of feedings over time"}
                    </p>
                </div>

                <ReportSelect
                    ariaLabel="Feeding metric"
                    value={metric}
                    onChange={setMetric}
                    width="w-44"
                    options={[
                        { value: "totalOunces", label: "Total Ounces" },
                        { value: "totalFeedings", label: "Total Feedings" }
                    ]}
                />
            </div>

            <div className="h-[320px] w-full">
                {hasActivity ? (
                    <ResponsiveBar
                        data={buckets}
                        minValue={0}
                        maxValue={buckets.every(bucket => bucket[metric] === 0) ? 1 : "auto"}
                        keys={[metric]}
                        indexBy="date"
                        borderRadius={4}
                        margin={{
                            top: 30,
                            right: 30,
                            bottom: 60,
                            left: 60
                        }}
                        padding={0.4}
                        colors={["#3b82f6"]}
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
                            tickValues: metric === "totalFeedings"
                                ? yTickValues
                                : undefined
                        }}
                        theme={REPORT_CHART_THEME}
                        gridYValues={
                            metric === "totalFeedings"
                                ? yTickValues
                                : undefined
                        }
                        tooltip={({ indexValue, value, color }) => (
                            <ReportChartTooltip
                                date={formatChartDate(indexValue, granularity)}
                                label={metric === "totalOunces"
                                    ? "Total Ounces"
                                    : "Total Feedings"}
                                value={value}
                                color={color}
                                unit={metric === "totalOunces" ? "oz" : ""}
                            />
                        )}
                       />
                    ) : (
                    <EmptyChartState
                        title="No feeding activity"
                        message="No feedings have been recorded for the selected period."
                        iconColor="text-blue-400"
                        iconBackground="bg-blue-50"
                    />
                    )}
            </div>
        </div>
    );
}