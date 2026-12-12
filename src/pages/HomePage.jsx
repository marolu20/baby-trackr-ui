import { useOutletContext, Link } from "react-router-dom";
import { Button, Spinner } from "flowbite-react";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { FiBarChart2 } from "react-icons/fi";
import { HiChevronRight } from "react-icons/hi";
import HomeWelcomeState from "../components/home/HomeWelcomeState.jsx";
import BabyProfileCard from "../components/home/BabyProfileCard.jsx";
import { useState, useEffect } from "react";
import { getDashboard, getDailyAverages } from "../api/dashboardApi.js";
import DailyActivitySummary from "../components/home/DailyActivitySummary.jsx";
import DailyAveragesSummary from "../components/home/DailyAveragesSummary.jsx";
import ActivityHighlights from "../components/home/ActivityHighlights.jsx";

export default function HomePage() {

    const {
        currentBaby,
        babies,
        babiesLoading,
        babiesError,
        loadBabies,
        handleAddBaby
    } = useOutletContext();

    const [dashboard, setDashboard] = useState(null);
    const [dashboardLoading, setDashboardLoading] = useState(false);
    const [dashboardError, setDashboardError] = useState(null);
    const [dashboardBabyId, setDashboardBabyId] = useState(null);
    const [dashboardRetryCount, setDashboardRetryCount] = useState(0);

    const babyId = currentBaby?.id;
    const createdOn = currentBaby?.createdOn;

    const [dailyAverages, setDailyAverages] = useState(null);
    const [dailyAveragesLoading, setDailyAveragesLoading] = useState(false);
    const [dailyAveragesError, setDailyAveragesError] = useState(null);
    const [dailyAveragesBabyId, setDailyAveragesBabyId] = useState(null);
    const [dailyAveragesRefreshCount, setDailyAveragesRefreshCount] = useState(0);

    useEffect(() => {

        if (babiesLoading || babiesError || babyId == null) {
            return;
        }

        let ignore = false;

        async function loadDashboard() {

            setDashboardLoading(true);
            setDashboardError(null);
            setDashboard(null);
            setDashboardBabyId(babyId);

            try {
                const data = await getDashboard(babyId);

                console.log("Dashboard response:", data);

                console.log("Last activity data:", {
                    lastFeeding: data.lastFeeding,
                    lastSleep: data.lastSleep,
                    lastDiaper: data.lastDiaper
                });

                if (!ignore) {
                    setDashboard(data);
                }

            } catch (error) {

                if (!ignore) {
                    console.error("Unable to load dashboard:", error);
                    setDashboardError("Unable to load daily activity.");
                }

            } finally {

                if (!ignore) {
                    setDashboardLoading(false);
                }

            }
        }

        loadDashboard();

        return () => {
            ignore = true;
        };

    }, [
        babyId,
        babiesLoading,
        babiesError,
        dashboardRetryCount
    ]);

    useEffect(() => {

        if (babiesLoading || babiesError || babyId == null) {
            return;
        }

        let ignore = false;

        async function loadDailyAverages() {

            setDailyAveragesLoading(true);
            setDailyAveragesError(null);
            setDailyAverages(null);
            setDailyAveragesBabyId(babyId);

            try {

                const data = await getDailyAverages(
                    babyId,
                    createdOn
                );

                if (!ignore) {
                    setDailyAverages(data);
                }

            } catch (error) {

                if (!ignore) {

                    console.error(
                        "Unable to load daily averages:",
                        error
                    );

                    setDailyAveragesError(
                        "Unable to load daily averages."
                    );

                }

            } finally {

                if (!ignore) {
                    setDailyAveragesLoading(false);
                }

            }

        }

        loadDailyAverages();

        return () => {
            ignore = true;
        };

    }, [
        babyId,
        createdOn,
        babiesLoading,
        babiesError,
        dailyAveragesRefreshCount
    ]);

    useEffect(() => {

        if (babiesLoading || babiesError || babyId == null) {
            return;
        }

        let refreshTimeout = null;

        function handleEventDataChanged() {

            clearTimeout(refreshTimeout);

            refreshTimeout = setTimeout(() => {
                setDashboardRetryCount(count => count + 1);
                setDailyAveragesRefreshCount(count => count + 1);
            }, 5000);

        }

        window.addEventListener(
            "eventDataChanged",
            handleEventDataChanged
        );

        return () => {

            window.removeEventListener(
                "eventDataChanged",
                handleEventDataChanged
            );

            clearTimeout(refreshTimeout);

        };

    }, [babyId, babiesLoading, babiesError]);

    function renderDashboard() {
        if (dashboardLoading || dashboardBabyId !== babyId) {
            return(
                <div className="flex min-h-[200px] items-center justify-center">
                    <Spinner aria-label="Loading daily activity" />
                </div>
            );
    }

    if (dashboardError) {
        return (
            <div className="flex flex-col items-center
                gap-3 rounded-xl border
                border-gray-200 bg-white
                p-6 text-center">

                <HiOutlineExclamationCircle
                    className="h-8 w-8 text-red-500"
                />

                <p className="text-sm text-gray-500">
                    {dashboardError}
                </p>

                <Button
                    color="blue"
                    onClick={() =>
                        setDashboardRetryCount(count => count + 1)
                    }
                >
                    Retry
                </Button>

            </div>
        );
    }

    if (!dashboard) return null;

    return (
        <DailyActivitySummary dashboard={dashboard} />
    );
}

    function renderDailyAverages() {

        if (
            dailyAveragesLoading ||
            dailyAveragesBabyId !== babyId
        ) {
            return (
                <div className="flex min-h-[200px] items-center justify-center">
                    <Spinner aria-label="Loading daily averages" />
                </div>
            );
        }

        if (dailyAveragesError) {
            return (
                <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-6 text-center">

                    <HiOutlineExclamationCircle
                        className="h-8 w-8 text-red-500"
                    />

                    <p className="text-sm text-gray-500">
                        {dailyAveragesError}
                    </p>

                    <Button
                        color="blue"
                        onClick={() =>
                            setDailyAveragesRefreshCount(
                                count => count + 1
                            )
                        }
                    >
                        Retry
                    </Button>

                </div>
            );
        }

        if (!dailyAverages) {
            return (
                <div className="rounded-xl border border-gray-200 bg-white p-6 text-center">

                    <h2 className="font-semibold text-gray-900">
                        Not enough data yet
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Daily averages will become available
                        after the first completed day.
                    </p>

                </div>
            );
        }

        return (
            <DailyAveragesSummary dailyAverages={dailyAverages} />
        );
    }

    function renderActivityHighlights() {

        if (
            dashboardLoading ||
            dashboardError ||
            dashboardBabyId !== babyId ||
            !dashboard
        ) {
            return null;
        }

        return (
            <ActivityHighlights
                longestSleep={dashboard.longestSleep}
                allTimeSleepRecord={dashboard.allTimeSleepRecord}
            />
        );
    }

    function renderReportsLink() {

        return (
            <Link
                to={`/reports?babyId=${babyId}`}
                className="flex items-center gap-3
                       rounded-xl border border-gray-200
                       bg-white p-5 transition-colors
                       hover:border-blue-200
                       hover:bg-blue-50
                       focus-visible:outline
                       focus-visible:outline-2
                       focus-visible:outline-offset-2
                       focus-visible:outline-blue-600"
            >

                <div className="flex h-11 w-11 shrink-0
                            items-center justify-center
                            rounded-lg bg-blue-50">

                    <FiBarChart2
                        className="h-6 w-6 text-blue-600"
                    />

                </div>

                <div className="min-w-0 flex-1">

                    <h3 className="text-base font-semibold text-gray-900">
                        Explore Detailed Reports
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        View historical activity, trends and
                        detailed breakdowns.
                    </p>

                </div>

                <HiChevronRight
                    className="h-5 w-5 shrink-0 text-gray-500"
                />

            </Link>
        );
    }

    function renderContent() {

        if (babiesLoading) {
            return (
                <div className="flex min-h-[300px] flex-col
                    items-center justify-center gap-3">
                    <Spinner aria-label="Loading baby profiles" />

                    <p className="text-sm text-gray-600">
                        Loading baby profiles...
                    </p>
                </div>
            );
        }

        if (babiesError) {
            return (
                <div className="flex min-h-[300px] flex-col
                    items-center justify-center gap-3
                    rounded-xl border border-gray-200
                    bg-white p-6 text-center">

                    <HiOutlineExclamationCircle
                        className="h-10 w-10 text-red-500"
                    />

                    <h2 className="text-lg font-semibold text-gray-900">
                        Unable to load child profiles
                    </h2>

                    <p className="text-sm text-gray-500">
                        Please try again.
                    </p>

                    <Button color="blue" onClick={loadBabies}>
                        Retry
                    </Button>
                </div>
            );
        }

        if (babies.length === 0) {
            return (
                <HomeWelcomeState
                    onCreateClick={handleAddBaby}
                />

            );
        }

        if (!currentBaby) {
            return (
                <div className="flex min-h-[300px] flex-col
                    items-center justify-center gap-2
                    rounded-xl border border-gray-200
                    bg-white p-6 text-center">

                    <h2 className="text-lg font-semibold text-gray-900">
                        Select a Baby
                    </h2>

                    <p className="text-sm text-gray-600">
                        Choose a baby from the navigation bar
                        to view their daily activity.
                    </p>
                </div>
            );
        }

        return (
            <>
                <BabyProfileCard baby={currentBaby} />
                 {renderDashboard()}
                 {renderDailyAverages()}
                 {renderActivityHighlights()}
                 {renderReportsLink()}
            </>
        );
    }

    return (
        <div className="mx-auto w-full min-w-0 max-w-7xl space-y-6">

            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Home
                </h1>

                <p className="mt-1 text-sm text-gray-600">
                    A snapshot of your baby's daily activity.
                </p>
            </div>

            {renderContent()}

        </div>
    );
}