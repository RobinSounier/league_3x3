import React from 'react';
import {API_URL, IMAGE_URL} from "./constants/apiConstants.js";
import {Outlet} from "react-router-dom";
import {IMG_LOGO} from "./constants/AppConstants.js";
import SideBar from "./components/UI/SideBar.jsx";

const App = () => {

    return (
        <div className="relative flex">
            <SideBar />
            <Outlet />
        </div>

    );
};

export default App;