import React, { createContext, useContext, useState } from 'react';
import { RouterProvider } from "react-router-dom";
import OfflineRouter from "./OfflineRouter.jsx";
import OnlineRouter from "./OnlineRouter.jsx";
import { useAuthContext } from "../contexts/AuthContext.jsx";
import PageLoader from "../components/loader/PageLoader.jsx";

const SessionContext = createContext({ inSession: false });

export const useSessionContext = () => useContext(SessionContext);

const AppRouter = () => {
    const { isAuthenticated, loading } = useAuthContext();

    if (loading) {
        return <PageLoader />;
    }

    return (
        <SessionContext.Provider value={{ inSession: isAuthenticated }}>
            <RouterProvider router={isAuthenticated ? OnlineRouter : OfflineRouter} />
        </SessionContext.Provider>
    );
};

export default AppRouter;