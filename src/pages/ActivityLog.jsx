import { useState, useEffect } from "react";
import {
    HiOutlineClipboardList,
    HiOutlineSearch,
    HiOutlineExclamationCircle,
    HiDotsHorizontal,
    HiOutlinePencil,
    HiOutlineTrash
} from "react-icons/hi";
import { useOutletContext } from "react-router-dom";
import {
    Datepicker,
    Dropdown,
    DropdownItem,
    Pagination,
    Select,
    Spinner
} from "flowbite-react";
import getActivityIcon from "../utils/ActivityIcons.jsx";
import { formatActivityTime } from "../utils/DateUtils.js";
import { toTitleCase } from "../utils/StringUtils.js"
import { ENDPOINTS } from "../config/endpoints.js";
import EmptyBabyState from "../components/EmptyBabyState.jsx";
import EventFormModal from "../components/modals/EventFormModal.jsx";
import DeleteEventModal from "../components/modals/DeleteEventModal.jsx";

const activitySelectTheme = {
    field: {
        select: {
            withAddon: {
                off: "rounded-lg"
            },
            base: "bg-[position:right_1rem_center] pr-12"
        }
    }
};
const ACTIVITY_ICON_STYLES = {
    FEED: "border-blue-200 bg-blue-50 text-blue-600",
    SLEEP: "border-indigo-200 bg-indigo-50 text-indigo-600",
    DIAPER: "border-emerald-200 bg-emerald-50 text-emerald-600"
};

