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
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // ========================================
    // Restaurer la session au montage
    // ========================================
    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        const savedUser = localStorage.getItem(USER_INFOS);

        if (savedToken && isTokenValid(savedToken) && savedUser) {
            const user = JSON.parse(savedUser);
            setToken(savedToken);
            setUserId(user.userId);
            setEmail(user.email);
            setFirstName(user.firstName);
            setLastName(user.lastName);
        } else {
            // Token expiré → on nettoie
            localStorage.removeItem("token");
            localStorage.removeItem(USER_INFOS);
        }

        setLoading(false);
    }, []);

    // ========================================
    // signIn — Connexion
    // ========================================
    /**
     * Connecte l'utilisateur et sauvegarde le JWT + infos user
     * @param {string} receivedToken - JWT reçu de l'API
     * @param {Object} user - { userId, email, firstName, lastName }
     */
    const signIn = async (receivedToken, user) => {
        try {
            // Sauvegarde du token
            localStorage.setItem("token", receivedToken);
            localStorage.setItem(USER_INFOS, JSON.stringify(user));

            // Mise à jour des states
            setToken(receivedToken);
            setUserId(user.userId);
            setEmail(user.email);
            setFirstName(user.firstName);
            setLastName(user.lastName);
        } catch (error) {
            throw new Error(`Erreur lors de la connexion : ${error}`);
        }
    };

    // ========================================
    // signOut — Déconnexion
    // ========================================
    const signOut = () => {
        try {
            localStorage.removeItem("token");
            localStorage.removeItem(USER_INFOS);

            setToken(null);
            setUserId("");
            setEmail("");
            setFirstName("");
            setLastName("");
        } catch (error) {
            throw new Error(`Erreur lors de la déconnexion : ${error}`);
        }
    };

    // ========================================
    // Value exposée au reste de l'app
    // ========================================
    const value = {
        userId,
        email,
        firstName,
        lastName,
        token,
        isAuthenticated: !!token, // 👈 booléen pratique pour tes conditions
        loading,                   // 👈 évite le flash de contenu au montage
        signIn,
        signOut,
    };

    // Attendre la vérification du token avant de render
    if (loading) return null; // ou un <Spinner />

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