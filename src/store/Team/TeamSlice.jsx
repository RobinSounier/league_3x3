import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../constants/apiConstants.js";

const TeamSlice = createSlice({
    name: "team",
    initialState: {
        loading: false,
        teams: [],
        currentTeam: null,
    },
    reducers: {
        setTeams: (state, action) => {
            state.teams = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setCurrentTeam: (state, action) => {
            state.currentTeam = action.payload;
        },
    }
});

export const { setTeams, setLoading, setCurrentTeam } = TeamSlice.actions;

// Fetch toutes les équipes d'un club
export const fetchTeamsByClub = (clubId, token) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const response = await axios.get(`${API_URL}/teams?club=/api/clubs/${clubId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        dispatch(setTeams(response.data.member));
    } catch (error) {
        console.error('Erreur fetchTeamsByClub', error);
    } finally {
        dispatch(setLoading(false));
    }
};

export default TeamSlice.reducer;