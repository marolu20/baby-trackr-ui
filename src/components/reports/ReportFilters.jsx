import {
    PERIOD_OPTIONS,
    GRANULARITY_OPTIONS
} from "../../config/reportConfig.js";
import { toTitleCase } from "../../utils/StringUtils.js";
import ReportSelect from "./ReportSelect.jsx";

export default function ReportFilters({
      period,
      granularity,
      onPeriodChange,
      onGranularityChange
    }) {

    return (
        <div className="flex flex-wrap items-end gap-6">
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="report-period"
                    className="text-sm font-medium text-gray-700"
                >
                    Period
                </label>

                <ReportSelect
                    id="report-period"
                    value={period}
                    onChange={onPeriodChange}
                    options={PERIOD_OPTIONS.map(option => ({
                        value: option,
                        label: toTitleCase(option.toLowerCase())
                    }))}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="report-granularity"
                    className="text-sm font-medium text-gray-700"
                >
                    Group by
                </label>

                <ReportSelect
                    id="report-granularity"
                    value={granularity}
                    onChange={onGranularityChange}
                    options={GRANULARITY_OPTIONS[period].map(option => ({
                        value: option,
                        label: toTitleCase(option.toLowerCase())
                    }))}
                />
            </div>
        </div>
    );
}