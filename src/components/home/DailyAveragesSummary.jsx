import { GiBabyBottle, GiNightSleep } from "react-icons/gi";
import { TbDiaper } from "react-icons/tb";
import DailyAverageCard from "./DailyAverageCard.jsx"
import {
    formatDuration,
    formatReportDate
} from "../../utils/DateUtils.js";

export default function DailyAveragesSummary({ dailyAverages }) {

    if (!dailyAverages) return null;

    const { range, averages } = dailyAverages;

    const {
        startDate,
        endDate,
        numberOfDays
    } = range;

    const {
        feeding,
        sleep,
        diaper
    } = averages;

    const averageOunces = feeding.averageOunces.toFixed(1);

    const averageFeedings = feeding.averageFeedings.toFixed(1);

    const averageSleepDuration = formatDuration(
        Math.round(sleep.averageSleepMinutes)
    );

    const averageDiaperChanges =
        diaper.averageDiaperChanges.toFixed(1);

    const averageWetDiapers =
        diaper.averageWetDiapers.toFixed(1);

    const averageSolidDiapers =
        diaper.averageSolidDiapers.toFixed(1);

    const averageMixedDiapers =
        diaper.averageMixedDiapers.toFixed(1);

    const periodDescription =
    `Based on the last ${numberOfDays} completed ${
        numberOfDays === 1 ? "day" : "days"
    }`;

return (
    <section className="space-y-4">

        <div className="flex flex-wrap items-center
                        justify-between gap-2">

            <div>
                <h2 className="text-lg font-semibold
                               text-gray-900">
                    Daily Averages
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    {periodDescription}
                </p>
            </div>

            <p className="text-sm text-gray-500">
                {startDate === endDate
                    ? formatReportDate(startDate)
                    : `${formatReportDate(startDate)} – ${formatReportDate(endDate)}`
                }
            </p>

        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

            <DailyAverageCard
                activityType="FEEDING"
                title="Feeding"
                icon={GiBabyBottle}
                primaryValue={averageOunces}
                primaryUnit="oz"
                hasActivity={feeding.hasActivity}
            >
                <div className="flex flex-wrap items-center justify-between gap-2">

                    <span className="text-sm text-gray-500">
                        Feedings per day
                    </span>

                    <span className="text-sm font-medium text-gray-900">
                        {averageFeedings}
                    </span>
                </div>
            </DailyAverageCard>

            <DailyAverageCard
                activityType="SLEEP"
                title="Sleep"
                icon={GiNightSleep}
                primaryValue={averageSleepDuration}
                hasActivity={sleep.hasActivity}
            />

            <DailyAverageCard
                className="md:col-span-2 xl:col-span-1"
                activityType="DIAPER"
                title="Diapers"
                icon={TbDiaper}
                primaryValue={averageDiaperChanges}
                primaryUnit={
                    Number(averageDiaperChanges) === 1
                        ? "change"
                        : "changes"
                }
                hasActivity={diaper.hasActivity}
            >
                <div className="space-y-1.5 text-sm">

                    <div className="flex items-center
                                    justify-between">
                        <span className="text-gray-500">
                            Wet
                        </span>

                        <span className="font-medium
                                         text-gray-900">
                            {averageWetDiapers}
                        </span>
                    </div>

                    <div className="flex items-center
                                    justify-between">
                        <span className="text-gray-500">
                            Solid
                        </span>

                        <span className="font-medium
                                         text-gray-900">
                            {averageSolidDiapers}
                        </span>
                    </div>

                    <div className="flex items-center
                                    justify-between">
                        <span className="text-gray-500">
                            Mixed
                        </span>

                        <span className="font-medium
                                         text-gray-900">
                            {averageMixedDiapers}
                        </span>
                    </div>

                </div>
            </DailyAverageCard>

        </div>

    </section>
);
}