export function ActivityLog() {

    const [activityError, setActivityError] = useState(null);
    const [activity, setActivity] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applyAttempted, setApplyAttempted] = useState(false);
    const [selectedActivity, setSelectedActivity] = useState(null);
    const [activityAction, setActivityAction] = useState(null);

    const [selectedEvent, setSelectedEvent] = useState(null);
    const [eventLoading, setEventLoading] = useState(false);
    const [eventActionError, setEventActionError] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const {
        currentBaby,
        babies,
        babiesLoading,
        babiesError,
        loadBabies,
        handleAddBaby
    } = useOutletContext();

    const currentBabyId = currentBaby
        ? String(currentBaby.id)
        : null;

    const PAGE_SIZE = 20;
    const [pagination, setPagination] = useState({
        page: 1,
        pageSize: PAGE_SIZE,
        totalPages: 1,
        totalItems: 0
    })

    // What the user is currently selecting
    const [draftFilters, setDraftFilters] = useState(
        () => getDefaultFilters(currentBabyId)
    );

    // What is actually applied to the API
        const [appliedFilters, setAppliedFilters] = useState(
            () => getDefaultFilters(currentBabyId)
        );

    useEffect(() => {
        setDraftFilters(previous => ({
            ...previous,
            babyId: currentBabyId
        }));

        setAppliedFilters(previous => ({
            ...previous,
            babyId: currentBabyId
        }));

        setPagination(previous => ({
            ...previous,
            page: 1
        }));
    }, [currentBabyId]);

    const groupedActivities = groupActivitiesByDate(activity)

    const today = new Date();
    const todayDate = formatFilterDate(today);

    const dateRangeError = validateDateRange(
        draftFilters.startDate,
        draftFilters.endDate,
        todayDate
    );

    const isIncompleteDateRange =
        Boolean(draftFilters.startDate) !==
        Boolean(draftFilters.endDate);

    const showDateRangeError =
        Boolean(dateRangeError) &&
        (applyAttempted || !isIncompleteDateRange);

    async function loadActivity(page, filters) {
        setLoading(true);
        setActivityError(null);
        try {
            const params = new URLSearchParams();

            if (filters.babyId) {
                params.append("babyId", filters.babyId);
            }

            params.set("page", page);
            params.set("pageSize", PAGE_SIZE);
            params.set("sortBy", filters.sort);

            if (filters.type) {
                params.set("type", filters.type);
            }

            if (filters.startDate && filters.endDate) {
                params.set("startDate", filters.startDate);
                params.set("endDate", filters.endDate);
            }

            const url = `${ENDPOINTS.activity}?${params.toString()}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to load activity");
            }

            const result = await response.json();

            const totalPages = Math.max(1, result.totalPages ?? 1);

            if (page > totalPages) {
                setPagination(prev => ({
                    ...prev,
                    page: totalPages,
                    totalPages: totalPages,
                    totalItems: result.totalItems ?? 0
                }));

                return;
            }

            setActivity(result.data ?? []);

            setPagination(prev => ({
                ...prev,
                page: result.page ?? page,
                pageSize: result.pageSize ?? PAGE_SIZE,
                totalPages: totalPages,
                totalItems: result.totalItems ?? 0
            }));

        } catch (error) {
            console.error("Activity request failed:", error);
            setActivity([]);
            setActivityError("Unable to load activities.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (
            babiesLoading ||
            babiesError ||
            currentBabyId === null ||
            appliedFilters.babyId === null
        ) {
            return;
        }

        function refreshActivity() {
            loadActivity(pagination.page, appliedFilters);
        }

        refreshActivity();

        window.addEventListener(
            "eventDataChanged",
            refreshActivity
        );

        return () => {
            window.removeEventListener(
                "eventDataChanged",
                refreshActivity
            );
        };
    }, [
        babiesLoading,
        babiesError,
        currentBabyId,
        pagination.page,
        appliedFilters.babyId,
        appliedFilters.type,
        appliedFilters.startDate,
        appliedFilters.endDate,
        appliedFilters.sort
    ]);


    const onPageChange = (page) => {
        setPagination(prev => ({
            ...prev,
            page
        }));
    };

    async function handleEditActivity(event) {
        if (eventLoading) return;

        setSelectedActivity(event);
        setSelectedEvent(null);
        setActivityAction("edit");
        setEventActionError(null);
        setEventLoading(true);

        try {
            const response = await fetch(
                ENDPOINTS.event(event.babyId, event.eventId)
            );

            if (!response.ok) {
                throw new Error("Unable to retrieve event");
            }

            const data = await response.json();

            setSelectedEvent(data);

        } catch (error) {
            console.error("Event retrieval failed:", error);

            setEventActionError(
                "Unable to load this event. Please try again."
            );

            setSelectedActivity(null);
            setActivityAction(null);

        } finally {
            setEventLoading(false);
        }
    }

    function handleCloseActivityAction() {
        setSelectedActivity(null);
        setSelectedEvent(null);
        setActivityAction(null);
        setEventActionError(null);
    }

    function handleDeleteActivity(event) {
        if (eventLoading || isDeleting) return;

        setEventActionError(null);
        setSelectedEvent(null);
        setSelectedActivity(event);
        setActivityAction("delete");
    }

    async function deleteActivity(eventId) {
        if (!selectedActivity || isDeleting) return;

        if (eventId !== selectedActivity.eventId) return;

        setIsDeleting(true);
        setEventActionError(null);

        try {
            const response = await fetch(
                ENDPOINTS.event(
                    selectedActivity.babyId,
                    eventId
                ),
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Unable to delete event");
            }

            handleCloseActivityAction();

            window.dispatchEvent(
                new Event("eventDataChanged")
            );

        } catch (error) {
            console.error("Event deletion failed:", error);

            handleCloseActivityAction();

            setEventActionError(
                "Unable to delete this event. Please try again."
            );

        } finally {
            setIsDeleting(false);
        }
    }

    function handleApply() {
        setApplyAttempted(true);

        if (dateRangeError) {
            return;
        }

        setAppliedFilters(draftFilters);

        setPagination(prev => ({
            ...prev,
            page: 1
        }));

        setApplyAttempted(false);
    }

    function handleResetFilters() {
        const defaultFilters = getDefaultFilters(currentBabyId);

        setDraftFilters(defaultFilters);
        setAppliedFilters(defaultFilters);
        setApplyAttempted(false);

        setPagination(prev => ({
            ...prev,
            page: 1
        }));
    }

    const hasActiveFilters =
        appliedFilters.babyId !== currentBabyId ||
        Boolean(appliedFilters.type) ||
        Boolean(
            appliedFilters.startDate &&
            appliedFilters.endDate
    );

    if (babiesLoading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center gap-3">
                <Spinner aria-label="Loading child profiles" />
                <p className="text-sm text-gray-600">
                    Loading profiles...
                </p>
            </div>
        );
    }

    if (babiesError) {
        return (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load child profiles
                </h2>

                <p className="text-sm text-gray-600">
                    Please try again.
                </p>

                <button
                    type="button"
                    onClick={loadBabies}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Retry
                </button>
            </div>
        );
    }

    if (babies.length === 0) {
        return (
            <EmptyBabyState onCreateClick={handleAddBaby} />
        );
    }

    if (currentBabyId === null) {
        return (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-2 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    No child selected
                </h2>

                <p className="text-sm text-gray-600">
                    Select a child to view activity history.
                </p>
            </div>
        );
    }

    return(

        <div className="w-full min-w-0 max-w-7xl space-y-6">
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Activity Log
                    </h1>

                    <p className="text-sm text-gray-600">
                        View and manage recorded activities.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {babies.length > 1 && (
                            <div className="min-w-0 space-y-1.5">
                                <label
                                    htmlFor="activity-child"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Child
                                </label>

                                <Select
                                    id="activity-child"
                                    theme={activitySelectTheme}
                                    value={draftFilters.babyId ?? ""}
                                    disabled={
                                        babiesLoading ||
                                        !!babiesError ||
                                        currentBabyId === null
                                    }
                                    onChange={(event) =>
                                        setDraftFilters(prev => ({
                                            ...prev,
                                            babyId: event.target.value
                                        }))
                                    }
                                    className="w-full"
                                >
                                    <option value="">All children</option>

                                    {babies.map(baby => (
                                        <option
                                            key={baby.id}
                                            value={String(baby.id)}
                                        >
                                            {baby.firstName} {baby.lastName}
                                        </option>
                                    ))}
                                </Select>
                            </div>
                        )}

                        <div className="min-w-0 space-y-1.5">
                            <label
                                htmlFor="activity-type"
                                className="block text-sm font-medium text-gray-700"
                            >
                                Activity type
                            </label>

                            <Select
                                id="activity-type"
                                theme={activitySelectTheme}
                                value={draftFilters.type}
                                onChange={(event) =>
                                    setDraftFilters(prev => ({
                                        ...prev,
                                        type: event.target.value
                                    }))
                                }
                                className="w-full"
                            >
                                <option value="">All activities</option>
                                <option value="FEED">Feeding</option>
                                <option value="SLEEP">Sleep</option>
                                <option value="DIAPER">Diaper</option>
                            </Select>
                        </div>

                        <div className="min-w-0 space-y-1.5">
                            <label
                                htmlFor="activity-start-date"
                                className="block text-sm font-medium text-gray-700"
                            >
                                From
                            </label>

                            <Datepicker
                                key={draftFilters.startDate ? "start-selected" : "start-empty"}
                                id="activity-start-date"
                                value={parseFilterDate(draftFilters.startDate)}
                                maxDate={today}
                                onChange={(date) =>
                                    setDraftFilters(prev => ({
                                        ...prev,
                                        startDate: formatFilterDate(date)
                                    }))
                                }
                                placeholder="Select start date"
                                className="w-full"
                            />
                        </div>

                        <div className="min-w-0 space-y-1.5">
                            <label
                                htmlFor="activity-end-date"
                                className="block text-sm font-medium text-gray-700"
                            >
                                To
                            </label>

                            <Datepicker
                                key={draftFilters.endDate ? "end-selected" : "end-empty"}
                                id="activity-end-date"
                                value={parseFilterDate(draftFilters.endDate)}
                                maxDate={today}
                                minDate={
                                    parseFilterDate(draftFilters.startDate) ?? undefined
                                }
                                onChange={(date) =>
                                    setDraftFilters(prev => ({
                                        ...prev,
                                        endDate: formatFilterDate(date)
                                    }))
                                }
                                placeholder="Select end date"
                                className="w-full"
                            />
                        </div>
                    </div>

                    {showDateRangeError && (
                        <p role="alert" className="mt-3 text-sm text-red-600">
                            {dateRangeError}
                        </p>
                    )}

                    <div className="mt-5 flex flex-col gap-4 border-t border-gray-200 pt-4 sm:flex-row sm:items-end sm:justify-between">

                        <div className="space-y-1.5">
                            <label
                                htmlFor="activity-sort"
                                className="block text-sm font-medium text-gray-700"
                            >
                                Sort by
                            </label>

                            <Select
                                id="activity-sort"
                                theme={activitySelectTheme}
                                value={draftFilters.sort}
                                onChange={(event) =>
                                    setDraftFilters(prev => ({
                                        ...prev,
                                        sort: event.target.value
                                    }))
                                }
                                className="w-full sm:w-48"
                            >
                                <option value="timestamp,descending">
                                    Newest first
                                </option>
                                <option value="timestamp,ascending">
                                    Oldest first
                                </option>
                            </Select>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-3">
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                disabled={
                                    babiesLoading ||
                                    !!babiesError ||
                                    currentBabyId === null
                                }
                                className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Reset filters
                            </button>

                            <button
                                type="button"
                                onClick={handleApply}
                                disabled={Boolean(dateRangeError) && !isIncompleteDateRange}
                                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>

            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                {(eventLoading || isDeleting) && (
                    <div
                        role="status"
                        className="flex items-center gap-2 text-sm text-gray-600"
                    >
                        <Spinner size="sm" />
                        {isDeleting
                            ? "Deleting event..."
                            : "Loading event details..."}
                    </div>
                )}

                {eventActionError && (
                    <div
                        role="alert"
                        className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                        <span>{eventActionError}</span>

                        <button
                            type="button"
                            onClick={() => setEventActionError(null)}
                            className="shrink-0 font-medium hover:underline"
                        >
                            Dismiss
                        </button>
                    </div>
                )}
                    {loading || appliedFilters.babyId === null ? (
                        <div
                            role="status"
                            className="flex min-h-[200px] flex-col items-center justify-center gap-3 py-6"
                        >
                            <Spinner
                                size="lg"
                                aria-label="Loading activities"
                            />

                            <p className="text-sm text-gray-600">
                                Loading activities...
                            </p>
                        </div>
                    ) : activityError ? (
                        <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 py-6 text-center">

                            <div
                                className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600"
                                aria-hidden="true"
                            >
                                <HiOutlineExclamationCircle className="h-6 w-6" />
                            </div>

                            <div className="space-y-1">
                                <h2 className="text-base font-semibold text-gray-900">
                                    Unable to load activities
                                </h2>

                                <p className="text-sm text-gray-600">
                                    Please try again.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    loadActivity(pagination.page, appliedFilters)
                                }
                                className="rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                            >
                                Retry
                            </button>
                        </div>
                    ) : activity && activity.length > 0 ? (
                        <>
                            <div className="space-y-8">
                                {Object.entries(groupedActivities).map(([date, events]) => (
                                    <div key={date} className="space-y-4">

                                        <h2 className="text-sm font-semibold text-gray-700">
                                            {date}
                                        </h2>

                                        <ul className="space-y-3">
                                            {events.map((event, index) => (
                                                <li
                                                    key={event.eventId}
                                                    className="relative flex items-start gap-3 sm:gap-4"
                                                >
                                                    {/* Timeline connector */}
                                                    {index < events.length - 1 && (
                                                        <div
                                                            aria-hidden="true"
                                                            className="absolute bottom-[-12px] left-[17.5px] top-9 w-px bg-gray-200"
                                                        />
                                                    )}

                                                    {/* Activity icon */}
                                                    <div
                                                        className={`relative z-10 flex h-9 w-9 shrink-0
                                                            items-center justify-center rounded-full border
                                                            ${ACTIVITY_ICON_STYLES[event.type] ??
                                                                "border-gray-200 bg-gray-50 text-gray-600"}`}
                                                    >
                                                        {getActivityIcon(event)}
                                                    </div>

                                                    {/* Activity card */}
                                                    <div className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white p-3 sm:p-4">

                                                        {/* Activity title, time and actions */}
                                                        <div className="flex items-start justify-between gap-3">

                                                            <h3 className="min-w-0 break-words text-sm font-semibold text-gray-900">
                                                                {event.title}
                                                            </h3>

                                                            <div className="flex shrink-0 items-center gap-2">

                                                            <span className="text-xs font-medium text-gray-500">
                                                                {formatActivityTime(event.timestamp)}
                                                            </span>

                                                                <Dropdown
                                                                    inline
                                                                    arrowIcon={false}
                                                                    placement="bottom-end"
                                                                    label={
                                                                        <HiDotsHorizontal
                                                                            className="h-5 w-5 text-gray-500"
                                                                            aria-hidden="true"
                                                                        />
                                                                    }
                                                                    aria-label={`Actions for ${event.title}`}
                                                                >
                                                                    <DropdownItem
                                                                        icon={HiOutlinePencil}
                                                                        disabled={eventLoading || isDeleting}
                                                                        onClick={() => handleEditActivity(event)}
                                                                    >
                                                                        Edit
                                                                    </DropdownItem>

                                                                    <DropdownItem
                                                                        icon={HiOutlineTrash}
                                                                        className="text-red-600"
                                                                        disabled={eventLoading || isDeleting}
                                                                        onClick={() => handleDeleteActivity(event)}
                                                                    >
                                                                        Delete
                                                                    </DropdownItem>
                                                                </Dropdown>
                                                            </div>
                                                        </div>

                                                        {/* Child name */}
                                                        <p className="mt-1 break-words text-xs text-gray-500">
                                                            {event.babyFirstName}
                                                        </p>

                                                        {/* Activity details */}
                                                        <p className="mt-2 break-words text-sm text-gray-700">
                                                            {toTitleCase(event.description)}
                                                        </p>

                                                        {/* Existing notes */}
                                                        {event.notes?.trim() && (
                                                            <div className="mt-3 border-t border-gray-100 pt-3">
                                                                <p className="whitespace-pre-wrap break-words text-sm text-gray-600">
                                                                <span className="font-medium">
                                                                    Notes:
                                                                </span>{" "}
                                                                    {event.notes.trim()}
                                                                </p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            {pagination.totalPages > 1 && (
                                <div className="mt-8 border-t border-gray-100 pt-6">

                                {/* Mobile and smaller tablets */}
                                <div className="flex flex-col items-center gap-2 lg:hidden">
                                    <p className="text-sm text-gray-500">
                                        Page {pagination.page} of {pagination.totalPages}
                                    </p>

                                    <Pagination
                                        layout="navigation"
                                        currentPage={pagination.page}
                                        totalPages={pagination.totalPages}
                                        onPageChange={onPageChange}
                                        showIcons
                                    />
                                </div>

                                {/* Larger tablets and desktop */}
                                <div className="hidden justify-center lg:flex">
                                    <Pagination
                                        currentPage={pagination.page}
                                        totalPages={pagination.totalPages}
                                        onPageChange={onPageChange}
                                        showIcons
                                    />
                                </div>
                            </div>
                        )}
                        </>
                    ) : (
                        <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 py-6 text-center">

                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                                    hasActiveFilters
                                        ? "bg-gray-100 text-gray-500"
                                        : "bg-blue-50 text-blue-600"
                                }`}
                                aria-hidden="true"
                            >
                                {hasActiveFilters ? (
                                    <HiOutlineSearch className="h-6 w-6" />
                                ) : (
                                    <HiOutlineClipboardList className="h-6 w-6" />
                                )}
                            </div>

                            <div className="space-y-1">
                                <h2 className="text-base font-semibold text-gray-900">
                                    {hasActiveFilters
                                        ? "No matching activities"
                                        : "No activities recorded yet"}
                                </h2>

                                <p className="text-sm text-gray-600">
                                    {hasActiveFilters
                                        ? "Try adjusting your filters."
                                        : "Recorded activities will appear here."}
                                </p>
                            </div>

                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={handleResetFilters}
                                    className="rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                                >
                                    Reset filters
                                </button>
                            )}
                        </div>
                    )}
                </div>
            {/* Edit event modal */}
            {activityAction === "edit" &&
                selectedActivity &&
                selectedEvent && (
                    <EventFormModal
                        mode="edit"
                        babyId={selectedActivity.babyId}
                        event={selectedEvent}
                        open={true}
                        onClose={handleCloseActivityAction}
                    />
                )}

            {/* Delete event confirmation modal */}
            {activityAction === "delete" &&
                selectedActivity && (
                    <DeleteEventModal
                        show={true}
                        eventId={selectedActivity.eventId}
                        onClose={() => {
                            if (!isDeleting) {
                                handleCloseActivityAction();
                            }
                        }}
                        onSubmit={deleteActivity}
                    />
                )}
            </div>
    );
}
function validateDateRange(startDate, endDate, todayDate) {
    if (!startDate && !endDate) {
        return null;
    }

    if (!startDate || !endDate) {
        return "Select both a starting and ending date.";
    }

    if (startDate > todayDate || endDate > todayDate) {
        return "Dates cannot be in the future.";
    }

    if (startDate > endDate) {
        return "The ending date cannot be before the starting date.";
    }

    return null;
}

function parseFilterDate(value) {
    if (!value) return null;

    const [year, month, day] = value.split("-").map(Number);

    return new Date(year, month - 1, day);
}

function formatFilterDate(date) {
    if (!date) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getDefaultFilters(babyId) {
    return {
        babyId,
        type: "",
        startDate: "",
        endDate: "",
        sort: "timestamp,descending"
    };
}

function groupActivitiesByDate(activities) {
    return activities.reduce((groups, activity) => {
        const date = new Date(activity.timestamp);

        if (Number.isNaN(date.getTime())) {
            console.error("Invalid activity timestamp:", activity.timestamp);
            return groups;
        }

        const dateKey = date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        if (!groups[dateKey]) {
            groups[dateKey] = [];
        }

        groups[dateKey].push(activity);

        return groups;
    }, {});
}

export default ActivityLog;
