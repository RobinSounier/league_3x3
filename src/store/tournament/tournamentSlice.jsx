import {createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {API_URL} from "../../constants/apiConstants.js";
import Tournament from "../../screens/OnlineScreen/Tournament.jsx";

const tournamentSlice = createSlice({
    name: "tournament",
    initialState: {
        loading: false,
        tournament: [],
        tournamentDetails: {},
        searchTournament: [],
        searchClub: [],
        searchPlayer: [],
        searchTeam: [],
        pendingTournaments: []
    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setTournament(state, action) {
            state.tournament = action.payload.member;
        },
        setTournamentDetails(state, action) {
            state.tournamentDetails = action.payload.member[0];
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
        setPendingTournaments(state, action) {
            state.pendingTournaments = action.payload.member;
        },
    }
})

export const { setLoading, setTournamentDetails, setTournament, setSearchClub, setSearchPlayer, setSearchTeam, setSearchTournament, setPendingTournaments} = tournamentSlice.actions;

export const fetchTournamentOpen = () => async (dispatch) => {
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

        dispatch(setTournament(response.data));
    } catch (error) {
        console.log('erreur lors de la récuperation des tournois', error);

    } finally {
        dispatch(setLoading(false));
    }
}

export const fetchTournamentToCheck = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_URL}/tournaments`, {
            params: { page: 1, 'status[]': ['en_attente'] },
            headers: { Authorization: `Bearer ${token}` }
        });
        dispatch(setPendingTournaments(response.data));  // ← changer ici
    } catch (error) {
        console.log('erreur', error);
    } finally {
        dispatch(setLoading(false));
    }
}

export const fetchSearch = (search) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const token = localStorage.getItem('token');

        const responseTournament = await axios.get(`${API_URL}/tournaments?page=1&name=${search}`, {
            params: {
                page: 1,
                'status[]': ['ouvert', 'valide']
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const responseClub = await axios.get(`${API_URL}/clubs?page=1&name=${search}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const responsePlayer = await axios.get(`${API_URL}/users?page=1&&firstName=${search}`, {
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

export const fetchTournamentDetails = (id) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const token = localStorage.getItem('token');

        const response = await axios.get(`${API_URL}/tournaments?id=${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        dispatch(setTournamentDetails(response.data));
    } catch (error) {
        console.log('Erreur lors de la récuperation des détails du tournoi: ', error)
    } finally {
        dispatch(setLoading(false));
    }
}

export default tournamentSlice.reducer;