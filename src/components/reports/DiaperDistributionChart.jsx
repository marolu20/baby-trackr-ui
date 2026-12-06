import { ResponsivePie } from "@nivo/pie";
import {
    DIAPER_CATEGORIES,
    REPORT_CHART_THEME
} from "../../config/chartConfig.js";
import EmptyChartState from "./EmptyChartState.jsx";

export default function DiaperDistributionChart({ overall }) {
    const keys = Object.keys(DIAPER_CATEGORIES)

    const totalChanges = overall.totalDiaperChanges;

    const chartData = keys.map(key => {
        return {
            id: key,
            label: DIAPER_CATEGORIES[key].label,
            value: overall[key],
            percentage: totalChanges > 0 ? (overall[key]/totalChanges)*100 : 0
        };
    });


    const hasActivity = overall => overall.totalDiaperChanges > 0;

    const CenteredTotal = ({ centerX, centerY }) => (
        <g>
            <text
                x={centerX}
                y={centerY - 5}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-gray-900 text-3xl font-bold"
            >
                {overall.totalDiaperChanges}
            </text>

            <text
                x={centerX}
                y={centerY + 22}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-gray-500 text-xs"
            >
                Total Changes
            </text>
        </g>
    );

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div>
                <h3 className="text-lg font-semibold text-gray-900">
                    Diaper Distribution
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Breakdown of diaper changes by type
                </p>
            </div>

            <div className="h-[320px] w-full">
                {hasActivity ? (
                    <ResponsivePie
                        data={chartData}
                        margin={{
                            top: 30,
                            right: 30,
                            bottom: 30,
                            left: 30
                        }}
                        innerRadius={0.7}
                        padAngle={1}
                        cornerRadius={3}
                        colors={({id}) => DIAPER_CATEGORIES[id].color}
                        enableArcLabels={false}
                        enableArcLinkLabels={false}
                        layers={[
                            "arcs",
                            CenteredTotal
                        ]}
                        theme={REPORT_CHART_THEME}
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
        </div>
    );
}