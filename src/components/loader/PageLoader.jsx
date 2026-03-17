import React from 'react';
import {FadeLoader, PulseLoader} from "react-spinners";

const PageLoader = () => {
    return (
        <div className="bg-black flex flex-col items-center justify-center h-[calc(100vh)] w-full">
            <FadeLoader color="#ffffff" />
        </div>
    );
};

export default PageLoader;