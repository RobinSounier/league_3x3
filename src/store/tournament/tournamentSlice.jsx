import {createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {API_URL} from "../../constants/apiConstants.js";
import Tournament from "../../screens/OnlineScreen/Tournament.jsx";

const tournamentSlice = createSlice({
    name: "tournament",
    initialState: {
        loading: false,
        tournament: [],
        tournamentDetails: null,
        searchTournament: [],
        searchClub: [],
        searchPlayer: [],
        searchTeam: [],
        pendingTournaments: [],
        registrations: [],
        loadingRegistrations: false,
        tournamentRegistration: []

    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setTournament(state, action) {
            state.tournament = action.payload.member;
        },
        setTournamentRegistration(state, action) {
            state.tournamentRegistration = action.payload;
        },
        setTournamentDetails(state, action) {
            state.tournamentDetails = action.payload;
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
        setRegistrations(state, action) {
            state.registrations = action.payload;
        },
        setLoadingRegistrations(state, action) {
            state.loadingRegistrations = action.payload;
        }
    }
})

export const { setLoading, setTournamentDetails, setTournament, setSearchClub, setSearchPlayer, setSearchTeam, setSearchTournament, setPendingTournaments, setRegistrations, setLoadingRegistrations, setTournamentRegistration} = tournamentSlice.actions;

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


export const fetchTournamentRegistration = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));

        const token = localStorage.getItem('token');

        const response = await axios.get(`${API_URL}/custom/tournaments/registered`, {
            params: {
                page: 1,
                'status[]': ['ouvert', 'valide']
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        dispatch(setTournamentRegistration(response.data));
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

        const response = await axios.get(`${API_URL}/custom/tournament/${id}`, {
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


export const updateTournamentStatus = (id, newStatus) => async (dispatch) => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.patch(`${API_URL}/tournaments/${id}`,
            { status: newStatus },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/merge-patch+json',
                }
            }
        );

        // On rafraîchit les détails pour que l'UI se mette à jour sans recharger la page
        dispatch(fetchTournamentDetails(id));
        return response.data;
    } catch (error) {
        console.error('Erreur lors du changement de statut:', error);
        throw error; // On le renvoie pour pouvoir le gérer dans le composant si besoin
    }
};

export const fetchTournamentRegistrations = (registrationIds) => async (dispatch) => {
    if (!registrationIds?.length) return;

    try {
        const token = localStorage.getItem('token');
        const promises = registrationIds.map((iri) => {
            const id = iri.split('/').pop();
            return axios.get(`${API_URL}/tournament_registrations/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
        });

        const results = await Promise.all(promises);
        const registrationsData = results.map(r => r.data);

        // Optionnel : Tu peux ajouter un état 'registrations' dans ton slice
        // pour stocker ça globalement au lieu de le laisser dans le composant.
        return registrationsData;
    } catch (error) {
        console.error('Erreur chargement inscriptions:', error);
    }
};


export const fetchRegistrationsBatch = (registrationIds) => async (dispatch) => {
    if (!registrationIds?.length) {
        dispatch(setRegistrations([]));
        return;
    }

    try {
        setLoadingRegistrations(true);
        const token = localStorage.getItem('token');
        const ids = registrationIds.map(iri => iri.split('/').pop());

        const response = await axios.get(`${API_URL}/tournament_registrations`, {
            headers: { Authorization: `Bearer ${token}` },
            params: { id: ids } // Ton API reçoit id[]=1&id[]=2...
        });

        const data = response.data['hydra:member'] ?? response.data.member ?? [];
        dispatch(setRegistrations(data));
    } catch (err) {
        console.error('Erreur batch registrations:', err);
    } finally {
        setLoadingRegistrations(false);
    }
};

export default tournamentSlice.reducer;