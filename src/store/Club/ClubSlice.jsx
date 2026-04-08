import {createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {API_URL} from "../../constants/apiConstants.js";

const ClubSlice = createSlice({
    name: "Club",
    initialState: {
        loading: false,
        clubs: [],
        currentClub: null,
    },
    reducers: {
        setClub: (state, action) => {
            state.clubs = action.payload.member;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setCurrentClub: (state, action) => {
            state.currentClub = action.payload.member[0];
        },

    }
})

export const {setClub, setLoading, setCurrentClub} = ClubSlice.actions;

export const fetchClubs = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));

        const response = await axios.get(`${API_URL}/clubs?page=1&isActive=true`, {
            headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
        });

        dispatch(setClub(response.data));


    } catch (error) {
        console.error('Erreur lors de la récupération des clubs', error);
    } finally {
        dispatch(setLoading(false));
    }

}

// ClubSlice.jsx
export const fetchClubBySlug = (slug) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const response = await axios.get(`${API_URL}/clubs?slug=${slug}`, {
            headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
        });
        dispatch(setCurrentClub(response.data));
    } catch (error) {
        console.error('Erreur fetchClubBySlug', error);
    } finally {
        dispatch(setLoading(false));
    }
};

export const fetchClubById = (id) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const response = await axios.get(`${API_URL}/clubs?id=${id}`, {
            headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
        });
        dispatch(setCurrentClub(response.data));
    } catch (error) {
        console.error('Erreur fetchClubBySlug', error);
    } finally {
        dispatch(setLoading(false));
    }
};

export const fetchClubByIri = (iri) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const response = await axios.get(`${API_URL}/clubs?id=${iri}`, {
            headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
        });
        dispatch(setCurrentClub(response.data));
    } catch (error) {
        console.error('Erreur fetchClubBySlug', error);
    } finally {
        dispatch(setLoading(false));
    }
};


export default ClubSlice.reducer;