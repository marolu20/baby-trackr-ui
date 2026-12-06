import { Tabs, TabItem } from "flowbite-react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { GiBabyBottle, GiNightSleep } from "react-icons/gi";
import { TbDiaper } from "react-icons/tb";
import ReportFilters from "../components/reports/ReportFilters";
import { GRANULARITY_OPTIONS } from "../config/reportConfig";
import EmptyReportState from "../components/EmptyReportState.jsx";
import FeedingReport from "../components/reports/FeedingReport.jsx";
import SleepReport from "../components/reports/SleepReport.jsx";
import DiaperReport from "../components/reports/DiaperReport.jsx";
import HistoricalReport from "../components/reports/HistoricalReport.jsx";

const tabColors = [
    "border-blue-500 text-blue-500",
    "border-indigo-500 text-indigo-500",
    "border-emerald-500 text-emerald-500"
];

export default function ReportsPage() {
    const [activeTab, setActiveTab] = useState(0);
    const [period, setPeriod] = useState("WEEK");
    const [granularity, setGranularity] = useState("DAY");
    const { currentBaby } = useOutletContext();
    const babyId = currentBaby?.id;

    const handlePeriodChange = (newPeriod) => {
        setPeriod(newPeriod);

        const supportedOptions = GRANULARITY_OPTIONS[newPeriod];

        if (!supportedOptions.includes(granularity)) {
            setGranularity(supportedOptions[0]);
        }
    };

    const tabsTheme = {
        tablist: {
            tabitem: {
                variant: {
                    underline: {
                        active: {
                            on: `rounded-t-lg border-b-2 ${tabColors[activeTab]}`
                        }
                    }
                }
            }
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight sm:text-3xl">
                    Reports
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                    Track and understand your child's activity.
                </p>
            </div>

            {!currentBaby ? (
                    <EmptyReportState />
                ) : (
                <div className="flex flex-col gap-4">
                    <div className="mb-6">
                        <ReportFilters
                        period={period}
                        granularity={granularity}
                        onPeriodChange={handlePeriodChange}
                        onGranularityChange={setGranularity}
                    />
                    </div>

                    <Tabs
                        aria-label="Activity reports"
                        variant="underline"
                        theme={tabsTheme}
                        onActiveTabChange={setActiveTab}
                    >
                        <TabItem active title="Feeding" icon={GiBabyBottle}>
                            {activeTab === 0 && (
                                <div className="flex flex-col gap-6">
                                    <FeedingReport
                                        babyId={babyId}
                                        period={period}
                                        granularity={granularity}
                                    />

                                    <HistoricalReport
                                        babyId={babyId}
                                        activityType="FEEDING"
                                    />
                                </div>
                            )}
                        </TabItem>

                        <TabItem title="Sleep" icon={GiNightSleep}>
                            {activeTab === 1 && (
                                <div className="flex flex-col gap-6">
                                    <SleepReport
                                        babyId={babyId}
                                        period={period}
                                        granularity={granularity}
                                    />

                                    <HistoricalReport
                                        babyId={babyId}
                                        activityType="SLEEP"
                                    />
                                </div>
                            )}
                        </TabItem>

                        <TabItem title="Diaper" icon={TbDiaper}>
                            {activeTab === 2 && (
                                <div className="flex flex-col gap-6">
                                    <DiaperReport
                                        babyId={babyId}
                                        period={period}
                                        granularity={granularity}
                                    />

                                    <HistoricalReport
                                        babyId={babyId}
                                        activityType="DIAPER"
                                    />

                                </div>
                            )}
                        </TabItem>
                    </Tabs>
            </div>
            )}
        </div>
    );
}