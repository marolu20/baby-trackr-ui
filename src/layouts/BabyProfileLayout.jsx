import { TabItem, Tabs } from "flowbite-react";
import { HiClipboardList, HiUserCircle, HiArrowLeft } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import BabyProfile  from "../components/baby/BabyProfile.jsx";
import BabyEvents from "../components/baby/BabyEvents.jsx";
import DashboardGrid from "../layouts/DashboardGrid.jsx"
import { Link } from "react-router-dom";

function BabyProfileLayout({baby, loadBaby, dashboard}) {
    return (
        <div className="space-y-4">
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

            <Tabs
                aria-label="Child profile sections"
                variant="underline"
            >
                <TabItem active title="Summary" icon={MdDashboard}>
                    <DashboardGrid dashboard={dashboard} />
                </TabItem>

                <TabItem title="Profile" icon={HiUserCircle}>
                    <div className="flex justify-center">
                        <BabyProfile
                            baby={baby}
                            loadBaby={loadBaby}
                        />
                    </div>
                </TabItem>

                <TabItem title="Events" icon={HiClipboardList}>
                    <BabyEvents babyId={baby?.id} />
                </TabItem>
            </Tabs>
        </div>
    );
}

export default BabyProfileLayout;
