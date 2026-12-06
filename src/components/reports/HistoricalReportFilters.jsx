import ReportSelect from "./ReportSelect.jsx";
import { HISTORICAL_PERIOD_OPTIONS } from "../../config/reportConfig.js";
import { toTitleCase } from "../../utils/StringUtils.js";
import { Datepicker } from "flowbite-react";
import { toDateObject, toDateString } from "../../utils/DateUtils.js";

export default function HistoricalReportFilters({
    period,
    date,
    startDate,
    endDate,
    onPeriodChange,
    onDateChange,
    onStartDateChange,
    onEndDateChange,
    today
    }) {
    const periodOptions = HISTORICAL_PERIOD_OPTIONS.map(option => {
        return {
            value: option,
            label: toTitleCase(option.toLowerCase())
        };
    });

    return (
        <div className="flex flex-wrap items-end gap-4">
            <div>
                <label
                    htmlFor="historical-period"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Period
                </label>

                <ReportSelect
                    label=""
                    placeholder="Select a date"
                    id="historical-period"
                    value={period}
                    onChange={onPeriodChange}
                    options={periodOptions}
                    ariaLabel="Historical report period"
                />
            </div>
            {period === "CUSTOM" ? (
                <>
                    <div>
                        <label
                            htmlFor="historical-start-date"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Start Date
                        </label>

                        <Datepicker
                            label=""
                            placeholder="Select a date"
                            id="historical-start-date"
                            value={toDateObject(startDate)}
                            onChange={selectedDate => {
                                onStartDateChange(toDateString(selectedDate))
                            }}
                            maxDate={toDateObject(endDate || today)}
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="historical-end-date"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            End Date
                        </label>

                        <Datepicker
                            label=""
                            placeholder="Select a date"
                            id="historical-end-date"
                            value={toDateObject(endDate)}
                            onChange={selectedDate => {
                                console.log("Selected end date:", selectedDate);
                                console.log("Converted end date:", toDateString(selectedDate));
                                onEndDateChange(toDateString(selectedDate));
                            }}
                            minDate={toDateObject(startDate) ?? undefined}
                            maxDate={toDateObject(today)}
                        />
                    </div>
                </>
            ) : (
                <div>
                    <label
                        htmlFor="historical-date"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Ending Date
                    </label>

                    <Datepicker
                        key={date ? "selected" : "empty"}
                        id="historical-date"
                        value={toDateObject(date)}
                        onChange={selectedDate => onDateChange(toDateString(selectedDate))}
                        maxDate={toDateObject(today)}
                    />
                </div>
            )}

        </div>
    );
}
