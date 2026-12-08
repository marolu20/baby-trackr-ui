import { Label, Datepicker } from 'flowbite-react';
import { HiOutlineClock } from 'react-icons/hi';

export function DateTimeRangePicker({
    startDate,
    endDate,
    onDateTimeChange
}) {
    const formatTimeToString = (dateObj) => {
        return dateObj.toTimeString().slice(0, 5);
    };

    const now = new Date();

    const currentFormattedTime = formatTimeToString(now);

    const isStartToday =
        startDate.toDateString() === now.toDateString();

    const isEndToday =
        endDate.toDateString() === now.toDateString();

    const handleEndUpdate = (newDate, newTimeStr) => {
        if (!newDate) return;

        const updated = new Date(newDate);
        const [hours, minutes] = (newTimeStr || "00:00").split(":").map(Number);

        updated.setHours(hours, minutes, 0, 0);

        const currentTime = new Date();

        if (updated > currentTime) {
            updated.setTime(currentTime.getTime());
        }

        onDateTimeChange?.({
            start: startDate,
            end: updated
        });
    };

    const handleStartUpdate = (newDate, newTimeStr) => {
        if (!newDate) return;

        const updated = new Date(newDate);
        const [hours, minutes] = (newTimeStr || "00:00").split(":").map(Number);

        updated.setHours(hours, minutes, 0, 0);

        const currentTime = new Date();

        if (updated > currentTime) {
            updated.setTime(currentTime.getTime());
        }

        onDateTimeChange?.({
            start: updated,
            end: endDate
        });
    };


    return (
        <div className="w-full box-border">
            <style>{`
        input[type="time"]::-webkit-calendar-picker-indicator {
          background: none !important;
          display: none !important;
          -webkit-appearance: none !important;
        }
      `}</style>

            <div className="flex flex-col gap-4">

                <div>
                    <Label className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5 block">
                        Start Date & Time
                    </Label>
                    <div className="flex flex-row items-center gap-4 w-full">
                        <div className="flex-1 min-w-0">
                            <Datepicker
                                maxDate={now}
                                value={startDate}
                                onChange={(date) =>
                                    handleStartUpdate(date, formatTimeToString(startDate))
                                }
                            />
                        </div>

                        <div className="relative w-36 shrink-0">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <HiOutlineClock className="w-4 h-4 text-gray-400" />
                            </div>
                            <input
                                type="time"
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={formatTimeToString(startDate)}
                                onChange={(e) => handleStartUpdate(startDate, e.target.value)}
                                required
                                max={isStartToday ? currentFormattedTime : undefined}
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <Label className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5 block">
                        End Date & Time
                    </Label>
                    <div className="flex flex-row items-center gap-4 w-full">
                        <div className="flex-1 min-w-0">
                            <Datepicker
                                minDate={startDate}
                                maxDate={now}
                                value={endDate}
                                onChange={(date) =>
                                    handleEndUpdate(date, formatTimeToString(endDate))
                                }
                            />
                        </div>

                        <div className="relative w-36 shrink-0">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <HiOutlineClock className="w-4 h-4 text-gray-400" />
                            </div>
                            <input
                                type="time"
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={formatTimeToString(endDate)}
                                onChange={(e) => handleEndUpdate(endDate, e.target.value)}
                                required
                                max={isEndToday ? currentFormattedTime : undefined}
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default DateTimeRangePicker;
