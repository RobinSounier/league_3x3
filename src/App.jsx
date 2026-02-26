import React from 'react';
import {API_URL, IMAGE_URL} from "./constants/apiConstants.js";
import {Outlet} from "react-router-dom";
import {IMG_LOGO} from "./constants/AppConstants.js";

const App = () => {

    return (
        <div style={{
            backgroundImage: `url(${IMG_LOGO})`,
            height: '100vh',
            width: '100vw',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
        }} className={'w-screen'}>
            <Outlet />
        </div>

    );
};

export default App;