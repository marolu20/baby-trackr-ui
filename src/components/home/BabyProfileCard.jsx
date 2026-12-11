import { Link } from "react-router-dom";
import { LuBaby } from "react-icons/lu";
import { HiChevronRight } from "react-icons/hi";
import { getAgeDisplay } from "../../utils/AgeUtils.js";

export default function BabyProfileCard({ baby }) {

    if (!baby) return null;

    const sex = baby.sex
        ? baby.sex.charAt(0) + baby.sex.slice(1).toLowerCase()
        : "Not specified";

    const age = getAgeDisplay(baby);

    const ageDisplay =
        !age || age === "Age unavailable"
            ? "Age unavailable"
            : age === "Newborn"
                ? "Newborn"
                : `${age.toLowerCase()} old`;

    return (
        <div className="flex flex-col gap-4 rounded-xl
                        border border-gray-200 bg-white
                        p-4 shadow-sm sm:flex-row
                        sm:items-center sm:justify-between">

            <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-14 w-14 shrink-0
                                items-center justify-center
                                rounded-full bg-blue-50">

                    <LuBaby className="h-8 w-8 text-blue-600" />

                </div>

                <div className="min-w-0">

                    <h2 className="break-words text-lg
                                   font-semibold text-gray-900">
                        {baby.firstName} {baby.lastName}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        {sex} · {ageDisplay}
                    </p>

                </div>

            </div>

            <Link
                to={`/babies/${baby.id}`}
                className="flex shrink-0 items-center gap-1
                           self-end text-sm font-medium
                           text-blue-600 hover:text-blue-800
                           sm:self-auto"
            >
                View profile
                <HiChevronRight className="h-4 w-4" />
            </Link>

        </div>
    );
}