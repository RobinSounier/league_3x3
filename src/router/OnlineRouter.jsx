import {createBrowserRouter} from "react-router-dom";
import App from "../App.jsx";
import ErrorPage from "../screens/ErrorScreens/ErrorPage.jsx";
import Home from "../screens/OnlineScreen/Home.jsx";
import Search from "../screens/OnlineScreen/Search.jsx";
import Tournament from "../screens/OnlineScreen/Tournament.jsx";
import MyRegistration from "../screens/OnlineScreen/MyRegistration.jsx";
import CreateTournament from "../screens/OnlineScreen/CreateTournament.jsx";
import Club from "../screens/OnlineScreen/Club.jsx";
import MyClub from "../screens/OnlineScreen/MyClub.jsx";
import TournamentsMap from "../screens/OnlineScreen/TournamentsMap.jsx";


const OnlineRouter = createBrowserRouter([
    {
        element: <App/>,
        errorElement: <ErrorPage/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/search",
                element: <Search/>
            },
            {
                path: "competitions",
                element: <Tournament/>
            },
            {
                path: "/competitions/registration",
                element: <MyRegistration />
            },
            {
                path: "/competitions/new",
                element: <CreateTournament/>
            },
            {
                path: "/club",
                element: <Club/>
            },
            {
                path: "/MyClub",
                element: <MyClub/>
            },
            {
                path: '/tournament-map',
                element: <TournamentsMap/>
            }

        ],

    }
])

export default OnlineRouter;