import {
    HiOutlineHome,
    HiOutlineUser,
    HiOutlineClipboardList,
    HiOutlineChartBar,
    HiOutlineInformationCircle,
    HiX
} from "react-icons/hi";
import { LuBaby } from "react-icons/lu";
import { useLocation, Link } from "react-router-dom";

export function AppSideBar({ open, onClose }) {
    const location = useLocation();
    const currentPath = location.pathname;

    const isActivePath = (path) => {
        return currentPath === path ||
            currentPath.startsWith(`${path}/`);
    };

    const getLinkClass = (path) => {
        const baseClass = "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 w-full";
        const activeClass = "bg-blue-50 text-blue-600 font-semibold";
        const inactiveClass = "text-gray-600 hover:bg-gray-100 hover:text-gray-900";
        return `${baseClass} ${isActivePath(path) ? activeClass : inactiveClass}`;
    };

    return (
        <>
            {open && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 md:hidden"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    w-64 shrink-0 bg-white
                    border-r border-gray-200
                    px-4 py-6
                    flex flex-col justify-between
                    overflow-y-auto
                    transition-transform duration-300
                    ${open ? "translate-x-0 visible" : "-translate-x-full invisible"}
                    md:static md:translate-x-0 md:visible
                `}
            >
                <div>
                    <div className="flex items-center gap-2.5 px-4 mb-8">
                        <div
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
                            <LuBaby className="h-5 w-5"/>
                        </div>
                        <span className="text-lg font-bold text-gray-900 tracking-tight">
                        BabyTracker
                    </span>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close navigation menu"
                            className="ml-auto shrink-0 rounded-lg p-1 text-gray-500 hover:bg-gray-100 md:hidden"
                        >
                            <HiX className="h-5 w-5"/>
                        </button>
                    </div>

                    <nav className="space-y-1.5">
                        <Link
                            to="/home"
                            className={getLinkClass("/home")}
                            aria-current={currentPath === "/home" ? "page" : undefined}
                            onClick={onClose}
                        >
                            <HiOutlineHome className="h-5 w-5 opacity-80"/>
                            <span>Home</span>
                        </Link>

                        <Link
                            to="/babies"
                            className={getLinkClass("/babies")}
                            aria-current={
                                currentPath === "/babies"
                                    ? "page"
                                    : isActivePath("/babies")
                                        ? "location"
                                        : undefined
                            }
                            onClick={onClose}
                        >
                            <HiOutlineUser className="h-5 w-5 opacity-80"/>
                            <span>Child Profiles</span>
                        </Link>

                        <Link
                            to="/activity"
                            className={getLinkClass("/activity")}
                            aria-current={currentPath === "/activity" ? "page" : undefined}
                            onClick={onClose}
                        >
                            <HiOutlineClipboardList className="h-5 w-5 opacity-80"/>
                            <span>Activity Log</span>
                        </Link>

                        <Link
                            to="/reports"
                            className={getLinkClass("/reports")}
                            aria-current={currentPath === "/reports" ? "page" : undefined}
                            onClick={onClose}
                        >
                            <HiOutlineChartBar className="h-5 w-5 opacity-80"/>
                            <span>Reports</span>
                        </Link>
                    </nav>
                </div>

                <nav
                    aria-label="Primary navigation"
                    className="space-y-1.5"
                >
                    <Link
                        to="/about"
                        className={getLinkClass("/about")}
                        onClick={onClose}
                    >
                        <HiOutlineInformationCircle className="h-5 w-5 opacity-80"/>
                        <span>About</span>
                    </Link>
                </nav>
            </aside>
        </>
    );
}
export default AppSideBar;
