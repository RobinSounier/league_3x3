import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../constants/apiConstants.js";


const playerSlice = createSlice({
    name: "playerStats",
    initialState: {
        loading: false,
        error: null,
        player: [],

    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setError(state, action) {
            state.error = action.payload;
        },
        setPlayer(state, action) {
            state.player = action.payload;
        },
    }
});

export const { setLoading, setError, setPlayer } = playerSlice.actions;

export const fetchPlayerById = (id) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        dispatch(setError(null));
        const response = await axios.get(`${API_URL}/teams?page=1&players=${id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        dispatch(setPlayer(response.data));
    } catch (error) {
        console.error('Error fetching player', error);
        dispatch(setError(error.message));
    } finally {
        dispatch(setLoading(false));
    }
};



export default playerSlice.reducer;