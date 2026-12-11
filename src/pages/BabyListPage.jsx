import { Button, Spinner } from "flowbite-react";
import { HiPlus } from "react-icons/hi";
import { useOutletContext } from "react-router-dom";
import EmptyBabyState from "../components/EmptyBabyState";
import ChildProfileCard from "../components/ChildProfileCard.jsx";

export function BabyListPage() {

    const {
        babies,
        babiesLoading,
        babiesError,
        loadBabies,
        handleAddBaby
    } = useOutletContext();

    function renderContent() {
        if (babiesLoading) {
            return (
                <div className="flex min-h-[300px] flex-col
                items-center justify-center gap-3"
                >
                    <Spinner aria-label="Loading child profiles" />

                    <p className="text-sm text-gray-500">
                        Loading profiles...
                    </p>
                </div>
            );
        }

        if (babiesError) {
            return (
                <div className="flex min-h-[300px] flex-col
                items-center justify-center gap-3
                rounded-xl border border-gray-200
                bg-white p-6 text-center"
                >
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
                <EmptyBabyState onCreateClick={handleAddBaby} />
            );
        }

        return (
            <>
                <p className="text-sm text-gray-500">
                    {babies.length} {babies.length === 1
                    ? "profile"
                    : "profiles"}
                </p>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {babies.map((baby) => (
                        <ChildProfileCard
                            key={baby.id}
                            baby={baby}
                        />
                    ))}
                </div>
            </>
        );
    }

    if (babiesLoading) {
        return (
            <div className="flex min-h-[300px] flex-col
                items-center justify-center gap-3">

                <Spinner aria-label="Loading baby profiles" />

                <p className="text-sm text-gray-500">
                    Loading profiles...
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

                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load baby profiles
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
            <EmptyBabyState onCreateClick={handleAddBaby} />
        );
    }

    return (
        <div className="max-w-7xl space-y-6">
            <header className="flex flex-wrap items-center
            justify-between gap-4"
            >
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Child Profiles
                    </h1>

                    <p className="mt-1 text-sm text-gray-600">
                        View and manage child profiles.
                    </p>
                </div>

                {!babiesLoading && !babiesError && babies.length > 0 && (
                    <Button
                        color="blue"
                        className="font-medium"
                        onClick={handleAddBaby}
                    >
                        <HiPlus className="mr-2 h-5 w-5" />
                        Add Child
                    </Button>
                )}
            </header>

            {renderContent()}
        </div>
    );
}

export default BabyListPage;
