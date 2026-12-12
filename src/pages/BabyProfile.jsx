import { useState } from "react"
import { Link, useNavigate, useOutletContext } from "react-router-dom"
import { Card } from "flowbite-react";
import { Button } from "flowbite-react";
import { LuBaby } from "react-icons/lu";
import {
    HiOutlinePencil,
    HiOutlineClipboardList,
    HiChevronRight
} from "react-icons/hi";
import { ProfileField } from "../components/ProfileField.jsx"
import { formatDate } from "../utils/DateUtils.js";
import { BabyFormModal } from "../components/modals/BabyFormModal.jsx"
import { DeleteBabyModal } from "../components/modals/DeleteBabyModal.jsx";
import { getAgeDisplay } from "../utils/AgeUtils.js";

export function BabyProfile({baby, loadBaby}) {

    const [editOpen, setEditOpen ] = useState(false)
    const [deleteOpen, setDeleteOpen ] = useState(false)
    const navigate = useNavigate()
    const { loadBabies } = useOutletContext();

    if (!baby) {
        return (
            <div className="min-h-screen rounded-xl bg-slate-50 p-8 flex items-center justify-center">
                <p className="text-gray-500 font-medium">Retrieving profile data...</p>
            </div>
        );
    }

    const age = getAgeDisplay(baby);

    const ageLabel = age === "Newborn" || age === "Age unavailable"
        ? age
        : `${age.toLowerCase()} old`;

    return (
        <div className="w-full max-w-3xl space-y-6">
            <Card className="w-full rounded-xl border border-gray-200 bg-white shadow-sm">
                <header className="flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 sm:h-20 sm:w-20">
                            <LuBaby className="h-8 w-8 sm:h-10 sm:w-10" />
                        </div>

                        <div className="min-w-0">
                            <h1 className="break-words text-2xl
                        font-semibold text-gray-900"
                            >
                                {baby.firstName} {baby.lastName}
                            </h1>

                            <p className="mt-1 text-sm text-gray-600">
                                {ageLabel}
                            </p>
                        </div>
                    </div>
                    <Button
                        color="blue"
                        className="shrink-0 self-start font-medium sm:self-center"
                        onClick={() => setEditOpen(true)}
                    >
                        <HiOutlinePencil className="mr-2 h-4 w-4" />
                        Edit Profile
                    </Button>
            </header>


                <section className="space-y-5">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Personal Information
                    </h2>

                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                        <ProfileField
                            label="Full name"
                            value={`${baby.firstName} ${baby.lastName}`}
                        />

                        <ProfileField
                            label="Nickname"
                            value={baby.nickname || "N/A"}
                        />

                        <ProfileField
                            label="Birthday"
                            value={formatDate(baby.birthDate)}
                        />

                        <ProfileField
                            label="Gender"
                            value={baby.sex.charAt(0) +
                                baby.sex.slice(1).toLowerCase()}
                        />

                        <ProfileField
                            label="Age"
                            value={ageLabel}
                        />
                    </div>
                </section>

                <Link
                    to={`/activity?babyId=${baby.id}`}
                    className="group flex items-center gap-3
                        rounded-lg border-t border-gray-200 pt-4
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-blue-600"
                >
                    <HiOutlineClipboardList
                        className="h-5 w-5 shrink-0 text-blue-600"
                        aria-hidden="true"
                    />

                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-blue-600
                            group-hover:text-blue-700">
                            View Activity History
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            View and manage recorded activities.
                        </p>
                    </div>

                    <HiChevronRight
                        className="h-5 w-5 shrink-0 text-blue-600"
                        aria-hidden="true"
                    />
                </Link>
            </Card>

            <section className="flex flex-col gap-4 rounded-xl border border-gray-200
                bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
        <div className="min-w-0">
            <h2 className="text-base font-semibold text-gray-900">
                Delete Profile
            </h2>

            <p className="mt-1 text-sm text-gray-600">
                Permanently remove this child profile.
            </p>
        </div>

        <button
            type="button"
            className="shrink-0 self-start rounded-lg
                    border border-red-300 px-4 py-2.5
                    text-sm font-medium text-red-600
                    transition-colors hover:bg-red-50
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-red-600
                    sm:self-center"
            onClick={() => setDeleteOpen(true)}
        >
            Delete Profile
        </button>
    </section>

    <BabyFormModal
        mode="edit"
        baby={baby}
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSaved={loadBaby}
    />

    <DeleteBabyModal
        baby={baby}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDeleted={async () => {
            await loadBabies();
            navigate("/babies");
        }}
    />
        </div>

);
}

export default BabyProfile;
