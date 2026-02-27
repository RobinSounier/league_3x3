import {createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {API_URL} from "../../constants/apiConstants.js";
import Tournament from "../../screens/OnlineScreen/Tournament.jsx";

const tournamentSlice = createSlice({
    name: "tournament",
    initialState: {
        loading: false,
        tournamentDetails: [],
        searchTournament: [],
        searchClub: [],
        searchPlayer: [],
        searchTeam: []
    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setTournamentDetails(state, action) {
            state.tournamentDetails = action.payload.member;
        },
        setSearchClub(state, action) {
            state.searchClub = action.payload;
        },
        setSearchPlayer(state, action) {
            state.searchPlayer = action.payload;
        },
        setSearchTeam(state, action) {
            state.searchTeam = action.payload;
        },
        setSearchTournament(state, action) {
          state.searchTournament = action.payload;
        },
    }
})

export const { setLoading, setTournamentDetails, setSearchClub, setSearchPlayer, setSearchTeam, setSearchTournament} = tournamentSlice.actions;

export const fetchTournamentDetails = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));

        const token = localStorage.getItem('token');

        const response = await axios.get(`${API_URL}/tournaments`, {
            params: {
                page: 1,
                'status[]': ['ouvert', 'valide']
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

export const fetchSearch = (search) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const token = localStorage.getItem('token');

        const responseTournament = await axios.get(`${API_URL}/tournaments?page=1&name=${search}&city=${search}`, {
            params: {
                page: 1,
                'status[]': ['ouvert', 'valide']
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const responseClub = await axios.get(`${API_URL}/clubs?page=1&name=${search}&city=${search}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const responsePlayer = await axios.get(`${API_URL}/users?page=1&search=${search}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const responseTeam = await axios.get(`${API_URL}/teams?page=1&name=${search}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        dispatch(setSearchTeam(responseTeam.data))
        dispatch(setSearchTournament(responseTournament.data));
        dispatch(setSearchClub(responseClub.data));
        dispatch(setSearchPlayer(responsePlayer.data));


    } catch (error) {
        console.log('Erreur lors de la récuperation des recherchs d\'un club, joueur, equipe, tournois: ', error)
    } finally {
        dispatch(setLoading(false));
    }
}

export const fetchResetSearch = () => async (dispatch) => {
    dispatch(setSearchTeam([]))
    dispatch(setSearchTournament([]));
    dispatch(setSearchClub([]));
    dispatch(setSearchPlayer([]));
}

export default tournamentSlice.reducer;