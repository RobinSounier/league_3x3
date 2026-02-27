import React from 'react';
import {FadeLoader, PulseLoader} from "react-spinners";

const PageLoader = () => {
    return (
        <div className="bg-black flex flex-col items-center justify-center h-screen w-screen">
            <FadeLoader color="#ffffff" />
        </div>
    );
};

export default PageLoader;