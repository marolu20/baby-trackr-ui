    import { Outlet, useLocation, matchPath, useNavigate } from "react-router-dom";
    import { useState, useEffect } from "react";
    import { AppNavigationBar } from "../components/AppNavigationBar.jsx";
    import { AppSideBar } from "../components/AppSideBar";
    import { EventFormModal } from "../components/modals/EventFormModal";
    import BabyFormModal from "../components/modals/BabyFormModal.jsx";
    import { SelectBabyModal } from "../components/modals/SelectBabyModal";
    import {
        getStoredBabyId,
        storeSelectedBabyId,
        clearStoredBabyId
    } from "../utils/BabySelectionUtils.js";    import {ENDPOINTS} from "../config/endpoints.js";

    function RootLayout() {
        const [eventModalOpen, setEventModalOpen] = useState(false);
        const [selectBabyModalOpen, setSelectBabyModalOpen] = useState(false);
        const [createBabyModalOpen, setCreateBabyModalOpen] = useState(false);
        const [sidebarOpen, setSidebarOpen] = useState(false);

        const [babies, setBabies] = useState([]);
        const [currentBaby, setCurrentBaby] = useState(null);
        const [babiesLoading, setBabiesLoading] = useState(true);
        const [babiesError, setBabiesError] = useState(null);

        const location = useLocation();
        const navigate = useNavigate();

        const match =
            matchPath("/babies/:id", location.pathname) ||
            matchPath("/dashboard/:id", location.pathname);
    
        const searchParams = new URLSearchParams(location.search)
        const queryBabyId = searchParams.get("babyId");

        function handleBabyChange(baby) {
            setCurrentBaby(baby);
            storeSelectedBabyId(baby.id);

            if (location.pathname === "/home") {
                navigate(`/home?babyId=${baby.id}`)
            }
            else if (location.pathname === "/activity") {
                navigate(`/activity?babyId=${baby.id}`);
            } else if (location.pathname === "/reports") {
                navigate(`/reports?babyId=${baby.id}`);
            } else if (location.pathname === "/about") {
                navigate("/about", { replace: true });
            } else {
                navigate(`/babies/${baby.id}`);
            }
        }

        function handleAddBaby() {
            setCreateBabyModalOpen(true);
        }

        async function handleBabyCreated(savedBaby) {
            const updatedBabies = await loadBabies();

            if (updatedBabies === null) {
                return;
            }

            const createdBaby = updatedBabies.find(
                baby => baby.id === savedBaby.id
            );

            if (!createdBaby) {
                console.warn("Newly created baby was not found in the refreshed list.");
                return;
            }

            handleBabyChange(createdBaby);
        }

        function handleLogEvent() {
            if (!currentBaby) {
                setSelectBabyModalOpen(true)
                return;
            }
            setEventModalOpen(true);
        }

        useEffect(() => {
            if (babiesLoading || babiesError) return;

            if (babies.length === 0) {
                setCurrentBaby(null);
                clearStoredBabyId();
                return;
            }

            const idFromUrl = match?.params?.id ?? queryBabyId;

            if (idFromUrl != null) {
                const matchedBaby = babies.find(
                    baby => String(baby.id) === idFromUrl
                );

                setCurrentBaby(matchedBaby ?? null);

                if (matchedBaby) {
                    storeSelectedBabyId(matchedBaby.id);
                }

                return;
            }

            const storedBabyId = getStoredBabyId();

            const storedBaby = babies.find(
                baby => String(baby.id) === storedBabyId
            );

            const selectedBaby = storedBaby ?? babies[0];

            setCurrentBaby(selectedBaby);
            storeSelectedBabyId(selectedBaby.id);

        }, [
            match?.params?.id,
            queryBabyId,
            babies,
            babiesLoading,
            babiesError
        ]);

        async function loadBabies() {
            setBabiesLoading(true);
            setBabiesError(null);

            try {
                const response = await fetch(
                    `${ENDPOINTS.babies}/babies`
                );

                if (!response.ok) {
                    throw new Error("Unable to load baby profiles");
                }

                const data = await response.json();

                const babyList = Array.isArray(data)
                    ? data
                    : (data.babies ?? []);

                setBabies(babyList);

                return babyList;

            } catch (error) {
                console.error("Error loading baby profiles:", error);
                setBabiesError("Unable to load baby profiles.");

                return null;

            } finally {
                setBabiesLoading(false);
            }
        }

        useEffect(() => {
            loadBabies();
        }, []);
    
        return (
            <div className="flex h-screen">
                <AppSideBar
                    open={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <div className="flex min-w-0 flex-1 flex-col">
                    <AppNavigationBar
                        currentBaby={currentBaby}
                        babies={babies}
                        onBabyChange={handleBabyChange}
                        onLogEvent={handleLogEvent}
                        onMenuClick={() => setSidebarOpen(true)}
                        onAddBaby={handleAddBaby}
                    />

                    <main className="min-w-0 flex-1 overflow-auto p-4 md:p-6">
                        <Outlet context={{
                            currentBaby,
                            babies,
                            babiesLoading,
                            babiesError,
                            loadBabies,
                            handleAddBaby
                        }} />
                    </main>

                    <SelectBabyModal
                        open={selectBabyModalOpen}
                        onClose={() => setSelectBabyModalOpen(false)}
                    />

                    <EventFormModal
                        open={eventModalOpen}
                        onClose={() => setEventModalOpen(false)}
                        babyId={currentBaby?.id}
                    />

                    <BabyFormModal
                        mode="create"
                        open={createBabyModalOpen}
                        onClose={() => setCreateBabyModalOpen(false)}
                        onSaved={handleBabyCreated}
                    />
                </div>
            </div>
        );
    }
    
    export default RootLayout;
