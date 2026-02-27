import {createBrowserRouter} from "react-router-dom";
import App from "../App.jsx";
import ErrorPage from "../screens/ErrorScreens/ErrorPage.jsx";
import Login from "../screens/OfflineScreen/Login.jsx";
import Home from "../screens/OfflineScreen/Home.jsx";
import Register from "../screens/OfflineScreen/Register.jsx";
import HomeOffline from "../screens/OfflineScreen/HomeOffline.jsx";

const OfflineRouter = createBrowserRouter([
    {
        element: <HomeOffline/>,
        errorElement: <ErrorPage/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/login",
                element: <Login/>
            },
            {
                path: "/register",
                element: <Register/>
            }
        ],

    }
])

export default OfflineRouter;