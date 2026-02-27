// ========================================
//  CONTEXT D'AUTHENTIFICATION
// ========================================
import { createContext, useContext, useState, useEffect } from "react";
import { USER_INFOS } from "../constants/AppConstants.js";

// ========================================
// Utilitaire JWT
// ========================================
/**
 * Décode le payload d'un JWT sans librairie externe
 * @param {string} token
 * @returns {Object|null} payload décodé
 */
const decodeToken = (token) => {
    try {
        return JSON.parse(atob(token.split(".")[1]));
    } catch {
        return null;
    }
};

/**
 * Vérifie si un token est encore valide (non expiré)
 * @param {string} token
 * @returns {boolean}
 */
const isTokenValid = (token) => {
    const payload = decodeToken(token);
    if (!payload?.exp) return false;
    return payload.exp * 1000 > Date.now();
};

// ========================================
// Création du Context
// ========================================
const AuthContext = createContext({
    userId: "",
    email: "",
    firstName: "",
    lastName: "",
    token: null,
    isAuthenticated: false,
    signIn: async () => {},
    signOut: () => {},
});

// ========================================
// Provider du Context
// ========================================
const AuthContextProvider = ({ children }) => {
    const [userId, setUserId] = useState("");
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [roles, setRoles] = useState([]);          // ← ajouté
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        const savedUser = localStorage.getItem(USER_INFOS);

        if (savedToken && isTokenValid(savedToken) && savedUser) {
            const user = JSON.parse(savedUser);
            const payload = decodeToken(savedToken);
            setToken(savedToken);
            setUserId(user.userId);
            setEmail(user.email);
            setFirstName(user.firstName);
            setLastName(user.lastName);
            setRoles(payload?.roles ?? []);
        } else {
            localStorage.removeItem("token");
            localStorage.removeItem(USER_INFOS);
        }

        setLoading(false);
    }, []);

    const signIn = async (receivedToken, user) => {
        try {
            const payload = decodeToken(receivedToken);  // ← on décode le token
            localStorage.setItem("token", receivedToken);
            localStorage.setItem(USER_INFOS, JSON.stringify(user));

            setToken(receivedToken);
            setUserId(user.userId);
            setEmail(user.email);
            setFirstName(user.firstName);
            setLastName(user.lastName);
            setRoles(payload?.roles ?? []);              // ← on set les roles
        } catch (error) {
            throw new Error(`Erreur lors de la connexion : ${error}`);
        }
    };

    const signOut = () => {
        try {
            localStorage.removeItem("token");
            localStorage.removeItem(USER_INFOS);

            setToken(null);
            setUserId("");
            setEmail("");
            setFirstName("");
            setLastName("");
            setRoles([]);                               // ← on vide les roles
        } catch (error) {
            throw new Error(`Erreur lors de la déconnexion : ${error}`);
        }
    };

    const value = {
        userId,
        email,
        firstName,
        lastName,
        roles,                                          // ← exposé
        token,
        isAuthenticated: !!token,
        loading,
        signIn,
        signOut,
    };

    if (loading) return null;

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// ========================================
// Hook personnalisé
// ========================================
const useAuthContext = () => useContext(AuthContext);

export { AuthContext, AuthContextProvider, useAuthContext };