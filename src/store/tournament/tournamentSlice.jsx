import {createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {API_URL} from "../../constants/apiConstants.js";

const tournamentSlice = createSlice({
    name: "tournament",
    initialState: {
        loading: false,
        tournamentDetails: [],
    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setTournamentDetails(state, action) {
            state.tournamentDetails = action.payload.member;
        }
    }
})

export const { setLoading, setTournamentDetails } = tournamentSlice.actions;

export const fetchTournamentDetails = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));

        const token = localStorage.getItem('token');

        const response = await axios.get(`${API_URL}/tournaments`, {
            params: {
                page: 1,
                'status[]': ['ouvert', 'valide']  // ← syntaxe tableau
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        dispatch(setTournamentDetails(response.data));
    } catch (error) {
        console.log('erreur lors de la récuperation des tournois', error);
    } finally {
        dispatch(setLoading(false));
    }
}

export default tournamentSlice.reducer;