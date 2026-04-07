import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuthContext } from "../../../contexts/AuthContext.jsx";
import { fetchTeamsByClub } from "../../../store/Team/TeamSlice.jsx";
import { API_ROOT } from "../../../constants/apiConstants.js";
import axios from "axios";
import TeamModal from "./UI/TeamModal.jsx";
import CustomInput from "../../../components/UI/CustomInput.jsx";
import ErrorMessage from "../../../components/UI/ErrorMessage.jsx";
import CreateTeamModal from "./UI/CreateTeamModal.jsx";



const ClubTeamsAdmin = ({ clubId }) => {
    const dispatch = useDispatch();
    const { token } = useAuthContext();
    const { teams = [], loading } = useSelector((state) => state.team);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);

    useEffect(() => {
        void dispatch(fetchTeamsByClub(clubId, token));
    }, [dispatch, clubId, token]);

    const handleTeamCreated = () => {
        void dispatch(fetchTeamsByClub(clubId, token));
    };

    if (loading) return <p className="text-white/40 text-sm">Chargement des équipes...</p>;

    return (
        <>
            <div className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-medium text-white">Équipes inscrites</h2>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="text-xs bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 px-3 py-1.5 rounded-lg transition-all"
                    >
                        + Nouvelle équipe
                    </button>
                </div>

                {!teams.length ? (
                    <p className="text-white/40 text-sm italic">Aucune équipe pour ce club.</p>
                ) : (
                    teams.map((team) => {
                        const playerCount = team.players?.length ?? 0;
                        const isFull = playerCount >= 3;

                        return (
                            <div
                                key={team.id}
                                className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-5 py-4"
                            >
                                <div className="flex items-center gap-3">
                                    {team.color && (
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: team.color }}
                                        />
                                    )}
                                    <div>
                                        <p className="text-sm font-medium text-white">{team.name}</p>
                                        <p className="text-xs text-white/40 mt-0.5">
                                            {playerCount}/3 joueurs
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                                        ${isFull
                                        ? 'bg-green-500/15 text-green-400'
                                        : 'bg-amber-500/15 text-amber-400'
                                    }`}>
                                        {isFull ? 'Complète' : 'Incomplète'}
                                    </span>
                                    <button
                                        onClick={() => setSelectedTeam(team)}
                                        className="text-xs border border-white/10 text-white/60 hover:text-white hover:border-white/30 px-3 py-1.5 rounded-lg transition-all"
                                    >
                                        Gérer
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>


            {selectedTeam && (
                <TeamModal
                    team={selectedTeam}
                    onClose={() => setSelectedTeam(null)}
                    onDeleted={() => dispatch(fetchTeamsByClub(clubId, token))}
                />
            )}

            {showCreateModal && (
                <CreateTeamModal
                    clubId={clubId}
                    onClose={() => setShowCreateModal(false)}
                    onCreated={handleTeamCreated}
                />
            )}
        </>
    );
};

export default ClubTeamsAdmin;