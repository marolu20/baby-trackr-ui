import { GiNightSleep } from "react-icons/gi";
import { FiClock, FiAward } from "react-icons/fi";
import {
    formatDuration,
    formatActivityTimeRange
} from "../../utils/DateUtils.js";

function SleepHighlightRow({
   title,
   description,
   icon: Icon,
   sleepSession,
   emptyMessage
}) {
    return (
        <div className="flex min-w-0 items-start gap-3">

            <Icon className="mt-1 h-5 w-5 shrink-0
                             text-indigo-500" />

            <div className="flex min-w-0 flex-1 flex-col
                            gap-2 sm:flex-row
                            sm:items-center
                            sm:justify-between">

                <div className="min-w-0">

                    <h4 className="font-semibold text-gray-900">
                        {title}
                    </h4>

                    <p className="mt-1 text-xs text-gray-500">
                        {description}
                    </p>

                    {sleepSession ? (
                        <p className="mt-2 text-sm text-gray-600">
                            {formatActivityTimeRange(
                                sleepSession.startTime,
                                sleepSession.endTime
                            )}
                        </p>
                    ) : (
                        <p className="mt-2 text-sm italic
                                      text-gray-500">
                            {emptyMessage}
                        </p>
                    )}

                </div>

                {sleepSession && (
                    <p className="shrink-0 text-2xl
                                  font-bold text-gray-900">
                        {formatDuration(
                            sleepSession.sleepDurationMinutes
                        )}
                    </p>
                )}

            </div>

        </div>
    );
}

export default function ActivityHighlights({
   longestSleep,
   allTimeSleepRecord
}) {

    return (
        <section className="space-y-4">

            <h2 className="text-lg font-semibold
                           text-gray-900">
                Activity Highlights
            </h2>

            <div className="flex flex-col gap-4 rounded-xl border
                border-indigo-200 bg-indigo-50 p-4 sm:p-5">

                <div className="flex items-center gap-2">

                    <GiNightSleep
                        className="h-6 w-6 shrink-0 text-indigo-600"
                    />

                    <h3 className="font-semibold text-indigo-600">
                        Sleep Highlights
                    </h3>

                </div>

                <SleepHighlightRow
                    title="Longest sleep"
                    description="Last 7 completed days"
                    icon={FiClock}
                    sleepSession={longestSleep}
                    emptyMessage="No sleep recorded in the last 7 completed days."
                />

                <div className="border-t border-indigo-200" />

                <SleepHighlightRow
                    title="All-time sleep record"
                    description="Since tracking began"
                    icon={FiAward}
                    sleepSession={allTimeSleepRecord}
                    emptyMessage="No sleep recorded yet."
                />

            </div>

        </section>
    );
}