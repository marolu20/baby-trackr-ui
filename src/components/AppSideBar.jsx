import {
    HiChartPie,
    HiUser,
    HiDocumentReport,
    HiTrendingUp,
    HiOutlineUserCircle,
    HiX
} from "react-icons/hi";
import { LuBaby } from "react-icons/lu";
import { useLocation, Link } from "react-router-dom";

export function AppSideBar({ open, onClose }) {
    const location = useLocation();
    const currentPath = location.pathname;

    const getLinkClass = (path) => {
        const baseClass = "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 w-full";
        const activeClass = "bg-blue-50 text-blue-600 font-semibold";
        const inactiveClass = "text-gray-600 hover:bg-gray-100 hover:text-gray-900";
        return `${baseClass} ${currentPath === path ? activeClass : inactiveClass}`;
    };
    console.log("AppSideBar rendering", open);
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
                            to="/dashboard"
                            className={getLinkClass("/dashboard")}
                            onClick={onClose}
                        >
                            <HiChartPie className="h-5 w-5 opacity-80"/>
                            <span>Dashboard</span>
                        </Link>

                        <Link
                            to="/babies"
                            className={getLinkClass("/babies")}
                            onClick={onClose}
                        >
                            <HiUser className="h-5 w-5 opacity-80"/>
                            <span>Babies</span>
                        </Link>

                        <Link
                            to="/activity"
                            className={getLinkClass("/activity")}
                            onClick={onClose}
                        >
                            <HiDocumentReport className="h-5 w-5 opacity-80"/>
                            <span>Activity Log</span>
                        </Link>

                        <Link
                            to="/reports"
                            className={getLinkClass("/reports")}
                            onClick={onClose}
                        >
                            <HiTrendingUp className="h-5 w-5 opacity-80"/>
                            <span>Reports</span>
                        </Link>
                    </nav>
                </div>

                <div className="border-t border-gray-200 pt-4">
                    <Link
                        to="/settings"
                        className={getLinkClass("/settings")}
                        onClick={onClose}
                    >
                        <HiOutlineUserCircle className="h-5 w-5 opacity-80"/>
                        <span>Settings</span>
                    </Link>
                </div>
            </aside>
        </>
    );
}
export default AppSideBar;
