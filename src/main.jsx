import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux";
import {AuthContextProvider} from "./contexts/AuthContext.jsx";
import store from "./store/store.js";
import OfflineRouter from "./router/OfflineRouter.jsx";
import {RouterProvider} from "react-router-dom";


createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthContextProvider>
            <Provider store={store}>
                <RouterProvider router={OfflineRouter} />
            </Provider>
        </AuthContextProvider>
    </StrictMode>,
)
