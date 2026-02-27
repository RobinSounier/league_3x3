import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from "react-redux";
import { AuthContextProvider } from "./contexts/AuthContext.jsx";
import store from "./store/store.js";
import AppRouter from "./router/AppRouteur.jsx";
import 'leaflet/dist/leaflet.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthContextProvider>
            <Provider store={store}>
                <AppRouter />
            </Provider>
        </AuthContextProvider>
    </StrictMode>,
)