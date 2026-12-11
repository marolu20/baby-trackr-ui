import { Link } from "react-router-dom";
import { LuBaby } from "react-icons/lu";
import { HiOutlineCalendar, HiChevronRight } from "react-icons/hi";
import { getAgeDisplay } from "../utils/AgeUtils.js";
import { formatDate } from "../utils/DateUtils.js";

export default function ChildProfileCard({ baby }) {
    const age = getAgeDisplay(baby);

    const ageLabel = age === "Newborn" || age === "Age unavailable"
        ? age
        : `${age.toLowerCase()} old`;
    return (
        <Link
            to={`/babies/${baby.id}`}
            className="group flex h-full min-w-0 flex-col gap-4
                rounded-xl border border-gray-200 bg-white p-5
                transition-colors duration-200
                hover:border-blue-300
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-blue-600"
        >
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0
                    items-center justify-center rounded-full
                    bg-blue-50 text-blue-600"
                >
                    <LuBaby className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                    <h2 className="break-words text-base
                        font-semibold text-gray-900"
                    >
                        {baby.firstName} {baby.lastName}
                    </h2>

                    <p className="mt-1 text-sm text-gray-600">
                        {ageLabel}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2
                text-sm text-gray-600"
            >
                <HiOutlineCalendar
                    className="h-4 w-4 shrink-0 text-gray-500"
                />

                <span>
                    Born {formatDate(baby.birthDate)}
                </span>
            </div>

            <div className="mt-auto flex items-center
                justify-between border-t border-gray-200 pt-3"
            >
                <span className="text-sm font-medium text-blue-600">
                    View profile
                </span>

                <HiChevronRight className="h-5 w-5 text-blue-600" />
            </div>
        </Link>
    );
}