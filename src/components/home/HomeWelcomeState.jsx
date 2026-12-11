import { Button } from "flowbite-react";
import { LuBaby } from "react-icons/lu";
import { HiPlus } from "react-icons/hi";
import { GiBabyBottle, GiNightSleep } from "react-icons/gi";
import { TbDiaper } from "react-icons/tb";

export default function HomeWelcomeState({ onCreateClick }) {
    return (
        <div className="flex min-h-[400px] flex-col items-center
                        justify-center rounded-xl border border-dashed
                        border-gray-200 bg-white px-6 py-10 text-center">

            <div className="mb-5 flex h-20 w-20 items-center
                            justify-center rounded-full bg-blue-50">
                <LuBaby className="h-10 w-10 text-blue-600" />
            </div>

            <h2 className="text-2xl font-semibold text-gray-900">
                Welcome to BabyTracker!
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500">
                Every little moment matters. Create your baby's profile
                to start tracking daily activities, discovering patterns,
                and keeping all those important moments in one place.
            </p>

            <Button
                color="blue"
                className="mt-6"
                onClick={onCreateClick}
            >
                <HiPlus className="mr-2 h-5 w-5" />
                Add Your First Baby
            </Button>

            <div className="mt-8 grid w-full max-w-lg grid-cols-1
                            gap-6 border-t border-gray-200 pt-6
                            sm:grid-cols-3">

                <div className="flex flex-col items-center gap-2">
                    <div className="flex h-10 w-10 items-center
                                    justify-center rounded-full bg-blue-50">
                        <GiBabyBottle className="h-5 w-5 text-blue-600" />
                    </div>

                    <h3 className="text-sm font-medium text-gray-700">
                        Feeding
                    </h3>

                    <p className="text-xs text-gray-500">
                        Track daily feedings
                    </p>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="flex h-10 w-10 items-center
                                    justify-center rounded-full bg-indigo-50">
                        <GiNightSleep className="h-5 w-5 text-indigo-600" />
                    </div>

                    <h3 className="text-sm font-medium text-gray-700">
                        Sleep
                    </h3>

                    <p className="text-xs text-gray-500">
                        Discover sleep patterns
                    </p>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="flex h-10 w-10 items-center
                                    justify-center rounded-full bg-emerald-50">
                        <TbDiaper className="h-5 w-5 text-emerald-600" />
                    </div>

                    <h3 className="text-sm font-medium text-gray-700">
                        Diapers
                    </h3>

                    <p className="text-xs text-gray-500">
                        Monitor diaper changes
                    </p>
                </div>

            </div>
        </div>
    );
}