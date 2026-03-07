import React from 'react';
import {API_URL, IMAGE_URL} from "./constants/apiConstants.js";
import {Outlet} from "react-router-dom";
import {IMG_LOGO} from "./constants/AppConstants.js";
import SideBar from "./components/UI/SideBar.jsx";

const App = () => {
    return (
        <div className="flex h-screen overflow-hidden">
            <SideBar />
            <div className="flex-1 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    );
};

export default App;

