import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import HomePage from "./pages/HomePage";
import Baby from "./pages/Baby"
import BabyListPage from "./pages/BabyListPage"
import ActivityLog from "./pages/ActivityLog"
import ReportsPage from "./pages/ReportsPage";
import AboutPage from "./pages/AboutPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path ="/" element={<RootLayout />}>
                    <Route index element={<Navigate to="/home" replace />} />
                    <Route path="home" element={<HomePage />} />
                    <Route path ="babies" element={<BabyListPage />} />
                    <Route path ="/babies/:id" element={<Baby />} />
                    <Route path ="/activity" element={<ActivityLog />} />
                    <Route path ="/reports" element={<ReportsPage />} />
                    <Route path="about" element={<AboutPage />} />
                </Route>
            </Routes>
        </BrowserRouter>

    );
}
    export default App;
