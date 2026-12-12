import { HiArrowLeft } from "react-icons/hi";
import BabyProfile from "../components/baby/BabyProfile.jsx";
import { Link } from "react-router-dom";

function BabyProfileLayout({baby, loadBaby}) {
    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
            <Link
                to="/babies"
                className="inline-flex items-center gap-2
                    text-sm font-medium text-gray-600
                    transition-colors hover:text-blue-600
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-blue-600"
            >
                <HiArrowLeft className="h-4 w-4" />
                Child Profiles
            </Link>
            <BabyProfile
                baby={baby}
                loadBaby={loadBaby}
            />
        </div>
    );
}

export default BabyProfileLayout;
