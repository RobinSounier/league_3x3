import React from 'react';
import {Outlet} from "react-router-dom";
import {IMAGE_URL} from "../../constants/apiConstants.js";
import {IMG_FOND, IMG_LOGO} from "../../constants/AppConstants.js";

const HomeOffline = () => {
    return (
        <div className="flex flex-col w-screen h-screen items-center px-4 bg-black  bg-center bg-cover" style={{ backgroundImage: `url(${IMG_FOND})` }}>
            <div className="w-full md:w-3/4 lg:w-1/2 h-screen flex flex-col justify-center items-center bg-black/90">
                <div className="w-full flex justify-center items-center py-8 rounded-lg">
                    <img src={`${IMG_LOGO}`} alt="logo Spotify" className="h-48" />
                </div>
                <div className="flex justify-center items-center px-4 w-full rounded-lg mt-4">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default HomeOffline;