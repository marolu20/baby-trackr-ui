import { GiBabyBottle, GiNightSleep } from "react-icons/gi";
import { TbDiaper } from "react-icons/tb";
import DailyActivityCard from "./DailyActivityCard.jsx";
import {
    formatDuration,
    formatActivityTimestamp,
    formatActivityTimeRange,
    formatDate
} from "../../utils/DateUtils.js";

export default function DailyActivitySummary({ dashboard }) {

    if (!dashboard) return null;

    const {
        date,
        feed,
        sleep,
        diaper,
        lastFeedingData: lastFeeding,
        lastSleepData: lastSleep,
        lastDiaperData: lastDiaper
    } = dashboard;

    return (
        <section className="space-y-4">

            <div className="flex flex-wrap items-center
                            justify-between gap-2">

                <h2 className="text-lg font-semibold text-gray-900">
                    Today's Activity
                </h2>

                <p className="text-sm text-gray-500">
                    {formatDate(date)}
                </p>

            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                <DailyActivityCard
                    activityType="FEEDING"
                    title="Feeding"
                    icon={GiBabyBottle}
                    primaryValue={Number(feed.totalOunces.toFixed(1))}
                    primaryUnit="oz"
                    secondaryValue={`${feed.totalFeedings} ${
                        feed.totalFeedings === 1 ? "feeding" : "feedings"
                    }`}

                    lastActivityLabel="Last feeding"

                    lastActivityValue={
                        lastFeeding
                            ? `${Number(lastFeeding.feedingAmountOz.toFixed(1))} oz`
                            : null
                    }

                    lastActivityTime={
                        lastFeeding
                            ? formatActivityTimestamp(lastFeeding.timestamp)
                            : null
                    }

                    emptyMessage="No feedings recorded yet"
                />

                <DailyActivityCard
                    activityType="SLEEP"
                    title="Sleep"
                    icon={GiNightSleep}
                    primaryValue={formatDuration(sleep.totalSleepMinutes)}
                    secondaryValue={`${sleep.totalSleepSessions} ${
                        sleep.totalSleepSessions === 1 ? "session" : "sessions"
                    }`}
                    lastActivityLabel="Last sleep"
                    lastActivityValue={
                        lastSleep
                            ? formatDuration(lastSleep.sleepDurationMinutes)
                            : null
                    }
                    lastActivityTime={
                        lastSleep
                            ? formatActivityTimeRange(
                                lastSleep.startTime,
                                lastSleep.endTime
                            )
                            : null
                    }
                    emptyMessage="No sleep recorded yet"
                />

                <DailyActivityCard
                    className="md:col-span-2 xl:col-span-1"
                    activityType="DIAPER"
                    title="Diapers"
                    icon={TbDiaper}

                    primaryValue={diaper.totalDiaperChanges}
                    primaryUnit={
                        diaper.totalDiaperChanges === 1
                            ? "change"
                            : "changes"
                    }

                    secondaryValue={`${diaper.totalWetDiapers} wet ·
                    ${diaper.totalSolidDiapers} solid ·
                    ${diaper.totalMixedDiapers} mixed`}

                    lastActivityLabel="Last change"

                    lastActivityValue={
                        lastDiaper
                            ? lastDiaper.diaperType.charAt(0) +
                            lastDiaper.diaperType.slice(1).toLowerCase()
                            : null
                    }

                    lastActivityTime={
                        lastDiaper
                            ? formatActivityTimestamp(lastDiaper.timestamp)
                            : null
                    }

                    emptyMessage="No diaper changes recorded yet"
                />

            </div>

        </section>
    );
}