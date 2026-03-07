import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../constants/apiConstants.js";

const winRate = (wins, matchesPlayed) => {
    if (!matchesPlayed || matchesPlayed === 0) return 0;
    return (wins / matchesPlayed) * 100;
};

const playerStatsSlice = createSlice({
    name: "playerStats",
    initialState: {
        loading: false,
        error: null,
        playerStats: [],
        ranked: [],
    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setError(state, action) {
            state.error = action.payload;
        },
        setPlayerStats(state, action) {
            const members = action.payload?.member ?? action.payload?.['hydra:member'] ?? [];
            state.playerStats = members;

            // Tri par winRate décroissant
            state.ranked = [...members].sort((a, b) =>
                winRate(b.wins, b.matchesPlayed) - winRate(a.wins, a.matchesPlayed)
            );
        },
    }
});

export const { setLoading, setError, setPlayerStats } = playerStatsSlice.actions;

export const fetchPlayerStats = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        dispatch(setError(null));
        const response = await axios.get(`${API_URL}/player_stats?pagination=false`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        dispatch(setPlayerStats(response.data));
    } catch (error) {
        console.error('Error fetching player stats', error);
        dispatch(setError(error.message));
    } finally {
        dispatch(setLoading(false));
    }
};

// Sélecteurs
export const selectPlayerStats = (state) => state.playerStats.playerStats;
export const selectRanked = (state) => state.playerStats.ranked;
export const selectTopN = (n) => (state) => state.playerStats.ranked.slice(0, n);
export const selectLoading = (state) => state.playerStats.loading;
export const selectError = (state) => state.playerStats.error;

export default playerStatsSlice.reducer;