import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthContext.jsx";
import App from "../App.jsx";
import ErrorPage from "../screens/ErrorScreens/ErrorPage.jsx";
import Login from "../screens/OfflineScreen/Login.jsx";
import Register from "../screens/OfflineScreen/Register.jsx";
import Home from "../screens/OnlineScreen/Home.jsx";
import Search from "../screens/OnlineScreen/Search.jsx";
import Tournament from "../screens/OnlineScreen/Tournament.jsx";
import MyRegistration from "../screens/OnlineScreen/MyRegistration.jsx";
import CreateTournament from "../screens/OnlineScreen/CreateTournament.jsx";
import Club from "../screens/OnlineScreen/Club.jsx";
import MyClub from "../screens/OnlineScreen/MyClub.jsx";
import TournamentsMap from "../screens/OnlineScreen/TournamentsMap.jsx";
import PageLoader from "../components/loader/PageLoader.jsx";
import TournamentDetail from "../screens/OnlineScreen/TournamentDetail.jsx";
import ClubDetail from "../screens/OnlineScreen/ClubDetail.jsx";
import TournamentCheck from "../screens/OnlineScreen/Admin/TournamentCheck.jsx"
import TournamentRegistration from "../screens/OnlineScreen/Admin/TournamentRegistration.jsx"
import RegisterWithToken from "../screens/OfflineScreen/RegisterWithToken.jsx";
import PlayerStats from "../screens/OnlineScreen/PlayerStats.jsx";

// Route protégée - authentification
// eslint-disable-next-line react-refresh/only-export-components
const PrivateRoute = () => {
    const { isAuthenticated, loading } = useAuthContext();
    if (loading) return <PageLoader />;
    return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
};

// Route protégée - président/admin seulement
// eslint-disable-next-line react-refresh/only-export-components
const PresidentRoute = () => {
    const { roles } = useAuthContext();
    const isPresident = roles?.includes('ROLE_PRESIDENT') || roles?.includes('ROLE_ADMIN');
    return isPresident ? <Outlet /> : <Navigate to="/" replace />;
};

// eslint-disable-next-line react-refresh/only-export-components
const AdminRoute = () => {
    const { roles } = useAuthContext();
    const isAdmin = roles?.includes('ROLE_ADMIN');
    return isAdmin ? <Outlet /> : <Navigate to="/" replace />;
};

// Route publique - redirige si déjà connecté
const PublicRoute = () => {
    const { isAuthenticated, loading } = useAuthContext();
    if (loading) return <PageLoader />;
    return isAuthenticated ? <Navigate to="/home" replace /> : <Outlet />;
};

const router = createBrowserRouter([
    // Routes publiques
    {
        element: <PublicRoute />,
        children: [
            {
                element: <App />,
                errorElement: <ErrorPage />,
                children: [
                    { path: "/", element: <Home /> },
                    { path: "/login", element: <Login /> },
                    { path: "/register", element: <Register /> },
                    { path: "/join", element: <RegisterWithToken />}
                ]
            }
        ]
    },

    // Routes privées
    {
        element: <PrivateRoute />,
        errorElement: <ErrorPage />,
        children: [
            {
                element: <App />,
                children: [
                    { path: "/home", element: <Home /> },
                    { path: "/search", element: <Search /> },
                    { path: "/competitions", element: <Tournament /> },
                    { path: "/competitions/:id", element: <TournamentDetail /> },
                    { path: "/competitions/registration", element: <MyRegistration /> },
                    { path: "/club", element: <Club /> },
                    { path: "/club/:slug", element: <ClubDetail /> },
                    { path: "/MyClub/:id", element: <MyClub /> },
                    { path: "/tournament-map", element: <TournamentsMap /> },
                    { path: "/playerStat/:id", element: <PlayerStats/>},

                    // Routes président seulement
                    {
                        element: <PresidentRoute />,
                        children: [
                            { path: "/competitions/new", element: <CreateTournament /> },
                        ]
                    },

                    //Routes Admin
                    {
                        element: <AdminRoute />,
                        children: [
                            { path: "/admin/tournamentCheck", element: <TournamentCheck /> },
                            { path: "/admin/tournamentRegistration", element: <TournamentRegistration /> },
                        ]
                    }
                ]
            }
        ]
    },

    // Catch all
    { path: "*", element: <Navigate to="/" replace /> }
]);

export default router;