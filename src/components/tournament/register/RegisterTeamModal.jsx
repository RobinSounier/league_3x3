// RegisterTeamModal.jsx
import React, { useEffect, useState } from 'react';
import { API_ROOT } from "../../../constants/apiConstants.js";
import { useAuthContext } from "../../../contexts/AuthContext.jsx";
import axios from "axios";
import ErrorMessage from "../../UI/ErrorMessage.jsx";
import ButtonLoader from "../../loader/ButtonLoader.jsx";

const RegisterTeamModal = ({ tournament, onClose, onRegistered }) => {
    const { token, clubId } = useAuthContext();
    const [teams, setTeams] = useState([]);
    const [selectedTeamId, setSelectedTeamId] = useState('');
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    // Charger les équipes du club
    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const { data } = await axios.get(`${API_ROOT}/api/teams?club=${clubId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const teamList = data['hydra:member'] || data.member || [];

                // Filtrer les équipes déjà inscrites à ce tournoi
                const registeredTeamIris = tournament.tournamentRegistrations?.map((r) =>
                    typeof r === 'string' ? r : r.team
                ) || [];

                // Fetch les registrations pour avoir les team IRI
                const regDetails = await Promise.all(
                    tournament.tournamentRegistrations?.map(async (r) => {
                        if (typeof r !== 'string') return r;
                        const { data } = await axios.get(`${API_ROOT}${r}`, {
                            headers: { Authorization: `Bearer ${token}` }
                        });
                        return data;
                    }) || []
                );

                const registeredTeamIds = regDetails.map((r) => {
                    const teamIri = typeof r.team === 'string' ? r.team : `/api/teams/${r.team?.id}`;
                    return teamIri;
                });

                const availableTeams = teamList.filter(
                    (t) => !registeredTeamIds.includes(`/api/teams/${t.id}`)
                );

                setTeams(availableTeams);
            } catch (err) {
                console.error('Erreur chargement équipes:', err);
            } finally {
                setIsFetching(false);
            }
        };

        fetchTeams();
    }, [clubId, token, tournament]);

    // Catégories du tournoi
    const tournamentCategories = tournament.category || [];

    const handleSubmit = async () => {
        setErrorMessage('');

        if (!selectedTeamId) {
            setErrorMessage('Veuillez sélectionner une équipe');
            return;
        }
        if (!selectedCategoryId) {
            setErrorMessage('Veuillez sélectionner une catégorie');
            return;
        }

        setIsLoading(true);
        try {
            await axios.post(`${API_ROOT}/api/tournament_registrations`, {
                tournament: `/api/tournaments/${tournament.id}`,
                team: `/api/teams/${selectedTeamId}`,
                category: `/api/categories/${selectedCategoryId}`,
                status: 'en_attente',
                submittedAt: new Date().toISOString(),
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/ld+json',
                }
            });

            if (onRegistered) onRegistered();
            onClose();
        } catch (err) {
            setErrorMessage(
                err.response?.data?.['hydra:description'] ||
                err.response?.data?.detail ||
                err.response?.data?.message ||
                'Erreur lors de l\'inscription'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-white">Inscrire une équipe</h2>
                    <button onClick={onClose} className="text-white/40 hover:text-white text-xl transition-colors">&times;</button>
                </div>

                {isFetching ? (
                    <div className="flex justify-center py-10">
                        <ButtonLoader />
                    </div>
                ) : teams.length === 0 ? (
                    <p className="text-white/40 text-sm text-center py-6">
                        Aucune équipe disponible à inscrire
                    </p>
                ) : (
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-white/60">Équipe</label>
                            <select
                                value={selectedTeamId}
                                onChange={(e) => setSelectedTeamId(e.target.value)}
                                className="bg-white/5 border border-white/10 text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-white/30 transition-colors"
                            >
                                <option value="" className="bg-[#0a0a0a]">Sélectionner une équipe</option>
                                {teams.map((team) => (
                                    <option key={team.id} value={team.id} className="bg-[#0a0a0a]">
                                        {team.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-white/60">Catégorie</label>
                            <select
                                value={selectedCategoryId}
                                onChange={(e) => setSelectedCategoryId(e.target.value)}
                                className="bg-white/5 border border-white/10 text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-white/30 transition-colors"
                            >
                                <option value="" className="bg-[#0a0a0a]">Sélectionner une catégorie</option>
                                {tournamentCategories.map((catIri, i) => {
                                    const catId = typeof catIri === 'string' ? catIri.split('/').pop() : catIri.id;
                                    const catName = typeof catIri === 'string' ? `Catégorie ${catId}` : catIri.name;
                                    return (
                                        <option key={i} value={catId} className="bg-[#0a0a0a]">
                                            {catName}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                        {errorMessage && <ErrorMessage message={errorMessage} />}

                        <div className="flex gap-3 mt-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 text-sm border border-white/10 text-white/60 hover:text-white hover:border-white/30 py-2.5 rounded-lg transition-all"
                            >
                                Annuler
                            </button>
                            {isLoading ? (
                                <div className="flex-1 flex justify-center py-2.5">
                                    <ButtonLoader />
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    className="flex-1 text-sm bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 py-2.5 rounded-lg transition-all"
                                >
                                    Inscrire
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RegisterTeamModal;