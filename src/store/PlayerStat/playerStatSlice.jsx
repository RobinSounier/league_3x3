import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_URL } from '../../constants/apiConstants';

const playerStatSlice = createSlice({
    name: 'playerStat',
    initialState: {
        stats: [],
        loading: false,
        error: null,
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setStats: (state, action) => {
            state.stats = action.payload.member;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
    },
});

export const { setLoading, setStats, setError } = playerStatSlice.actions;

export const fetchPlayerStats = (id) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        dispatch(setError(null));

        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_URL}/player_stats?page=1&user=${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        dispatch(setStats(response.data));
    } catch (error) {
        console.error('Erreur lors de la récupération des stats', error);
        dispatch(setError(error.response?.data?.message || 'Erreur'));
    } finally {
        dispatch(setLoading(false));
    }
};

export const submitPlayerStats = (statData) => async (dispatch) => {
    try {
        // On ne met pas forcément loading à true ici car c'est géré par la modale
        const token = localStorage.getItem('token');

        const response = await axios.post(`${API_URL}/player_stats`, statData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/ld+json',
            },
        });

        return response.data;
    } catch (error) {
        console.error('Erreur lors de l’envoi des stats', error);
        // On renvoie l'erreur pour que le composant puisse l'afficher
        throw error;
    }
};

export default playerStatSlice.reducer;