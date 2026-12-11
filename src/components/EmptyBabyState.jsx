import { Button } from "flowbite-react";
import { HiOutlineUserAdd, HiPlus } from "react-icons/hi";

export function EmptyBabyState({ onCreateClick }) {
    return (
        <div className="flex min-h-[400px] w-full flex-col
            items-center justify-center rounded-xl
            border border-gray-200 bg-white p-6 text-center
            sm:p-8"
        >
            <div className="flex max-w-sm flex-col items-center">
                <div className="mb-4 flex h-16 w-16
                    items-center justify-center rounded-full
                    bg-blue-50 text-blue-600"
                >
                    <HiOutlineUserAdd className="h-8 w-8" />
                </div>

                <h2 className="text-lg font-semibold text-gray-900">
                    No child profiles yet
                </h2>

                <p className="mb-6 mt-2 text-sm
                    leading-relaxed text-gray-600"
                >
                    Add a child profile to start tracking
                    daily activities.
                </p>

                <Button
                    color="blue"
                    onClick={onCreateClick}
                    className="font-medium"
                >
                    <HiPlus className="mr-2 h-5 w-5" />
                    Add Child
                </Button>
            </div>
        </div>
    );
}

export default EmptyBabyState;