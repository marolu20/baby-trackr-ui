import { Navbar, Dropdown, Button, DropdownDivider, DropdownItem } from "flowbite-react";
import {
    HiPlus,
    HiChevronDown,
    HiMenu
} from "react-icons/hi";
import { LuBaby } from "react-icons/lu";

export function AppNavigationBar({
     babies,
     currentBaby,
     onBabyChange,
     onLogEvent,
     onMenuClick,
     onAddBaby
}) {
    return (
        <Navbar
            fluid
            className="bg-white border-b border-gray-100 shadow-sm px-4 py-3 lg:px-6"
        >
            <div className="grid w-full grid-cols-2 items-center gap-3 md:flex md:justify-between">
                <div className="col-start-1 row-start-1 flex items-center gap-1 md:hidden">
                    <button
                        type="button"
                        onClick={onMenuClick}
                        aria-label="Open navigation menu"
                        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                    >
                        <HiMenu className="h-6 w-6" />
                    </button>

                    <span className="text-base font-bold text-gray-900">
                        BabyTracker
                    </span>
                </div>
                <div className="col-start-1 row-start-2 flex min-w-0 items-center gap-2">
                    <Dropdown
                        label={
                            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-slate-50 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                                <LuBaby className="h-4 w-4 text-blue-600" />
                                <span>
                                    <span className="hidden lg:inline">
                                        Current Child:{" "}
                                    </span>
                                        {currentBaby?.firstName || "Select Child"}
                                </span>
                                <HiChevronDown className="h-4 w-4 text-gray-400" />
                            </div>
                        }
                        inline
                        arrowIcon={false}
                    >
                        {babies.map((baby) => (
                            <DropdownItem
                                key={baby.id}
                                onClick={() => onBabyChange(baby)}
                            >
                                {baby.firstName}
                            </DropdownItem>

                        ))}
                        <DropdownDivider />
                            <DropdownItem onClick={onAddBaby}
                                className="text-blue-600 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20"
                            >
                                + Add New Child
                            </DropdownItem>
                        <DropdownDivider />
                    </Dropdown>
                </div>

                <div className="col-start-2 row-start-2 flex justify-end md:ml-auto">
                    <Button
                        color="blue"
                        size="sm"
                        className="whitespace-nowrap shadow-sm shadow-blue-500/10 font-medium"
                        onClick={onLogEvent}
                    >
                        <HiPlus className="mr-1.5 h-4 w-4" />
                        Log Event
                    </Button>
                </div>
            </div>
        </Navbar>
    );
}
export default AppNavigationBar;
