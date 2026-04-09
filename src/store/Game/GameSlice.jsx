// store/Game/GameSlice.jsx
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_ROOT, API_URL } from "../../constants/apiConstants.js";

const gameSlice = createSlice({
    name: "game",
    initialState: {
        loading: false,
        games: [],
        error: null,
    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setGames(state, action) {
            state.games = action.payload;
        },
        setError(state, action) {
            state.error = action.payload;
        },
    },
});

export const { setLoading, setGames, setError } = gameSlice.actions;

export const fetchGamesByTournament = (tournamentId) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const token = localStorage.getItem('token');
        const url = `${API_URL}/games?tournament=${tournamentId}`;
        const { data } = await axios.get(url, {
            headers: { Authorization: `Bearer ${token}` },
        });
        dispatch(setGames(data['hydra:member'] || data.member || []));
    } catch (err) {
        console.error('Erreur chargement games:', err);
        dispatch(setError(err.message));
    } finally {
        dispatch(setLoading(false));
    }
};

export const generateBracket = (tournamentId) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const token = localStorage.getItem('token');
        await axios.post(`${API_ROOT}/api/tournaments/${tournamentId}/generate-bracket`, {}, {
            headers: { Authorization: `Bearer ${token}` },
        });
        dispatch(fetchGamesByTournament(tournamentId));
    } catch (err) {
        console.error('Erreur génération bracket:', err);
        dispatch(setError(err.response?.data?.message || err.message));
        throw err;
    } finally {
        dispatch(setLoading(false));
    }
};

export const updateGameScore = (gameId, scoreHome, scoreAway, scheduledAt, tournamentId) => async (dispatch) => {
    try {
        const token = localStorage.getItem('token');
        await axios.patch(`${API_ROOT}/api/games/${gameId}/score`, {
            scoreHome,
            scoreAway,
            scheduledAt: scheduledAt || null,
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        dispatch(fetchGamesByTournament(tournamentId));
    } catch (err) {
        console.error('Erreur update score:', err);
        throw err;
    }
};


export const updateFullMatchResult = (gameId, scoreHome, scoreAway, playerStats, context) => async (dispatch) => {
    const token = localStorage.getItem('token');
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        }
    };

    try {
        // 1. Mise à jour du match (PATCH)
        // On passe le statut en 'termine' pour figer le résultat
        await axios.patch(`${API_URL}/games/${gameId}`, {
            scoreHome: parseInt(scoreHome),
            scoreAway: parseInt(scoreAway),
            status: 'termine'
        }, {
            headers: {
                ...config.headers,
                'Content-Type': 'application/merge-patch+json',
            }
        });

        // 2. Enregistrement des statistiques joueurs (Batch)
        const statPromises = Object.entries(playerStats).map(([playerId, stats]) => {
            // On prépare l'objet pour l'entité PlayerStat de Symfony
            const payload = {
                user: `/api/users/${playerId}`,
                tournament: `/api/tournaments/${context.tournamentId}`,
                category: `/api/categories/${context.categoryId}`,
                ...stats,
                // On s'assure que matchesPlayed est à 1 pour cette entrée
                matchesPlayed: 1,
                updatedAt: 'current' // Utilisation du mot-clé 'current' selon tes préférences
            };

            return axios.post(`${API_URL}/player_stats`, payload, config);
        });

        // On attend que toutes les stats soient enregistrées avant de rafraîchir
        await Promise.all(statPromises);

        // 3. Rafraîchissement du Bracket pour voir les nouveaux scores et les qualifiés
        dispatch(fetchGamesByTournament(context.tournamentId));

    } catch (error) {
        console.error("Erreur lors de l'enregistrement des résultats complets:", error.response?.data || error.message);
        throw error; // On propage l'erreur pour que la modale puisse l'afficher
    }
};

export default gameSlice.reducer;