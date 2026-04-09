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
        addTeam: (state, action) => {
            const existing = state.teams.findIndex(t => t.id === action.payload.id);
            if (existing >= 0) {
                state.teams[existing] = action.payload;
            } else {
                state.teams.push(action.payload);
            }
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setCurrentTeam: (state, action) => {
            state.currentTeam = action.payload;
        },
    }
});

export const { setTeams, addTeam, setLoading, setCurrentTeam } = TeamSlice.actions;

// Fetch toutes les équipes d'un club
export const fetchTeamsByClub = (clubId) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const response = await axios.get(`${API_URL}/teams?club=/api/clubs/${clubId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        dispatch(setTeams(response.data.member));
    } catch (error) {
        console.error('Erreur fetchTeamsByClub', error);
    } finally {
        dispatch(setLoading(false));
    }
};

// Fetch une équipe par son IRI
export const fetchTeamsByIri = (iri) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const path = iri.replace(/^\/api/, '');
        const response = await axios.get(`${API_URL}${path}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        console.log('Team data:', response.data);
        dispatch(addTeam(response.data));
    } catch (error) {
        console.error('Erreur fetchTeamsByIri', error);
    } finally {
        dispatch(setLoading(false));
    }
};

export default TeamSlice.reducer;