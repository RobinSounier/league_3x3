import React from 'react';
import {API_URL, IMAGE_URL} from "./constants/apiConstants.js";
import {Outlet} from "react-router-dom";
import {IMG_LOGO} from "./constants/AppConstants.js";

const App = () => {

    return (
        <div>
            <Outlet />
        </div>

    );
};

export default App;